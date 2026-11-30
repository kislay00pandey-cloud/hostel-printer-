'use strict';
const $ = id => document.getElementById(id);
const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(Number(n)||0);
function client(storageKey){if(!window.supabase)throw Error('Supabase library failed to load. Check your connection and refresh.');return window.supabase.createClient(PORTAL.url,PORTAL.key,{auth:{storageKey,detectSessionInUrl:false}});}
function msg(text,error=false){$('notice').hidden=!text;$('notice').textContent=text||'';$('notice').classList.toggle('error',error);}
function err(e){return e?.message||String(e);}
function badge(el,status){el.className='badge '+(status==='Paid'?'paid':status==='Pending'?'pending':'');el.textContent=status==='Pending'?'Under verification':status;}
function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
async function captcha(id){if(!PORTAL.turnstileSiteKey)return {token:()=>undefined,reset:()=>{}};await new Promise((resolve,reject)=>{if(window.turnstile)return resolve();const s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.onload=resolve;s.onerror=()=>reject(Error('CAPTCHA failed to load'));document.head.append(s);});const widget=window.turnstile.render('#'+id,{sitekey:PORTAL.turnstileSiteKey});return {token:()=>{const t=window.turnstile.getResponse(widget);if(!t)throw Error('Please complete the security check.');return t;},reset:()=>window.turnstile.reset(widget)};}
