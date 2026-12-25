/* ==========================================================
   ECHELON — Interactive AI Agents & ERP Platform Scripts
   ========================================================== */

(function () {
  'use strict';

  // ── Theme toggle (dark default, persisted) ──
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');

  function applyTheme(mode) {
    const isDark = mode === 'dark';
    root.classList.toggle('dark', isDark);
    if (themeIcon) themeIcon.textContent = isDark ? '☾' : '☀';
    try { localStorage.setItem('echelon_theme', mode); } catch (_) {}
  }

  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem('echelon_theme') || 'dark'; } catch (_) {}
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(root.classList.contains('dark') ? 'light' : 'dark');
    });
  }

  // ── Scroll progress, sticky navbar & back-to-top ──
  const navbar = document.getElementById('navbar');
  const prog = document.getElementById('scroll-prog');
  const btt = document.getElementById('btt');

  function onScroll() {
    const y = window.scrollY || 0;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (navbar) navbar.classList.toggle('scrolled', y > 16);
    if (prog && h > 0) prog.style.width = Math.min(100, (y / h) * 100) + '%';
    if (btt) btt.classList.toggle('show', y > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (btt) {
    btt.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Mobile drawer ──
  const ham = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  const mnClose = mobileNav ? mobileNav.querySelector('.mn-close') : null;
  const mnBackdrop = mobileNav ? mobileNav.querySelector('.mn-backdrop') : null;

  function setMenu(open) {
    if (!mobileNav || !ham) return;
    mobileNav.classList.toggle('open', open);
    mobileNav.setAttribute('aria-hidden', String(!open));
    ham.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (ham) ham.addEventListener('click', function () { setMenu(true); });
  if (mnClose) mnClose.addEventListener('click', function () { setMenu(false); });
  if (mnBackdrop) mnBackdrop.addEventListener('click', function () { setMenu(false); });
  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
  }

  // ── Reveal on scroll ──
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // ── Subtle animated node-network canvas in Hero ──
  const canvas = document.getElementById('hero-canvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let nodes = [];
    let rafId = null;

    function resize() {
      canvas.width = canvas.offsetWidth || window.innerWidth;
      canvas.height = canvas.offsetHeight || 620;
      const count = Math.min(44, Math.max(20, Math.floor(canvas.width / 32)));
      nodes = Array.from({ length: count }, function () {
        return {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.4 + Math.random() * 1.4
        };
      });
    }

    function draw() {
      const dark = root.classList.contains('dark');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const dotCol = dark ? 'rgba(96, 165, 250, 0.55)' : 'rgba(37, 99, 235, 0.32)';
      const lineCol = dark ? 'rgba(6, 182, 212, ' : 'rgba(37, 99, 235, ';

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
        if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = dotCol;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < 135) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = lineCol + ((1 - d / 135) * 0.22).toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        draw();
      }
    });
  }

  // ── Product filter tabs ──
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.p-card');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const cat = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      productCards.forEach(function (card) {
        const match = cat === 'all' || card.getAttribute('data-cat') === cat;
        card.classList.toggle('hidden-card', !match);
      });
    });
  });

  // ── Interactive Agent Console Blueprints ──
  const BLUEPRINTS = {
    finance: {
      title: 'finance.ap_reconcile.v2',
      status: '● POLICY VERIFIED',
      steps: [
        ['Parsed invoice #INV-4821 line items', 'tool: erp.doc_parser.extract_invoice', '210 ms'],
        ['Matched PO-9904 and GRN-3118 quantities', 'tool: erp.procurement.match_three_way', '145 ms'],
        ['Validated GST rate & vendor bank checksum', 'guard: finance.compliance_india_v3', '62 ms'],
        ['Queued voucher draft for CFO sign-off', 'action: erp.ledger.queue_approval', '94 ms']
      ],
      json: {
        agent: 'finance_ap_autopilot',
        invoice_id: 'INV-4821',
        po_match: 'PO-9904',
        variance_pct: 0.4,
        approval_required: true,
        approver_role: 'finance_controller',
        status: 'queued_for_signoff'
      }
    },
    procurement: {
      title: 'supply.auto_rfq.v1',
      status: '● RFQ READY',
      steps: [
        ['Detected SKU-402 falling below reorder point', 'trigger: inventory.safety_stock_watch', '48 ms'],
        ['Forecasted 45-day demand from order history', 'tool: erp.forecast.rolling_demand', '190 ms'],
        ['Scored 3 approved suppliers on lead time & price', 'tool: erp.vendor.compare_quotes', '128 ms'],
        ['Generated draft PO + email RFQ for buyer review', 'action: procurement.draft_rfq_pack', '86 ms']
      ],
      json: {
        agent: 'procurement_copilot',
        sku: 'SKU-402',
        reorder_qty: 1200,
        recommended_vendor: 'VND-118',
        lead_time_days: 6,
        savings_est_pct: 8.2,
        status: 'awaiting_buyer_approval'
      }
    },
    hr: {
      title: 'hr.employee_onboarding.v1',
      status: '● WORKFLOW READY',
      steps: [
        ['Provisioned role, department & manager mapping', 'tool: erp.hrms.create_profile', '92 ms'],
        ['Generated policy pack & NDA checklist', 'tool: docs.templates.render_pack', '115 ms'],
        ['Assigned mandatory onboarding courses via Jinvexa', 'tool: jinvexa.org.assign_cohort', '174 ms'],
        ['Scheduled Day-1 IT access & orientation tasks', 'action: ops.tickets.create_bundle', '68 ms']
      ],
      json: {
        agent: 'hr_onboarding_agent',
        employee_role: 'Operations Analyst',
        cohort: 'Q1-Ops-Compliance',
        jinvexa_courses: 4,
        it_access_ticket: 'IT-2094',
        status: 'scheduled_for_day1'
      }
    },
    support: {
      title: 'ops.sla_triage.v2',
      status: '● ESCALATION ROUTED',
      steps: [
        ['Classified incoming ticket urgency & ERP module', 'tool: nlp.ticket.classify_intent', '84 ms'],
        ['Retrieved relevant SOP & past incident fixes', 'tool: rag.knowledge.query_scoped', '132 ms'],
        ['Drafted verified response with inline citation', 'guard: quality.citation_check', '71 ms'],
        ['Escalated P1 shipping delay to logistics lead', 'action: ops.slack_email.notify_owner', '55 ms']
      ],
      json: {
        agent: 'ops_sla_triage',
        ticket_id: 'SUP-7712',
        priority: 'P1',
        module: 'dispatch_tracking',
        confidence: 0.94,
        sla_minutes_remaining: 42,
        status: 'escalated_with_context'
      }
    }
  };

  const cTabs = document.querySelectorAll('.c-tab');
  const cpTitle = document.getElementById('cp-title');
  const cpStatus = document.getElementById('cp-status');
  const cpSteps = document.getElementById('cp-steps');
  const cpJson = document.getElementById('cp-json');

  function renderBlueprint(key) {
    const bp = BLUEPRINTS[key];
    if (!bp || !cpSteps || !cpJson) return;
    if (cpTitle) cpTitle.textContent = bp.title;
    if (cpStatus) cpStatus.textContent = bp.status;
    cpSteps.innerHTML = bp.steps.map(function (s, idx) {
      return (
        '<div class="trace-step' + (idx === 2 ? ' active' : '') + '">' +
          '<div class="ts-icon">✓</div>' +
          '<div><div class="ts-title">' + s[0] + '</div><div class="ts-sub">' + s[1] + '</div></div>' +
          '<span class="ts-ms">' + s[2] + '</span>' +
        '</div>'
      );
    }).join('');
    cpJson.textContent = JSON.stringify(bp.json, null, 2);
  }

  cTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const key = tab.getAttribute('data-agent');
      cTabs.forEach(function (t) {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderBlueprint(key);
    });
  });
  renderBlueprint('finance');

  // ── FAQ accordion ──
  document.querySelectorAll('.faq-item').forEach(function (item) {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', function () {
      const willOpen = !item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (other) {
        other.classList.remove('open');
        const oq = other.querySelector('.faq-q');
        if (oq) oq.setAttribute('aria-expanded', 'false');
      });
      item.classList.toggle('open', willOpen);
      q.setAttribute('aria-expanded', String(willOpen));
    });
  });

  // ── Enterprise Demo Form (compatible with /api/contact & Render /send-email) ──
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const subTxt = document.getElementById('sub-txt');
  const subLoad = document.getElementById('sub-load');
  const feedback = document.getElementById('form-feedback');

  function setErr(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  function showFeedback(ok, msg) {
    if (!feedback) return;
    feedback.className = 'form-feedback ' + (ok ? 'ok' : 'err');
    feedback.textContent = msg;
  }

  if (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      ['err-name', 'err-email', 'err-num', 'err-type', 'err-msg'].forEach(function (id) { setErr(id, ''); });
      if (feedback) feedback.classList.add('hidden');

      const name = (document.getElementById('f-name').value || '').trim();
      const email = (document.getElementById('f-email').value || '').trim();
      const phone = (document.getElementById('f-num').value || '').trim();
      const project_type = (document.getElementById('f-type').value || '').trim();
      const message = (document.getElementById('f-msg').value || '').trim();

      let valid = true;
      if (name.length < 2) { setErr('err-name', 'Please enter your full name.'); valid = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr('err-email', 'Please enter a valid work email.'); valid = false; }
      if (phone.replace(/\D/g, '').length < 7) { setErr('err-num', 'Please enter a valid contact number.'); valid = false; }
      if (!project_type) { setErr('err-type', 'Please select a product or track.'); valid = false; }
      if (message.length < 10) { setErr('err-msg', 'Please share a brief overview (10+ characters).'); valid = false; }
      if (!valid) return;

      submitBtn.disabled = true;
      subTxt.classList.add('hidden');
      subLoad.classList.remove('hidden');

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ name, email, phone, project_type, message })
        });
        if (!res.ok) throw new Error('Request failed');
        form.reset();
        showFeedback(true, 'Thank you! Your demo request has been received. Our team will reach out within one business day.');
      } catch (_) {
        showFeedback(false, 'We could not send your request right now. Please email us directly at echelonglobaltech@gmail.com.');
      } finally {
        submitBtn.disabled = false;
        subTxt.classList.remove('hidden');
        subLoad.classList.add('hidden');
      }
    });
  }
})();
