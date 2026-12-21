import { publicCss, publicHeader, publicFooter } from './public-design';
import { posts } from '../shared/blog';
const SITE='https://shikshak.co.in';
const esc=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
export function blogResponse(path:string):Response {
 const post=posts.find(p=>path==='/blog/'+p.slug);
 const home=path==='/blog', found=home||Boolean(post);
 const title=home?'Assam education and tuition journal':post?.title??'Article not found';
 const description=home?'Study guides for Classes 1–12, subject learning resources, revision techniques, exam updates and practical educational advice for families across Assam.':post?.description??'This article is unavailable.';
 const url=SITE+path;
 const graph:Record<string,unknown>[]=[
 {'@type':'Organization','@id':SITE+'/#organization',name:'Shikshak',url:SITE+'/',logo:SITE+'/shikshak-logo.png'},
 {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Shikshak',item:SITE+'/'},{'@type':'ListItem',position:2,name:'Blog',item:SITE+'/blog'},...(post?[{'@type':'ListItem',position:3,name:post.title,item:url}]:[])]}
 ];
 if(post)graph.push({'@type':'BlogPosting',headline:post.title,description:post.description,url,mainEntityOfPage:url,inLanguage:'en-IN',author:{'@id':SITE+'/#organization'},publisher:{'@id':SITE+'/#organization'},articleSection:post.category,...(post.sources.length?{citation:post.sources.map(s=>s.url)}:{})});
 else if(home)graph.push({'@type':'Blog',name:title,description,url,inLanguage:'en-IN',publisher:{'@id':SITE+'/#organization'},blogPost:posts.map(p=>({'@type':'BlogPosting',headline:p.title,url:SITE+'/blog/'+p.slug}))});
 const cards=(list:typeof posts)=>'<div class="grid">'+list.map(p=>'<article class="card"><p class="kicker">'+esc(p.category)+'</p><h2><a href="/blog/'+esc(p.slug)+'">'+esc(p.title)+'</a></h2><p>'+esc(p.description)+'</p><a href="/blog/'+esc(p.slug)+'">Read article</a></article>').join('')+'</div>';
 const categories = ['Class-wise study guides','Subject-wise learning','Study methods & routines','Exam dates & resources','Education in Assam','Parent & student guides','Education landscape','Tuition landscape','Learning & teaching','Exams & study'];
 const groups = categories.map((name,i)=>({name,id:'topic-'+i,items:posts.filter(p=>p.category===name)})).filter(g=>g.items.length);
 const categoryNav = '<nav class="journal-topics" aria-label="Browse articles by topic">'+groups.map(g=>'<a href="#'+g.id+'">'+esc(g.name)+' <span>'+g.items.length+'</span></a>').join('')+'</nav>';
 const directory = groups.map(g=>'<section class="journal-group" id="'+g.id+'"><h2>'+esc(g.name)+'</h2>'+cards(g.items)+'</section>').join('');
 const classNumber = (slug:string) => slug.match(/class-(\d+)/)?.[1];
 const relatedScore = (candidate:typeof posts[number]) => post ? (candidate.related===post.related && post.related!=='/tutors/guwahati'?6:0)+(classNumber(post.slug)&&classNumber(candidate.slug)===classNumber(post.slug)?8:0)+(candidate.category===post.category?2:0) : 0;
 const related = post ? posts.filter(p=>p!==post&&relatedScore(p)>0).sort((a,b)=>relatedScore(b)-relatedScore(a)).slice(0,3) : [];
 const tutorLabel = post?.related.match(/\/class-(\d+)$/) ? 'Find Class '+post.related.match(/\/class-(\d+)$/)![1]+' home tutors' : post?.related.match(/\/(maths|english|science|physics|chemistry|biology)$/) ? 'Find '+post.related.split('/').pop()+' home tutors' : 'Find home tutors in Guwahati';
 const tutorPath = post?.related && !post.related.endsWith('home-tutor') && !post.related.endsWith('fees') ? post.related : '/tutors/guwahati';
 const contextualLinks: Record<string, [string,string][]> = {
 'class-10-english-study-guide': [['english','English home tuition in Guwahati'],['class-10','Class 10 home tutors']],
 'assam-hslc-hs-exam-routine-2027': [['class-10','Class 10 HSLC tuition'],['class-12','Class 12 higher secondary tuition']],
 'assam-hslc-2027-60-day-revision-plan': [['class-10','Class 10 home tuition'],['maths','Maths tuition'],['science','Science tuition']],
 'class-12-study-tips-board-exam-plan': [['class-12','Class 12 home tuition'],['physics','Physics tuition'],['chemistry','Chemistry tuition']],
 'how-to-study-chemistry-class-11-12': [['chemistry','Chemistry home tutors'],['class-11','Class 11 PCM tuition support'],['class-12','Class 12 tuition']],
 'class-7-study-tips': [['class-7','Class 7 home tuition']],
 'class-6-study-tips': [['class-6','Class 6 home tuition']],
 'how-to-study-biology-class-11-12': [['biology','Biology home tuition'],['class-11','Class 11 tuition']],
 };
 const contextual = post ? (contextualLinks[post.slug] ?? []).filter(([target])=>'/tutors/guwahati/'+target!==tutorPath) : [];
 const contextualHtml = contextual.length ? '<section><h2>Related tuition support</h2><p>If independent practice reveals a persistent learning gap, explore subject or class-specific support. Check current tutor availability after signing in.</p><ul>'+contextual.map(([target,label])=>'<li><a data-seo-cta="discover" href="/tutors/guwahati/'+esc(target)+'">'+esc(label)+'</a></li>').join('')+'</ul></section>' : '';
 const programme = post?.slug === 'assam-hslc-hs-exam-routine-2027'
   ? post.sources.find(source => source.url.startsWith('https://site.sebaonline.org/') && source.url.endsWith('.pdf'))
   : undefined;
 const programmeLink = programme ? '<p><a href="'+esc(programme.url)+'">Open the official Assam HSLC 2027 timetable (PDF)</a></p>' : '';
 const toc = post ? '<nav class="article-toc" aria-label="On this page"><h2>In this guide</h2><ol>'+post.sections.map(([heading],i)=>'<li><a href="#section-'+i+'">'+esc(heading)+'</a></li>').join('')+'</ol></nav>' : '';
 const body=home?'<section class="hero"><p class="kicker">THE SHIKSHAK JOURNAL · ASSAM</p><h1>'+esc(title)+'</h1><p class="intro">'+esc(description)+'</p></section>'+categoryNav+directory:post?'<article class="article"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/blog">All articles</a></nav><section class="hero"><p class="kicker">'+esc(post.category)+'</p><h1>'+esc(post.title)+'</h1><p class="intro">'+esc(post.description)+'</p><p class="byline">By Shikshak</p>'+programmeLink+'</section>'+toc+post.sections.map(([heading,body],i)=>'<section id="section-'+i+'"><h2>'+esc(heading)+'</h2>'+body.split(/\n\n+/).map(p=>'<p>'+esc(p)+'</p>').join('')+'</section>').join('')+contextualHtml+(post.sources.length?'<section><h2>Sources and further reading</h2><ul>'+post.sources.map(s=>'<li><a href="'+esc(s.url)+'">'+esc(s.label)+'</a></li>').join('')+'</ul></section>':'')+'<aside><h2>Need help with your learning goals?</h2><p>Explore nearby home tuition options in Guwahati by subject, class and area. Sign in to check current listings and arrange a lesson with a suitable teacher.</p><a class="button" data-seo-cta="discover" href="'+esc(tutorPath)+'">'+esc(tutorLabel)+'</a>'+(tutorPath!=='/tutors/guwahati'?'<p><a data-seo-cta="discover" href="/tutors/guwahati">Explore all home tutors in Guwahati</a></p>':'')+'<p><a href="/tutors/guwahati/how-to-choose-a-home-tutor">Choosing a home tutor</a> · <a href="/tutors/guwahati/home-tuition-fees">Compare tuition fees</a></p></aside></article><section><h2>More from the journal</h2>'+cards(related.length?related:posts.filter(p=>p!==post).slice(0,3))+'<p class="journal-all"><a href="/blog">Explore all study resources →</a></p></section>':'<h1>Article not found</h1><p><a href="/blog">Browse all articles</a></p>';
 const html='<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+' | Shikshak</title><meta name="description" content="'+esc(description)+'"><meta name="robots" content="'+(found?'index, follow':'noindex, follow')+'">'+(found?'<link rel="canonical" href="'+esc(url)+'">':'')+'<link rel="icon" href="/shikshak-logo.png"><meta property="og:type" content="'+(post?'article':'website')+'"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+esc(url)+'"><meta property="og:site_name" content="Shikshak"><meta property="og:locale" content="en_IN"><meta property="og:image" content="'+SITE+'/shikshak-logo.png">'+(found?'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')+'</script>':'')+'<meta name="theme-color" content="#fcfaf5"><style>'+publicCss+'</style><link rel="stylesheet" href="/ink.css"><script defer src="/ink.js"></script></head><body>'+publicHeader('journal')+'<main class="public-main" id="public-main">'+body+'</main>'+publicFooter+(found?'<script src="/public-analytics.js" data-scope="public"></script>':'')+'</body></html>';
 return new Response(html,{status:found?200:404,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff',...(!found?{'X-Robots-Tag':'noindex, follow'}:{})}});
}
