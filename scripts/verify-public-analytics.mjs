import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const source=await readFile('public/public-analytics.js','utf8');
function scenario({path='/blog',hash='',search='',host='shikshak.co.in',choice=null}={}) {
 const requests=[], events={}, documentEvents={}, buttons=[], data=new Map(choice?[['shikshak-public-analytics-v1',choice]]:[]);
 const loc={hostname:host,pathname:path,hash,search,origin:'https://'+host,href:'https://'+host+path+search+hash,reload(){this.reloaded=true;}};
 const el=tag=>({tag,hidden:false,addEventListener(type,fn){this[type]=fn;},remove(){},setAttribute(){},querySelectorAll(){return ['adult-allow','decline'].map(choice=>{const b=el('button');b.dataset={choice};buttons.push(b);return b;});}});
 const window={addEventListener(name,fn){events[name]=fn;}};
 class TestLink { constructor(action,href){this.action=action;this.href=href;} closest(){return this;} getAttribute(){return this.action;} }
 const document={body:{append(){}},head:{append(node){if(node.src)requests.push(node.src);}},readyState:'complete',referrer:'https://www.google.com/search?q=private',title:'Public resource',createElement:el,addEventListener(name,fn){(documentEvents[name]??=[]).push(fn);}};
 vm.runInNewContext(source,{window,document,location:loc,localStorage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)},URL,Date,Element:TestLink});
 return {requests,events,buttons,window,loc,data,click(action,href){for(const fn of documentEvents.click??[])fn({target:new TestLink(action,href)});}};
}
let a=scenario();assert.equal(a.requests.length,0);a.buttons[1].click();assert.equal(a.requests.length,0);
a=scenario();a.buttons[0].click();assert.equal(a.requests.length,1);assert.ok(a.requests[0].includes('G-M6N87L9S57'));
const page=[...a.window.dataLayer].find(v=>v[0]==='event');assert.equal(page[2].page_location,'https://shikshak.co.in/blog');assert.equal(page[2].page_referrer,'https://www.google.com/');
for(const input of [{host:'preview.workers.dev'},{path:'/api/v1/private'},{path:'/',hash:'#student/classroom/private-id'},{path:'/blog',search:'?email=private'},{path:'/blog',choice:'decline'}])assert.equal(scenario({...input,choice:input.choice??'adult-allow'}).requests.length,0);
a=scenario({path:'/',choice:'adult-allow'});assert.equal(a.requests.length,0);a.events['shikshak:public-analytics-ready']();assert.equal(a.requests.length,1);a.loc.hash='#signup';a.events.hashchange({stopImmediatePropagation(){}});assert.equal(a.loc.reloaded,true);assert.equal(a.window['ga-disable-G-M6N87L9S57'],true);
a=scenario({choice:'adult-allow'});a.buttons[1].click();assert.equal(a.loc.reloaded,true);assert.equal(a.window['ga-disable-G-M6N87L9S57'],true);
a=scenario({choice:'adult-allow'});a.click('discover','https://shikshak.co.in/tutors/guwahati/class-10');assert.ok(a.window.dataLayer.some(v=>v[0]==='event'&&v[1]==='tutor_discovery_click'));
a=scenario({path:'/tutors/guwahati',choice:'adult-allow'});a.click('signup','https://shikshak.co.in/#signup/student');assert.ok(a.window.dataLayer.some(v=>v[0]==='event'&&v[1]==='tutor_signup_intent'));
a=scenario({choice:'decline'});a.click('discover','https://shikshak.co.in/tutors/guwahati');assert.equal(a.window.dataLayer,undefined);
a=scenario({choice:'adult-allow'});a.click('discover','https://example.com/tutors/guwahati');assert.ok(!a.window.dataLayer.some(v=>v[1]==='tutor_discovery_click'));
console.log('Public analytics consent, route and data minimisation tests passed');
