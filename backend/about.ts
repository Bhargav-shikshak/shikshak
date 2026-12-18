import { publicCss, publicFooter, publicHeader } from './public-design';

const title = 'Our story and founders | Shikshak';
const description = 'Meet Bhargav Kalita and Dibyajyoti Kalita, two physics classmates from Guwahati whose experience as home tutors led them to build Shikshak.';

const storyCss = `
.story { max-width: 1300px; }
.story p { color: #49475e; font-size: clamp(17px,1.35vw,19px); text-wrap: pretty; }
.story h1,.story h2 { text-wrap: balance; }
.story-open { display: grid; grid-template-columns: 1.12fr 1fr; gap: 5%; align-items: center; }
.story-open img { display: block; width: 100%; height: auto; background: #fffdf7; border-radius: 12px; }
.story-open h1 { font-size: clamp(43px,5vw,72px); margin-bottom: 24px; }
.story-open h1 span { color: var(--purple); }
.story .kicker { font-size: 13px; color: #574b87; }
.story-open a { display: inline-block; margin-top: 6px; font-weight: 700; }
.story-letter { max-width: 720px; margin: clamp(48px,6vw,90px) auto; }
.story-letter h2 { margin-top: 1.25em; }
.story-letter::before { content: ''; display: block; width: 70px; height: 5px; border-radius: 50%; background: var(--coral); transform: rotate(-3deg); }
.story-letter h2:first-child { margin-top: 24px; }
.story-letter .signature { color: var(--purple); font: 600 22px Signika,sans-serif; }
.founder-pair article { scroll-margin-top: 155px; }
#founders { border-top: 1px solid var(--line); padding-top: clamp(32px,4vw,56px); scroll-margin-top: 150px; }
#founders > h2 { font-size: clamp(36px,4vw,56px); margin-bottom: 32px; }
.founder-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.founder-pair article { padding: clamp(24px,3vw,42px); background: var(--lavender); border-radius: 6px 22px 22px 6px; border-left: 5px solid var(--purple); }
.founder-pair article + article { background: var(--peach); border-color: var(--coral); }
.founder-pair h3 { font: 700 clamp(27px,2.55vw,36px)/1.12 Signika,sans-serif; letter-spacing: -.035em; margin: 0 0 8px; }
.founder-pair strong { display: block; color: #554982; margin-bottom: 20px; font-size: 15px; }
.founder-pair article + article strong { color: #903e2c; }
.founder-pair p { margin-bottom: 0; font-size: 17px; }
.story .hero-actions { margin-top: 36px; justify-content: center; }
.story .button { border-radius: 32px; }
@media(max-width:800px) {
  .story-open,.founder-pair { grid-template-columns: 1fr; gap: 24px; }
  .story-open img { max-width: 480px; margin: auto; }
  .story-open h1 { font-size: clamp(36px,9.8vw,52px); margin-bottom: 18px; }
  .story-letter { margin-top: 30px; }
}
@media(max-width:420px) { #founders { scroll-margin-top: 185px; } }
`;

export function aboutHtml(site: string) {
  const url = site + '/about';
  const graph = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage', name: title, description, url, inLanguage: 'en-IN',
    mainEntity: {
      '@type': 'Organization', '@id': site + '/#organization', name: 'Shikshak', url: site + '/',
      founder: [
        { '@type': 'Person', name: 'Bhargav Kalita', jobTitle: 'Co-founder & CTO', url: url + '#bhargav' },
        { '@type': 'Person', name: 'Dibyajyoti Kalita', jobTitle: 'Co-founder & Chief Advisor', url: url + '#dibyajyoti' },
      ],
    },
  };
  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="/shikshak-logo.png">
  <meta name="theme-color" content="#fcfaf5">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Shikshak">
  <meta property="og:image" content="${site}/shikshak-logo.png">
  <script type="application/ld+json">${JSON.stringify(graph).replace(/</g,'\\u003c')}</script>
  <style>${publicCss}${storyCss}</style>
  <link rel="stylesheet" href="/ink.css">
  <script defer src="/ink.js"></script>
</head>
<body>
  ${publicHeader('about')}
  <main class="public-main story" id="public-main">
    <header class="story-open">
      <div>
        <p class="kicker">Our story · Guwahati, Assam</p>
        <h1>What if the right tutor lives <span>two lanes away?</span></h1>
        <p>Imagine you need a maths tutor for your child. Two lanes away, a teacher has a free evening and would love to take another class. You could spend weeks asking around and still never hear each other’s names.</p>
        <a href="#founders">Meet Bhargav and Dibyajyoti ↓</a>
      </div>
      <img src="/two-lanes.svg" width="600" height="380" alt="A winding path between two homes by the river">
    </header>
    <article class="story-letter" aria-label="A letter from the founders">
      <h2>We were classmates first.</h2>
      <p>We met at B. Borooah College in Guwahati, where we were both studying for a BSc in Physics. Somewhere between lectures, we started talking about an idea that would become Shikshak.</p>
      <p>We were giving tuitions ourselves. When a parent asked, “Do you know a good tutor nearby?” we could have been asking the very same neighbour, “Do you know anyone who needs a tutor?”</p>
      <p>That neighbour was doing a lot of work. What happened if we didn’t know them?</p>
      <h2>What happens after you get a number?</h2>
      <p>In 2023, we started surveying parents and teachers while we were still tutoring. We wanted to understand where finding a match got difficult, even when someone could make an introduction.</p>
      <p>Say a parent finds a teacher who comes highly recommended. Does she teach Class 8? What would three lessons a week cost? And from the teacher’s side, can she finish a class at five and get across Guwahati for the next one by half past?</p>
      <p>On a timetable, that half hour looks like a gap. On the road, it can decide whether the lesson happens at all.</p>
      <h2>That’s why we started with a map.</h2>
      <p>On Shikshak, families can see who teaches nearby, check classes and subjects, and compare hourly rates before requesting a lesson. Teachers set their own rates and decide which requests fit their day.</p>
      <p>We still think about those two people living two lanes apart. We’d like them to find each other even if they don’t know a single person in common.</p>
      <p class="signature">Bhargav &amp; Dibyajyoti</p>
    </article>
    <section id="founders" aria-labelledby="founders-title">
      <h2 id="founders-title">Meet the founders</h2>
      <div class="founder-pair">
        <article id="bhargav">
          <h3>Bhargav Kalita</h3>
          <strong>Co-founder &amp; CTO</strong>
          <p>Bhargav is a multidisciplinary designer and self-taught software developer with a BSc in Physics. He leads design and engineering at Shikshak. He designs and builds the tools families and teachers use to find each other, plan lessons and share homework.</p>
        </article>
        <article id="dibyajyoti">
          <h3>Dibyajyoti Kalita</h3>
          <strong>Co-founder &amp; Chief Advisor</strong>
          <p>Dibyajyoti brings 10 years of teaching experience to Shikshak. He holds a BSc in Physics and a master’s degree in Economics. He works in the Government of Assam’s Department of Education and advises Shikshak on the everyday needs of teachers and families.</p>
        </article>
      </div>
    </section>
    <nav class="hero-actions" aria-label="Get started with Shikshak">
      <a class="button" href="/#signup/student">Find a tutor <span aria-hidden="true">→</span></a>
      <a class="button secondary" href="/#signup/teacher">Join as a tutor</a>
    </nav>
  </main>
  ${publicFooter}
</body>
</html>`;
}
