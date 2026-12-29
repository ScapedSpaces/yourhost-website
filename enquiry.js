/* Shared enquiry sender for every form on the site (listing page, enquiry
   page, contact form). Resolves { ok, delivered } on success; rejects with an
   Error whose message is safe to show the visitor.

   Two delivery routes:
   - window.YH_FORMSPREE_URL set (site-config.js): posts to Formspree, which
     emails the team — used on static hosting such as GitHub Pages.
   - otherwise: POSTs to /api/enquiry (server.py), which emails via SMTP. */
window.YH_ENQUIRY_EMAIL = 'yvette@nobleconstellation.com';

(function () {
  const FRIENDLY = "We couldn't send your enquiry just now. Please try again, or email us directly.";

  function toFormspree(d) {
    const name = `${d.firstName || ''} ${d.lastName || ''}`.trim();
    const lines = [];
    if (d.type === 'stay') {
      lines.push(`Property: ${d.propertyName}`, `Check in: ${d.checkIn}`, `Check out: ${d.checkOut}`,
        `Nights: ${d.nights}`, `Guests: ${d.guests}`);
      if (d.estimate) lines.push(`Estimate: ${d.estimate} (from listed nightly rate — to be confirmed)`);
    } else if (d.interest) {
      lines.push(`Interested in: ${d.interest}`);
    }
    lines.push('', `Name: ${name}`, `Email: ${d.email}`, `Phone: ${d.phone || '—'}`);
    if (d.message) lines.push('', 'Message:', d.message);
    return {
      _subject: d.type === 'stay' ? `Stay enquiry: ${d.propertyName} — ${name}` : `Website enquiry — ${name}`,
      name,
      email: d.email,          // Formspree uses this as the reply-to
      phone: d.phone || '',
      message: lines.join('\n'),
      _gotcha: d.website || '', // honeypot: non-empty means a bot
    };
  }

  window.YH_submitEnquiry = async function (payload) {
    const useFormspree = !!window.YH_FORMSPREE_URL;
    let res;
    try {
      res = await fetch(useFormspree ? window.YH_FORMSPREE_URL : '/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(useFormspree ? toFormspree(payload) : payload),
      });
    } catch (e) {
      throw new Error("We couldn't reach the server. Please try again, or email us directly.");
    }
    const data = await res.json().catch(() => ({}));
    if (useFormspree) {
      if (!res.ok || data.error || data.errors) throw new Error(FRIENDLY);
      return { ok: true, delivered: true };
    }
    if (!res.ok) throw new Error(data.error || FRIENDLY);
    return data;
  };
  window.YH_isEmail = (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(v || '').trim());
})();
