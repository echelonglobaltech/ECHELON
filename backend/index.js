const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 10000;

const allowedOrigins = [
  'https://www.echelontech.online',
  'https://echelontech.online',
  'https://jinvexa.echelontech.online',
  'https://www.echelontech.publicvm.com',
  'https://echelontech.publicvm.com',
  'https://echelon-p6uz.onrender.com'
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      console.warn(`Blocked CORS request from origin: ${origin}`);
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Accept']
}));

app.use(express.json());

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

app.post('/send-email', async (req, res) => {
  const { name = '', email = '', phone = '', project_type = 'general', message = '' } = req.body || {};

  if (!String(name).trim() || !String(email).trim() || !String(message).trim()) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const safeType = String(project_type).trim() || 'general';
  const safeMessage = esc(message).replace(/\n/g, '<br>');

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'api-key': process.env.BREVO_API_KEY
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
        `
      })
    });

    if (response.ok) {
      return res.status(200).json({ success: true });
    }
    const errorData = await response.json();
    console.error('BREVO REJECTED THE EMAIL:', errorData);
    return res.status(response.status).json({ error: errorData });
  } catch (error) {
    console.error('SERVER CRASHED:', error);
    return res.status(500).json({ error: 'Failed to send email' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
