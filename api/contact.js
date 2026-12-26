function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON body.' });
    }
  }

  const { name = '', email = '', phone = '', project_type = 'general', message = '' } = body || {};

  if (!String(name).trim() || !String(email).trim() || !String(message).trim()) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const payload = {
    name: String(name).trim(),
    email: String(email).trim(),
    phone: String(phone).trim(),
    project_type: String(project_type).trim() || 'general',
    message: String(message).trim(),
  };

  const apiKey = process.env.BREVO_API_KEY;

  // Fallback to existing configured Render mail relay when BREVO_API_KEY is not set on Vercel
  if (!apiKey) {
    const relayUrl = (process.env.MAIL_RELAY_URL || 'https://echelon-p6uz.onrender.com/send-email').trim();
    try {
      const relayRes = await fetch(relayUrl, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (relayRes.ok) {
        return res.status(200).json({ success: true, via: 'relay' });
      }
      const errBody = await relayRes.json().catch(() => ({}));
      console.error('MAIL RELAY REJECTED:', relayRes.status, errBody);
      return res.status(relayRes.status).json({ error: errBody?.error || 'Failed to deliver enquiry.' });
    } catch (relayErr) {
      console.error('MAIL RELAY FAILED:', relayErr);
      return res.status(502).json({ error: 'Email relay is temporarily unavailable.' });
    }
  }

  const safeMessage = esc(payload.message).replace(/\n/g, '<br>');

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify({
        sender: { email: 'echelonglobaltech@gmail.com', name: 'ECHELON AI Platform' },
        to: [{ email: 'echelonglobaltech@gmail.com', name: 'ECHELON Team' }],
        replyTo: { email: payload.email, name: payload.name },
        subject: `New Demo Enquiry: ${payload.project_type.toUpperCase()} — ${payload.name}`,
        htmlContent: `
          <h3>New Enterprise Demo / Product Enquiry</h3>
          <p><strong>Name:</strong> ${esc(payload.name)}</p>
          <p><strong>Email:</strong> ${esc(payload.email)}</p>
          <p><strong>Phone:</strong> ${esc(payload.phone)}</p>
          <p><strong>Interest:</strong> ${esc(payload.project_type)}</p>
          <p><strong>Brief:</strong><br/>${safeMessage}</p>
        `,
      }),
    });

    if (response.ok) {
      return res.status(200).json({ success: true, via: 'brevo' });
    }
    const errorData = await response.json().catch(() => ({}));
    console.error('BREVO REJECTED THE EMAIL:', response.status, errorData);
    return res.status(response.status).json({ error: errorData?.message || 'Failed to deliver enquiry.' });
  } catch (error) {
    console.error('SERVER CRASHED:', error);
    return res.status(500).json({ error: 'Failed to send email' });
  }
}
