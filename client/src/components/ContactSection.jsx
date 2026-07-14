import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { api } from '../api/client.js';
import { businessOptions } from '../data/content.js';

const initialForm = {
  name: '',
  organisation: '',
  email: '',
  phone: '',
  business: businessOptions[0].value,
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit() {
    if (!form.name || !form.email || !form.message) {
      setStatus({ state: 'error', text: 'Please fill in your name, email, and a short project brief.' });
      return;
    }
    setStatus({ state: 'sending', text: 'Sending…' });
    try {
      const res = await api.submitEnquiry(form);
      setStatus({ state: 'success', text: res.message || 'Enquiry received. Thank you!' });
      setForm(initialForm);
    } catch (err) {
      setStatus({ state: 'error', text: err.message || 'Something went wrong. Please try again.' });
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2>Start a conversation.</h2>
          <p style={{ marginTop: 16, color: '#3a424b', maxWidth: '48ch' }}>
            Tell us about your construction programme, software requirement, campus training
            partnership, or hospital project, and we'll route it to the right business and respond promptly.
          </p>
          <ul className="contact-list">
            <li><span className="k">Office</span><span>Coimbatore, Tamil Nadu, India</span></li>
            <li><span className="k">Phone</span><span>+91 XXXXX XXXXX</span></li>
            <li><span className="k">Email</span><span>info@vbgroup.in</span></li>
            <li><span className="k">Hours</span><span>Mon–Sat · 9:30 AM – 6:30 PM IST</span></li>
          </ul>
        </Reveal>

        <Reveal className="contact-form" aria-label="Enquiry form">
          <div className="field">
            <label htmlFor="f-name">Your name</label>
            <input id="f-name" name="name" type="text" placeholder="Full name" value={form.name} onChange={update} />
          </div>
          <div className="field">
            <label htmlFor="f-org">Organisation</label>
            <input id="f-org" name="organisation" type="text" placeholder="Company / college / hospital / institution" value={form.organisation} onChange={update} />
          </div>
          <div className="field">
            <label htmlFor="f-email">Email</label>
            <input id="f-email" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={update} />
          </div>
          <div className="field">
            <label htmlFor="f-phone">Phone (optional)</label>
            <input id="f-phone" name="phone" type="tel" placeholder="+91" value={form.phone} onChange={update} />
          </div>
          <div className="field">
            <label htmlFor="f-div">Business of interest</label>
            <select id="f-div" name="business" value={form.business} onChange={update}>
              {businessOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-msg">Project brief</label>
            <textarea id="f-msg" name="message" rows="4" placeholder="A few lines about your requirement" value={form.message} onChange={update} />
          </div>
          <button
            className="btn btn-primary form-submit"
            type="button"
            onClick={submit}
            disabled={status.state === 'sending'}
          >
            {status.state === 'sending' ? 'Sending…' : 'Send enquiry'}
          </button>
          {status.text && (
            <p className={`form-note ${status.state}`} role="status">{status.text}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
