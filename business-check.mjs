import {preview} from "vite"
import {chromium} from "playwright"
import assert from "node:assert/strict"
import projects from "./src/projects.json" with {type:"json"}
const server=await preview({preview:{host:"127.0.0.1",port:4192,strictPort:true}})
const browser=await chromium.launch({channel:"msedge"})
try{
const base="http://127.0.0.1:4192"
const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:"reduce",permissions:["clipboard-read","clipboard-write"],acceptDownloads:true})
await p.addInitScript(()=>{window.open=url=>window.mock=url;Object.defineProperty(navigator,"share",{value:undefined});Object.defineProperty(navigator,"clipboard",{value:{writeText:async text=>window.copied=text}})})
p.setDefaultTimeout(7000)
const errors=[]
p.on("pageerror",e=>errors.push(e.message))
p.on("console",e=>{if(e.type()==="error")errors.push(e.text())})
async function open(route,selector){await p.goto(base+route);await p.waitForSelector(selector);assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth),route)}
await open("/","#projects .actions")
assert.equal(await p.locator("#projects .actions").count(),9)
for(const [i,proj] of projects.entries()){
const card=p.locator("#projects .swiper-slide").nth(i)
assert((await card.innerText()).includes(proj.squareFeet.toLocaleString("en-IN")))
assert((await card.locator("img").getAttribute("src")).includes(proj.slug))
assert((await card.locator(".actions a").last().getAttribute("href")).includes(proj.slug))
}
for(const [i,count] of [9,3,4,3,4,3].entries()){
await p.locator(".filters button").nth(i).click()
assert.equal(await p.locator("#projects .actions").count(),count)
}
await p.locator(".filters button").first().click()
await p.locator("#projects .actions button").first().click()
await p.locator("#projects .actions button").nth(1).click()
assert((await p.evaluate(()=>window.copied)).includes("project-01"))
await open("/shortlist",".tiles article")
assert.equal(await p.locator(".tiles article").count(),1)
assert((await p.locator(".extras a.pill").getAttribute("href")).includes("project-01"))
await open("/tools",".plot")
assert((await p.locator(".tiles article").first().innerText()).replace(/\s/g,"").includes("Grounds1"))
await p.locator(".tiles input").nth(1).fill("60")
assert((await p.locator(".tiles output").innerText()).includes("1800"))
await p.locator(".checks input[type=checkbox]").first().check()
assert((await p.locator(".extras .pill").getAttribute("href")).includes("measurements"))
await open("/contact?service=4","form input")
await p.locator("form input").first().fill("Test")
await p.locator("form input").last().fill("Morning")
await p.click("form button")
assert((await p.evaluate(()=>window.mock)).includes("Morning"))
await open("/faq",".journey")
await p.locator("summary").first().click()
await p.waitForSelector("details[open]")
await open("/contact-card",".business")
for(const ext of ["vcf","png","pdf"]){
const [d]=await Promise.all([p.waitForEvent("download"),p.locator('a[download][href$=".'+ext+'"]').first().click()])
assert.equal(await d.failure(),null)
}
await p.click("text=தமிழ்")
assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
assert.deepEqual(errors,[])
console.log("Cards, filters, shortlist, sharing, tools, callback, FAQ and three downloads passed")
}finally{await browser.close();server.httpServer.close()}

