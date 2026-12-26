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

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    console.error('MISSING BREVO_API_KEY environment variable');
    return res.status(503).json({ error: 'Email service is temporarily unavailable.' });
  }

  const safeType = String(project_type).trim() || 'general';
  const safeMessage = esc(message).replace(/\n/g, '<br>');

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
        replyTo: { email: String(email).trim(), name: String(name).trim() },
        subject: `New Demo Enquiry: ${safeType.toUpperCase()} — ${String(name).trim()}`,
        htmlContent: `
          <h3>New Enterprise Demo / Product Enquiry</h3>
          <p><strong>Name:</strong> ${esc(name)}</p>
          <p><strong>Email:</strong> ${esc(email)}</p>
          <p><strong>Phone:</strong> ${esc(phone)}</p>
          <p><strong>Interest:</strong> ${esc(safeType)}</p>
          <p><strong>Brief:</strong><br/>${safeMessage}</p>
        `,
      }),
    });

    if (response.ok) {
      return res.status(200).json({ success: true });
    }
    const errorData = await response.json().catch(() => ({}));
    console.error('BREVO REJECTED THE EMAIL:', response.status, errorData);
    return res.status(response.status).json({ error: errorData?.message || 'Failed to deliver enquiry.' });
  } catch (error) {
    console.error('SERVER CRASHED:', error);
    return res.status(500).json({ error: 'Failed to send email' });
  }
}
