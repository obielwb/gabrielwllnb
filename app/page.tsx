import { SubscribeForm } from '@/components/subscribe-form';

export default function Home() {
  return <main className="page">
    <section className="intro" aria-labelledby="title" data-enter>
      <a className="wordmark" href="/" aria-label="Gabriel Bartmanovicz, home">gb<span>.</span></a>
      <h1 id="title">Technical depth for developers just starting out<span>.</span></h1>
      <p className="lead">AI already writes code. Understanding why it works, and noticing when it doesn’t, is still your job.</p>
      <p className="body">A newsletter for junior developers about fundamentals, real systems and the decisions behind them. Written by me, Gabriel, a software engineer in São Paulo.</p>
      <SubscribeForm />
      <p className="fineprint">No spam. Unsubscribe in one click from any email.</p>
    </section>
    <footer className="foot">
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
