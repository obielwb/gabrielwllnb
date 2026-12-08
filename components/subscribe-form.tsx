'use client';

import { useState, type FormEvent } from 'react';

// MailerLite embedded form "Site gabrielwllnb.dev" → group "Newsletter".
const ENDPOINT = 'https://assets.mailerlite.com/jsonp/2712100/forms/205882583102260669/subscribe';

type State = 'idle' | 'sending' | 'done' | 'error';

export function SubscribeForm() {
  const [state, setState] = useState<State>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = new FormData(form).get('email')?.toString().trim() ?? '';
    if (!email) return;

    setState('sending');
    setMessage('');
    const body = new FormData();
    body.append('fields[email]', email);
    body.append('ml-submit', '1');
    body.append('anticsrf', 'true');

    try {
      const res = await fetch(ENDPOINT, { method: 'POST', body });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setState('done');
        setMessage('You’re in. Check your inbox, and your spam folder just in case.');
        form.reset();
      } else {
        setState('error');
        setMessage(data?.errors?.fields?.email ? 'That email doesn’t look right. Mind checking it?' : 'Couldn’t sign you up right now. Try again in a moment.');
      }
    } catch {
      setState('error');
      setMessage('Couldn’t reach the server. Try again in a moment.');
    }
  }

  return <form className="subscribe" onSubmit={onSubmit} noValidate={false}>
    <label htmlFor="email" className="sr-only">Your email</label>
    <div className="subscribe-row">
      <input id="email" name="email" type="email" required autoComplete="email" inputMode="email" placeholder="you@email.com" disabled={state === 'sending'} aria-describedby="subscribe-status" />
      <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Subscribe'}</button>
    </div>
    <p id="subscribe-status" role="status" aria-live="polite" className={`subscribe-status is-${state}`}>{message}</p>
  </form>;
}
