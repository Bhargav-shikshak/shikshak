import assert from 'node:assert/strict';
import {build} from 'vite';
import {mkdtemp,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
const dir=await mkdtemp(join(tmpdir(),'shikshak-seo-'));
try {
 await build({configFile:false,build:{ssr:'backend/seo.ts',outDir:dir,emptyOutDir:true,minify:false}});
 await writeFile(join(dir,'package.json'),'{"type":"module"}');
 const {publicSeo,pages}=await import(pathToFileURL(join(dir,'seo.js')).href);
 const req=(path,method='GET')=>publicSeo(new Request('https://shikshak.co.in'+path,{method}));
 for(const p of pages){
 const r=req(p.path);assert.equal(r.status,200);const h=await r.text();
 assert.ok(h.includes('<h1>'));assert.ok(h.includes('rel="canonical" href="https://shikshak.co.in'+p.path+'"'));
 assert.equal(r.headers.has('X-Robots-Tag'),!p.index);assert.ok(h.includes('application/ld+json'));
 }
 const sitemap=await req('/sitemap.xml').text();
 const expected=['/tutors/guwahati','/tuition-jobs/guwahati','/tutors/guwahati/maths','/tutors/guwahati/physics','/tutors/guwahati/english','/tutors/guwahati/chemistry','/tutors/guwahati/class-10','/tutors/guwahati/class-12','/tutors/guwahati/how-to-choose-a-home-tutor','/tutors/guwahati/home-tuition-fees'];
 expected.push("/tutors/guwahati/class-5","/tutors/guwahati/class-6","/tutors/guwahati/class-7","/tutors/guwahati/class-8","/tutors/guwahati/class-9","/tutors/guwahati/class-11","/tutors/guwahati/science","/tutors/guwahati/biology");
 assert.deepEqual(pages.filter(p=>p.index).map(p=>p.path).sort(),expected.sort());
 assert.equal(req('/tutors/guwahati/areas/beltola').headers.get('X-Robots-Tag'),'noindex, follow');
 assert.equal(req('/tutors/guwahati/biology').headers.has('X-Robots-Tag'),false);
 assert.equal(req('/tutors/guwahati/science').headers.has('X-Robots-Tag'),false);
 const directoryHtml=await req('/tutors/guwahati').text();
 const jobsHtml=await req('/tuition-jobs/guwahati').text();
 assert.ok(directoryHtml.includes('Home tuition in Guwahati'));
 assert.ok(directoryHtml.includes('href="/tutors/guwahati/science"'));
 assert.ok(jobsHtml.includes('href="/tutors/guwahati"'));
 assert.ok(!jobsHtml.includes('Home tuition by subject'));
 assert.ok(!jobsHtml.includes('href="/tutors/guwahati/maths"'));
 assert.equal(req('/tutors/guwahati/chemistry').headers.has('X-Robots-Tag'),false);
 assert.ok((await req('/tutors/guwahati/class-10').text()).includes('weekly revision schedule'));
 assert.ok((await req('/tutors/guwahati/home-tuition-fees').text()).includes('does not claim a market-average fee'));
 assert.ok((await req('/tuition-jobs/guwahati').text()).includes('/#signup/teacher'));
 assert.equal((await req('/tutors/guwahati/maths').text()).includes('coordinate geometry'),true);
 assert.equal((await req('/tutors/guwahati/physics').text()).includes('electromagnetism'),true);
 for(const p of pages)assert.equal(sitemap.includes('<loc>https://shikshak.co.in'+p.path+'</loc>'),p.index);
 assert.equal(req('/teacher/private-id').status,404);
 assert.equal(req('/tutors/guwahati/unknown').status,404);
 assert.equal(req('/home-tuition/guwahati').status,308);
 assert.equal(req('/tutors/guwahati/').status,308);
 const blogs=["/blog","/blog/understanding-assam-school-education","/blog/home-tuition-beyond-guwahati","/blog/supporting-multilingual-learners-assam","/blog/hslc-higher-secondary-study-planning"];
 blogs.push("/blog/choosing-maths-tuition-class-10","/blog/home-tuition-vs-coaching-centres","/blog/planning-weekly-home-tuition");
 for(const path of blogs){const response=req(path);assert.equal(response.status,200);assert.equal(response.headers.has('X-Robots-Tag'),false);const html=await response.text();assert.ok(html.includes('<h1>'));assert.ok(html.includes('rel="canonical" href="https://shikshak.co.in'+path+'"'));assert.ok(html.includes('application/ld+json'));assert.ok(sitemap.includes('<loc>https://shikshak.co.in'+path+'</loc>'));}
 const blogHome=await req('/blog').text();for(const path of blogs.slice(1))assert.ok(blogHome.includes('href="'+path+'"'));
 assert.ok((await req(blogs[1]).text()).includes('BlogPosting'));
 assert.ok((await req(blogs[1]).text()).includes('https://asseb.in/'));
 assert.equal(req('/blog/unknown').status,404);
 assert.equal(req('/blog/unknown').headers.get('X-Robots-Tag'),'noindex, follow');
 assert.equal(req('/blog/').status,308);
 assert.equal(await req('/blog','HEAD').text(),'');
 assert.equal(req('/api/v1/health'),null);
 assert.equal(await req('/sitemap.xml','HEAD').text(),'');
 console.log('SEO routes, metadata, sitemap and privacy defaults passed');
}finally{await rm(dir,{recursive:true,force:true});}
