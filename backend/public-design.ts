// Shared server-rendered public page design, matching src/components/Landing.css.
export const publicCss = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&family=Signika:wght@400;500;600;700&display=swap');
:root{--paper:#fcfaf5;--surface:#fffefa;--ink:#28293e;--muted:#676776;--purple:#685b99;--lavender:#eee9f6;--peach:#fff3e8;--line:#e7e0d7;--coral:#f48768;font-family:"DM Sans","Segoe UI",sans-serif;color:var(--ink);background:var(--paper);font-synthesis:none}
*{box-sizing:border-box}
body{margin:0;min-width:0;font-size:16px;line-height:1.75;overflow-wrap:anywhere}
a{color:#51477f;text-underline-offset:4px}
a:hover{color:#33304b}
a:focus-visible{outline:3px solid var(--purple);outline-offset:4px}
h1,h2{font-family:"Signika","DM Sans",sans-serif;font-weight:700;letter-spacing:-.045em;line-height:1.08;margin:0 0 16px}
h1{font-size:clamp(2.65rem,5.7vw,5.1rem);max-width:900px}
h2{font-size:clamp(1.65rem,2.8vw,2.4rem)}
p{margin:0 0 16px;max-width:72ch;color:var(--muted)}
.public-skip{position:absolute;top:8px;left:8px;padding:10px;background:white;z-index:50}
.public-skip:not(:focus){clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
.public-header{position:sticky;top:0;z-index:20;background:#fffdf7f2;border-bottom:1px solid var(--line);backdrop-filter:blur(18px)}
.public-header-inner{max-width:1460px;margin:auto;min-height:82px;padding:9px clamp(20px,4.4vw,68px);display:flex;align-items:center;justify-content:space-between;gap:24px}
.brand{display:inline-flex;align-items:center;gap:10px;flex:none;font:800 25px/1 "Manrope","DM Sans",sans-serif;letter-spacing:-1.5px;text-decoration:none;color:var(--ink)}
.brand img{width:54px;height:54px;object-fit:contain}
.brand span span{color:#494975}.brand b{color:#c3563b}
.public-nav,.public-actions{display:flex;align-items:center;gap:clamp(10px,2vw,26px);flex-wrap:wrap}
.public-nav a,.public-login{font-size:13px;font-weight:700;color:#555469;text-decoration:none}
.public-nav a:hover,.public-nav a[aria-current]{color:#4c4180;text-decoration:underline}
.public-actions{flex:none;gap:14px}
.public-top-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:43px;padding:8px 17px;border-radius:11px;color:white;background:#33304b;text-decoration:none;font-size:12px;font-weight:800}
.public-top-cta:hover{background:#555080;color:white}
.public-main{max-width:1360px;margin:auto;padding:clamp(30px,5vw,70px) clamp(20px,4.4vw,68px) 80px}
.breadcrumbs{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:13px;color:var(--muted);margin-bottom:24px}
.breadcrumbs a{text-decoration:none}
.hero{position:relative;isolation:isolate;overflow:hidden;padding:clamp(28px,5vw,64px);border:1px solid #e5deed;border-radius:28px;background:var(--lavender);margin-bottom:42px}
.hero::after{content:"";position:absolute;z-index:-1;right:-70px;top:-100px;width:310px;height:310px;border:1.5px dashed #bdb1d2;border-radius:50%;pointer-events:none}
.hero::before{content:"";position:absolute;z-index:-1;right:9%;bottom:-90px;width:180px;height:180px;border-radius:50%;background:#f9d8c5;opacity:.65;pointer-events:none}
.hero h1{color:var(--ink)}.hero .intro{max-width:64ch}
.kicker{color:#64598f;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;margin-bottom:16px}
.intro{font-size:clamp(16px,1.6vw,19px);line-height:1.75}
.hero-actions{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:25px 0 0}
.button{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:51px;padding:12px 20px;color:#2a2430;background:var(--coral);border:1px solid #ee775a;border-radius:12px;font-size:14px;font-weight:800;box-shadow:0 8px 19px #cf87782a;text-decoration:none;transition:background .18s ease,transform .18s ease}
.button:hover{background:#f59c7e;color:#2a2430;transform:translateY(-2px)}
.button.secondary{background:white;color:#49456f;border-color:#dcd4e2;box-shadow:none}
.button.secondary:hover{background:#f3f0f9}
.guide-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin:0 0 48px}
.panel{border:1px solid var(--line);border-radius:22px;padding:clamp(22px,3vw,36px);background:var(--surface)}
.guide-grid .panel:nth-child(2){background:var(--peach);border-color:#f3e4d8}
.panel p:last-child,.hero p:last-child,.card p:last-child{margin-bottom:0}
.link-section{margin:44px 0}
.link-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;list-style:none;margin:20px 0 0;padding:0}
.link-grid li{min-width:0}
.link-grid a{display:flex;align-items:center;justify-content:space-between;gap:12px;height:100%;min-height:64px;padding:16px 18px;color:#49456f;background:var(--surface);border:1px solid #e5deed;border-radius:14px;font-size:14px;font-weight:700;text-decoration:none}
.link-grid a::after{content:"→";flex:none;color:var(--purple)}
.link-grid a:hover{background:var(--lavender);border-color:#c8bde0}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin:24px 0 0}
.card{display:flex;flex-direction:column;align-items:flex-start;min-width:0;padding:26px;border:1px solid var(--line);border-radius:20px;background:var(--surface)}
.card:nth-child(3n+2){background:#f4f0f9;border-color:#ebe3f1}
.card:nth-child(3n+3){background:var(--peach);border-color:#f3e4d8}
.card h2{font-size:clamp(1.45rem,2.2vw,1.9rem);line-height:1.18;margin-bottom:14px}
.card h2 a{text-decoration:none;color:var(--ink)}
.card h2 a:hover{text-decoration:underline}
.card>a:last-child{margin-top:auto;padding-top:8px;font-size:14px;font-weight:700}
.journal-topics{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 42px}.journal-topics a{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;background:var(--surface);border:1px solid var(--line);border-radius:12px;text-decoration:none;font-size:13px;font-weight:700}.journal-topics a:hover{background:var(--lavender)}.journal-topics span{color:var(--muted);font-size:11px}.journal-group{margin:48px 0;scroll-margin-top:150px}.article-toc{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:24px;margin:30px 0}.article-toc h2{font-size:1.6rem}.article-toc ol{margin:0;padding-left:22px}.article-toc li{margin:7px 0}.article section[id]{scroll-margin-top:150px}.journal-all{margin-top:24px}.article{max-width:800px;margin:0 auto 64px}
.article .hero{margin-bottom:34px;padding:clamp(24px,4vw,44px)}
.article h1{font-size:clamp(2.35rem,5vw,4.1rem)}
.article section:not(.hero){margin:36px 0}
.article section p{font-size:1.05rem;line-height:1.85}
.article .byline{font-size:13px;font-weight:700;color:#64598f;margin:14px 0 0}
.article ul{padding-left:1.4em}
.article aside,.guide-end{margin-top:38px;border-radius:22px;padding:clamp(22px,4vw,38px);background:var(--lavender);border:1px solid #e5deed}
.public-footer{border-top:1px solid var(--line);background:#f5f0e9}
.public-footer-inner{max-width:1360px;margin:auto;padding:30px clamp(20px,4.4vw,68px);display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
.public-footer nav{display:flex;flex-wrap:wrap;gap:18px;font-size:13px}
.public-footer .brand img{width:40px;height:40px}
.public-footer .brand{font-size:21px}
@media(max-width:900px){.public-header-inner{flex-wrap:wrap;gap:8px 16px}.public-nav{order:3;flex-basis:100%;padding:2px 0 8px;gap:18px}.public-actions{margin-left:auto}.grid,.link-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:640px){.public-header-inner{min-height:64px;padding:6px 14px}.brand{font-size:21px;gap:4px}.brand img{width:43px;height:43px}.public-actions{gap:8px}.public-login,.public-top-cta{font-size:11px}.public-top-cta{min-height:36px;padding:8px 10px}.public-nav{gap:12px}.public-nav a{font-size:12px}.public-main{padding:24px 17px 48px}.hero{padding:26px 20px;border-radius:20px;margin-bottom:25px}.hero h1{font-size:clamp(2.3rem,10.5vw,3.5rem)}.guide-grid,.grid,.link-grid{grid-template-columns:1fr;gap:12px}.link-section{margin:30px 0}.button{min-height:46px;padding:10px 14px;font-size:13px}.card,.panel{padding:22px}.article{margin-bottom:42px}.public-footer-inner{padding:24px 17px}}
@media(max-width:360px){.public-header-inner{gap:6px}.brand{font-size:18px}.brand img{width:36px;height:36px}.public-actions{gap:6px}.public-top-cta{padding-inline:7px}}
@media(prefers-reduced-motion:reduce){.button{transition:none}.button:hover{transform:none}}
`;
const brand = '<a class="brand" href="/" aria-label="Shikshak home"><img src="/shikshak-logo.png" width="54" height="54" alt=""><span>Shik<span>shak</span><b>.</b></span></a>';
export function publicHeader(active: 'tuition' | 'journal' | 'teaching' | 'about') {
 const nav = (href:string,label:string,section:typeof active) => '<a href="'+href+'"'+(section===active?' aria-current="location"':'')+'>'+label+'</a>';
 return '<a class="public-skip" href="#public-main">Skip to content</a><header class="public-header"><div class="public-header-inner">'+brand+'<nav class="public-nav" aria-label="Public navigation">'+nav('/tutors/guwahati','Find home tutors','tuition')+nav('/blog','Blog','journal')+nav('/tuition-jobs/guwahati','For teachers','teaching')+nav('/about','Our story','about')+'</nav><div class="public-actions"><a class="public-login" href="/#login">Log in</a><a class="public-top-cta" href="/#signup">Get started <span aria-hidden="true">→</span></a></div></div></header>';
}
export const publicFooter='<footer class="public-footer"><div class="public-footer-inner">'+brand+'<nav aria-label="Footer navigation"><a href="/">Home</a><a href="/about">Our story</a><a href="/tutors/guwahati">Find tuition</a><a href="/blog">Journal</a><a href="/tuition-jobs/guwahati">For tutors</a><a href="/#privacy">Privacy</a><a href="/#terms">Terms</a></nav></div></footer>';
