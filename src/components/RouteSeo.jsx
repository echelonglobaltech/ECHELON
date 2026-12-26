import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE = 'https://www.echelontech.online';
const OG_IMAGE = `${SITE}/og-image.png`;

const ROUTE_META = {
  '/': {
    title: 'ECHELON — AI Agents, AI University (Jinvexa), ERP Core & Automation',
    description:
      'ECHELON builds specialized AI agents, Jinvexa AI University (our live AI teaching agent at jinvexa.echelontech.online), practical ERP software, and governed workflow automations.',
    crumb: null,
  },
  '/platform': {
    title: 'Echelon AgentOS — Multi-Agent Orchestration Platform | ECHELON',
    description:
      'Orchestrate specialized AI agents with deterministic routing, RBAC policy guardrails, ERP tool calling, and immutable audit trails.',
    crumb: 'Platform',
  },
  '/agents': {
    title: 'AI Agents & Agent Platforming — Including Jinvexa AI University | ECHELON',
    description:
      'Explore ECHELON AI agents: Jinvexa AI Teaching Agent (AI University), Finance & AP Workflows, Procurement, Ops Triage, and governed AgentOS platforming.',
    crumb: 'AI Agents',
  },
  '/erp': {
    title: 'Echelon ERP Core — AI-Native Finance, Procurement & Inventory | ECHELON',
    description:
      'Modular multi-tenant ERP suite uniting Finance & AP, Procurement, Inventory & WMS, and HR with zero-downtime SAP/Oracle/REST connectors.',
    crumb: 'ERP Core',
  },
  '/automations': {
    title: 'Automation Studio — AI Workflow Pipelines for ERP | ECHELON',
    description:
      'Build reliable Trigger → Agent → ERP Action pipelines for invoice matching, vendor PO approval, SLA triage, and Jinvexa course generation.',
    crumb: 'Automations',
  },
  '/jinvexa': {
    title: 'Jinvexa Learning Cloud — AI Document-to-Course Platform | ECHELON',
    description:
      'Transform SOPs, PDFs, and handbooks into multi-format courses with Andrew & Ava voice narration, 1080p 30fps video, assessments, and RAG tutoring.',
    crumb: 'Jinvexa Learning Cloud',
  },
  '/solutions': {
    title: 'Industry Solutions — Manufacturing, FinTech, Logistics & L&D | ECHELON',
    description:
      'See concrete before-and-after digital transformation outcomes across Manufacturing, Retail, FinTech/BFSI, Logistics, Healthcare Ops, and Enterprise L&D.',
    crumb: 'Solutions',
  },
  '/architecture': {
    title: 'Security & Architecture — Cloud, Private VPC & On-Prem | ECHELON',
    description:
      'Explore ECHELON’s 4-layer enterprise architecture with strict tenant isolation, RBAC, secrets vault, audit logs, and private VPC / on-prem deployment.',
    crumb: 'Security & Architecture',
  },
  '/pricing': {
    title: 'Pricing & Enterprise ROI Calculator | ECHELON',
    description:
      'Compare ECHELON engagement models and estimate annual automation savings and payback period with our interactive ROI calculator.',
    crumb: 'Pricing & ROI',
  },
  '/contact': {
    title: 'Book a Live Platform Demo | ECHELON',
    description:
      'Schedule a tailored demo of Echelon ERP Core, AgentOS, Automation Studio, or Jinvexa Learning Cloud with our engineering team.',
    crumb: 'Book a Demo',
  },
  '/privacy': {
    title: 'Privacy Policy | ECHELON',
    description: 'Privacy Policy describing how ECHELON Global Tech collects, isolates, and protects enquiry and tenant data.',
    crumb: 'Privacy Policy',
  },
  '/terms': {
    title: 'Terms of Service | ECHELON',
    description: 'Terms of Service governing access to ECHELON websites, AI simulations, and enterprise platform engagements.',
    crumb: 'Terms of Service',
  },
};

function upsertMeta(attr, key, content) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function RouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
    const meta = ROUTE_META[cleanPath] || ROUTE_META['/'];
    const canonicalUrl = `${SITE}${cleanPath === '/' ? '/' : cleanPath}`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', OG_IMAGE);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', OG_IMAGE);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const ldId = 'echelon-breadcrumb-ld';
    let script = document.getElementById(ldId);
    if (meta.crumb) {
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: meta.crumb, item: canonicalUrl },
        ],
      };
      if (!script) {
        script = document.createElement('script');
        script.id = ldId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(schema);
    } else if (script) {
      script.remove();
    }
  }, [pathname]);

  return null;
}
