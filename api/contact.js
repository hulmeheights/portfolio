export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const API_KEY = process.env.RESEND_API_KEY;
  if (!API_KEY) return res.status(500).json({ error: 'Email is not configured' });
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const { name, email, message, type } = req.body;

  if (type === 'contact') {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Haydon <haydon@hulmeheights.xyz>',
        to: 'haydon@hulmeheights.com',
        subject: `New website enquiry from ${String(name || '').slice(0, 80)}`,
        reply_to: email,
        html: `<p><strong>Name:</strong> ${esc(name)}</p><p><strong>Email:</strong> ${esc(email)}</p><p><strong>Message:</strong> ${esc(message)}</p>`,
      }),
    });

    if (response.ok) {
      return res.status(200).json({ success: true });
    } else {
      return res.status(500).json({ error: 'Failed to send' });
    }
  }

  if (type === 'subscribe') {
    // Get the default audience ID first
    const audiencesRes = await fetch('https://api.resend.com/audiences', {
      headers: { 'Authorization': `Bearer ${API_KEY}` },
    });
    const audiencesData = await audiencesRes.json();
    const audienceId = audiencesData.data[0].id;

    // Add contact to audience
    await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        unsubscribed: false,
      }),
    });
await new Promise(r => setTimeout(r, 1500));
    // Also notify you
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Haydon <haydon@hulmeheights.xyz>',
        to: 'haydon@hulmeheights.com',
        subject: `New subscriber: ${email}`,
        html: `<p>New email signup: <strong>${email}</strong></p><p>They've been automatically added to your Resend audience.</p>`,
      }),
    });

    if (response.ok) {
      return res.status(200).json({ success: true });
    } else {
      return res.status(500).json({ error: 'Failed to send' });
    }
  }
}
