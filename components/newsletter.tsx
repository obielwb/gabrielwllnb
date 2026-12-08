'use client';

import { useState } from 'react';
import { SubscribeForm } from '@/components/subscribe-form';
import { Halftone, Grain } from '@/components/patterns';

/* Faintest dot to strongest: blush up to the brand red. */
const BLUSH = ['#f8d6cf', '#f3ad9f', '#ee8270', '#e85741', '#e3301f', '#e10600'];

export function Newsletter() {
  const [paused, setPaused] = useState(false);

  return <main className="page" data-paused={paused || undefined}>
    <section className="hero">
      <div className="backdrop" aria-hidden="true">
        <div className="bloom" />
        <Halftone paused={paused} palette={BLUSH} step={14} />
        <Grain />
      </div>

      <header className="top wrap">
        <a className="wordmark" href="/" aria-label="Gabriel Bartmanovicz, home"><span className="drop" aria-hidden="true" /></a>
        <button type="button" className="motion" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
            {paused ? <path d="M4.5 2.75v10.5L13 8z" fill="currentColor" /> : <path d="M4.5 3h2.25v10H4.5zM9.25 3h2.25v10H9.25z" fill="currentColor" />}
          </svg>
          <span className="sr-only">{paused ? 'Play background animation' : 'Pause background animation'}</span>
        </button>
      </header>

      <div className="stage wrap">
        <section className="intro" aria-labelledby="title">
          <h1 id="title">Technical depth for developers just starting out<span>.</span></h1>
          <p className="lead">AI already writes code. Understanding why it works, and noticing when it doesn’t, is still your job.</p>
          <p className="body">A newsletter for junior developers about fundamentals, real systems and the decisions behind them. Written by me, Gabriel, a software engineer in São Paulo.</p>
          <SubscribeForm />
          <p className="fineprint">No spam. Unsubscribe in one click from any email.</p>
        </section>
      </div>
    </section>

    <footer className="foot wrap">
      <span>Gabriel Bartmanovicz · São Paulo, Brazil</span>
      <nav aria-label="Links">
        <a href="https://resume.gabrielwllnb.dev">Resume and projects</a>
        <a href="https://www.instagram.com/gabrielwllnb" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="https://www.linkedin.com/in/gabriel-bartmanovicz" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://github.com/obielwb" target="_blank" rel="noopener noreferrer">GitHub</a>
      </nav>
    </footer>
  </main>;
}
