import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { catalog } from '../../demo/seed';
import { posts } from '../../shared/blog';
import './Landing.css';

const city = '/tutors/guwahati';
const directory = [
  { label: 'Subject', links: catalog.subjects.map(subject => {
    const name = subject === 'Mathematics' ? 'Maths' : subject;
    return { name, path: name.toLowerCase().replaceAll(' ', '-') };
  }) },
  { label: 'Class', links: Array.from({ length: 8 }, (_, i) => ({ name: 'Class ' + (i + 5), path: 'class-' + (i + 5) })) },
  { label: 'Area', links: catalog.localities.map(({ name, id }) => ({ name, path: 'areas/' + id }))
    .sort((a, b) => a.name.localeCompare(b.name, 'en')) },
];
const reading = posts.filter(post => [
  'class-10-study-tips-board-exam-plan', 'class-12-study-tips-board-exam-plan', 'how-to-revise-effectively',
].includes(post.slug));

function TuitionGuides() {
  const [selected, select] = useState(0);
  return <section className="tuition-index" aria-labelledby="guide-heading">
    <div className="lesson-width">
      <div className="index-top">
        <h2 id="guide-heading">Home tuition guides</h2>
        <div role="group" aria-label="Browse tuition guides by">
          {directory.map(({label}, i) => <button key={label} type="button"
            aria-pressed={i === selected} aria-controls={'guides-' + i} onClick={() => select(i)}>{label}</button>)}
        </div>
      </div>
      {directory.map(({label, links}, i) => <nav id={'guides-' + i} key={label} hidden={i !== selected}
        aria-label={'Tuition by ' + label.toLowerCase()}>
        {links.map(({name, path}) => <a key={path} href={city + '/' + path} data-seo-cta="discover">
          {name}<ArrowUpRight size={17} aria-hidden="true"/>
        </a>)}
      </nav>)}
      <a href={city} className="lesson-link" data-seo-cta="discover">All home tuition options in Guwahati</a>
    </div>
  </section>;
}

export function Landing({ memberHref }: { memberHref?: string }) {
  function showSection(id: string) {
    const target = document.getElementById(id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  return <div className="landing">
    <a className="skip-link" href="#landing-main" onClick={event => { event.preventDefault(); showSection('landing-main'); }}>Skip to content</a>
    <header className="lesson-header">
      <div className="lesson-width">
        <a className="brand" href="#welcome" aria-label="Shikshak home">
          <img src="/shikshak-logo.png" width="50" height="50" alt=""/>
          <span>Shik<span>shak</span><b>.</b></span>
        </a>
        <nav aria-label="Main">
          <button type="button" onClick={() => showSection('landing-how')}>How it works</button>
          <a href={city + '/home-tuition-fees'}>Tuition fees</a>
          <a href="/blog">Study guides</a>
        </nav>
        <div className="lesson-account">
          <button type="button" onClick={() => showSection('landing-teachers')}>For tutors</button>
          <a href={memberHref || '#login'}>{memberHref ? 'My workspace' : 'Log in'}</a>
        </div>
      </div>
    </header>

    <main id="landing-main" tabIndex={-1}>
      <section className="lesson-intro lesson-width" aria-labelledby="landing-heading">
        <div>
          <h1 id="landing-heading">Find home tutors <span>in Guwahati.</span></h1>
          <p>See who teaches your subject near you. Compare hourly rates and request a one-to-one lesson at home.</p>
          <a className="lesson-start" href={memberHref || '#signup/student'} data-seo-cta={memberHref ? undefined : 'signup'}>
            {memberHref ? 'Open my workspace' : 'Find a tutor'} <ArrowRight size={20} aria-hidden="true"/>
          </a>
          {!memberHref && <small>Create a student account to see tutors on the map.</small>}
        </div>
        <img src="/home-tuition-guwahati.webp" width="1402" height="1122" fetchPriority="high"
          alt="A tutor and a student working through a geometry problem overlooking the Brahmaputra"/>
      </section>

      <TuitionGuides/>

      <section className="lesson-width lesson-split" id="landing-how" tabIndex={-1} aria-labelledby="family-heading">
        <div>
          <h2 id="family-heading">Before your first lesson</h2>
          <a className="lesson-link" href={city + '/how-to-choose-a-home-tutor'}>How to choose a home tutor</a>
        </div>
        <div className="family-questions">
          <details open>
            <summary>How do I find someone nearby?</summary>
            <p>Sign in and open Explore. Choose your area and subject, then check which classes each tutor teaches. Students’ homes never appear on the public map.</p>
          </details>
          <details>
            <summary>How much will lessons cost?</summary>
            <p>Tutors set their own hourly rates. Check the lesson quote for travel costs, then multiply the total for one lesson by the number of lessons you plan to take.</p>
            <a className="lesson-link" href={city + '/home-tuition-fees'}>Understanding home tuition fees</a>
          </details>
          <details>
            <summary>What happens after I request a class?</summary>
            <p>The tutor can accept or decline. Once they accept, you can message them, plan lessons and keep notes and homework in your private classroom.</p>
          </details>
        </div>
      </section>

      <section id="landing-teachers" tabIndex={-1} className="lesson-teaching" aria-labelledby="teacher-heading">
        <div className="lesson-width lesson-split">
          <div>
            <h2 id="teacher-heading">Teach in your neighbourhood</h2>
            <a className="lesson-link" href="/tuition-jobs/guwahati">Home tuition jobs in Guwahati</a>
          </div>
          <div>
            <p>List the subjects and classes you teach, set your hourly rate and choose which lesson requests fit your schedule.</p>
            <a className="lesson-start" href={memberHref || '#signup/teacher'}>
              {memberHref ? 'Open my workspace' : 'Join as a tutor'} <ArrowRight size={19} aria-hidden="true"/>
            </a>
          </div>
        </div>
      </section>

      <section className="lesson-width lesson-split" aria-labelledby="reading-heading">
        <div>
          <h2 id="reading-heading">Study guides</h2>
          <a className="lesson-link" href="/blog">Read the Shikshak journal</a>
        </div>
        <div className="lesson-reading">
          {reading.map(post => <a key={post.slug} href={'/blog/' + post.slug}>{post.title}<ArrowUpRight size={20} aria-hidden="true"/></a>)}
        </div>
      </section>
    </main>
  </div>;
}
