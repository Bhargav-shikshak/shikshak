import { ArrowUpRight } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';
import { catalog } from '../../demo/seed';
import { posts } from '../../shared/blog';
import { InkLink, PaperField, revealOnce } from './Motion';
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
  const pages = useRef<HTMLDivElement>(null);
  const previous = useRef<{ height: number; index: number } | null>(null);
  function turn(index: number) {
    if (index === selected) return;
    previous.current = { height: pages.current!.getBoundingClientRect().height, index: selected };
    select(index);
  }

  // Read the visible height before switching, even halfway through a previous turn.
  useLayoutEffect(() => {
    const book = pages.current!;
    const from = previous.current;
    previous.current = null;
    if (!from || !book.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const page = book.querySelector<HTMLElement>('nav:not([hidden])')!;
    const height = book.getBoundingClientRect().height;
    const easing = 'cubic-bezier(.22,.8,.24,1)';
    const resize = book.animate([
      { height: from.height + 'px', overflow: 'clip' },
      { height: height + 'px', overflow: 'clip' },
    ], { duration: 270, easing });
    const slide = page.animate([
      { opacity: .35, transform: 'translateX(' + (selected > from.index ? 12 : -12) + 'px)' },
      { opacity: 1, transform: 'none' },
    ], { duration: 235, easing });
    // A fast tab into the new links must never leave focus behind a clipped edge.
    const finish = () => resize.finish();
    book.addEventListener('focusin', finish, { once: true });
    return () => {
      book.removeEventListener('focusin', finish);
      resize.cancel();
      slide.cancel();
    };
  }, [selected]);
  return <section className="tuition-index ink-paper" id="tuition-index" tabIndex={-1} aria-labelledby="guide-heading">
    <PaperField/>
    <div ref={revealOnce} className="lesson-width lesson-notebook">
      <div className="index-top">
        <h2 id="guide-heading">Tuition guides</h2>
        <div role="group" aria-label="Browse tuition guides by">
          {directory.map(({label}, i) => <button key={label} type="button"
            aria-pressed={i === selected} aria-controls={'guides-' + i} onClick={() => turn(i)}
            onKeyDown={event => {
              const next = { ArrowLeft: (i + directory.length - 1) % directory.length,
                ArrowRight: (i + 1) % directory.length, Home: 0, End: directory.length - 1 }[event.key];
              if (next === undefined) return;
              event.preventDefault();
              event.currentTarget.parentElement!.querySelectorAll('button')[next].focus({ preventScroll: true });
              turn(next);
            }}>{label}</button>)}
        </div>
      </div>
      <div ref={pages} className="guide-pages">
        {directory.map(({label, links}, i) => <nav id={'guides-' + i} key={label} hidden={i !== selected}
          aria-label={'Tuition by ' + label.toLowerCase()}>
          {links.map(({name, path}) => <a key={path} href={city + '/' + path} data-seo-cta="discover">
            {name}<ArrowUpRight size={17} aria-hidden="true"/>
          </a>)}
        </nav>)}
      </div>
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
          <button type="button" onClick={() => showSection('tuition-index')}>Tuition guides</button>
          <button type="button" onClick={() => showSection('landing-how')}>How it works</button>
          <a href={city + '/home-tuition-fees'}>Tuition fees</a>
          <a href="/blog">Study guides</a>
          <a href="/about">Our story</a>
        </nav>
        <div className="lesson-account">
          <button type="button" onClick={() => showSection('landing-teachers')}>For tutors</button>
          <a href={memberHref || '#login'}>{memberHref ? 'My workspace' : 'Log in'}</a>
        </div>
      </div>
    </header>

    <main id="landing-main" tabIndex={-1}>
      <section className="lesson-intro" aria-labelledby="landing-heading">
        <div className="lesson-width">
          <h1 id="landing-heading">Find home tutors <span>near you.
            <svg className="ink-swipe" viewBox="0 0 360 21" fill="none" aria-hidden="true">
              <path d="M3 16Q112 -2 351 6Q252 6 137 16Q245 9 357 12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span></h1>
          <p>Compare nearby tutors by subject and hourly rate, then request a lesson at home.</p>
          <div className="lesson-action"><InkLink href={memberHref || '#signup/student'} data-seo-cta={memberHref ? undefined : 'signup'}>
            {memberHref ? 'Open my workspace' : 'Find a tutor'}
          </InkLink>
          {!memberHref && <small>Sign up to see tutors on the map.</small>}</div>
        </div>
        <img src="/guwahati-lesson.webp" width="1962" height="801" fetchPriority="high"
          alt="A tutor and a student working together on a verandah overlooking the Brahmaputra"/>
      </section>

      <TuitionGuides/>

      <section ref={revealOnce} className="lesson-width lesson-split" id="landing-how" tabIndex={-1} aria-labelledby="family-heading">
        <div>
          <svg className="paper-flight" viewBox="0 0 300 90" fill="none" aria-hidden="true">
            <defs><mask id="flight-trace" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="90">
              <rect width="300" height="90" fill="white"/>
            </mask></defs>
            <path mask="url(#flight-trace)" d="M3 68c55-44 64 30 115 1 28-16 8-50-8-32-24 27 41 60 103-1" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 7" strokeLinecap="round"/>
            <g stroke="#33304b" strokeWidth="2.5" strokeLinejoin="round">
              <path d="m216 23 77-19-24 66-21-22-17 12 1-20Z" fill="#f48768"/>
              <path d="m293 4-61 36-1 20 10-19Z" fill="#fcfaf5"/>
              <path d="m231 60 10-19 7 7Z" fill="#685b99"/>
            </g>
          </svg>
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

      <section id="landing-teachers" tabIndex={-1} className="lesson-teaching ink-paper" aria-labelledby="teacher-heading">
        <PaperField/>
        <div ref={revealOnce} className="lesson-width lesson-split">
          <div className="teacher-print">
            <img src="/next-lesson.webp" width="1160" height="773" loading="lazy" alt="A tutor on her way to a lesson in Guwahati"/>
          </div>
          <div>
            <h2 id="teacher-heading">Teach in your neighbourhood</h2>
            <p>List the subjects and classes you teach, set your hourly rate and choose the lesson requests that fit your schedule.</p>
            <div className="teacher-links">
              <InkLink href={memberHref || '#signup/teacher'}>
                {memberHref ? 'Open my workspace' : 'Join as a tutor'}
              </InkLink>
              <a className="lesson-link" href="/tuition-jobs/guwahati">Tuition jobs in Guwahati</a>
            </div>
          </div>
        </div>
      </section>

      <section ref={revealOnce} className="lesson-width lesson-split study-chapters" aria-labelledby="reading-heading">
        <div>
          <h2 id="reading-heading">Study guides</h2>
          <a className="lesson-link" href="/blog">Read the Shikshak journal</a>
        </div>
        <div className="lesson-reading">
          {reading.map(post => <a key={post.slug} href={'/blog/' + post.slug}>{post.title}<ArrowUpRight size={20} aria-hidden="true"/></a>)}
        </div>
      </section>

      <section className="lesson-story ink-paper" aria-labelledby="story-heading">
        <PaperField/>
        <a ref={revealOnce} className="lesson-width lesson-split" href="/about" aria-labelledby="story-heading story-link">
          <div>
            <span className="story-label">Our story</span>
            <h2 id="story-heading">Before Shikshak, we were classmates.</h2>
            <p>We’re Bhargav Kalita and Dibyajyoti Kalita. We studied physics together at B. Borooah College. As home tutors in Guwahati, we kept wondering how a teacher and a family could live two lanes apart and still struggle to find each other.</p>
            <span className="lesson-start" id="story-link">Meet the founders <ArrowUpRight aria-hidden="true" size={20}/></span>
          </div>
          <div className="story-print">
            <img src="/two-lanes.svg" width="600" height="380" loading="lazy" alt=""/>
          </div>
        </a>
      </section>
    </main>
  </div>;
}
