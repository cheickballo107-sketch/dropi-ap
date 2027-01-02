/* DROPI DELIVERY · Rider premium cockpit — 02/01/2027
   Visual layer only: preserves existing Supabase/RLS and mission handlers.
   No fake GPS, mission, payment or availability data is generated. */
(()=>{'use strict';
if(window.__dropiRiderCockpit2027)return;window.__dropiRiderCockpit2027=true;
const $=s=>document.querySelector(s);
const byId=id=>document.getElementById(id);
let focus=false;
const css=`
.dropi-rider-live-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0 18px}
.dropi-rider-live-stat{min-width:0;padding:13px 14px;border:1px solid #e5ebe5;border-radius:15px;background:#fff}
.dropi-rider-live-stat strong{display:block;color:#20372a;font-size:clamp(20px,3vw,27px);line-height:1.1;font-weight:950;font-variant-numeric:tabular-nums}
.dropi-rider-live-stat span{display:block;margin-top:5px;color:#748078;font-size:10px;font-weight:800;line-height:1.4}
@media(max-width:420px){.dropi-rider-live-stats{gap:7px}.dropi-rider-live-stat{padding:11px 9px}.dropi-rider-live-stat span{font-size:9px}}

.dropi-rider-voice-tools{display:flex;flex-wrap:wrap;gap:9px;margin:0 0 16px}
.dropi-rider-voice-tools button{min-height:48px;padding:0 15px;border:1px solid #dfe7e0;border-radius:13px;background:#fff;color:#284333;font-size:12px;font-weight:900}
.dropi-rider-voice-tools button.primary{border-color:#e96a36;background:#e96a36;color:#fff}
.dropi-rider-voice-tools button:disabled{opacity:.55}
.dropi-rider-voice-hint{align-self:center;color:#77837a;font-size:10px;line-height:1.5}
@media(max-width:420px){.dropi-rider-voice-tools button{flex:1 1 135px}}

#view-deliverer-space{--rider-ink:#182820;--rider-muted:#718078;--rider-orange:#f16b32;--rider-line:rgba(31,54,42,.11);color:var(--rider-ink)}
#view-deliverer-space .driver-head{position:relative;overflow:hidden;border:1px solid rgba(220,235,226,.9)!important;border-radius:26px!important;padding:clamp(22px,4vw,38px)!important;background:radial-gradient(circle at 88% 12%,rgba(244,161,103,.22),transparent 32%),linear-gradient(125deg,#102b21,#1d4433 58%,#294c3c)!important;color:#fff;box-shadow:0 18px 48px rgba(18,46,32,.13)}
#view-deliverer-space .driver-head .kicker{color:#f7b88f;letter-spacing:1.8px;font-weight:900}
#view-deliverer-space .driver-head h1{color:#fff;font-size:clamp(27px,4vw,42px);letter-spacing:-1.2px;line-height:1.06;max-width:680px}
#view-deliverer-space .driver-head p{color:#d9e6dd;max-width:620px;line-height:1.7}
#view-deliverer-space .portal-mark{display:grid;place-items:center;width:64px;height:64px;border-radius:21px;background:linear-gradient(145deg,#ff9b61,#e95c25);color:white;font-size:30px;font-weight:950;box-shadow:0 12px 26px #071b1266}
.dropi-rider-topline{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 16px}
.dropi-rider-brand{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:950;letter-spacing:1.5px}
.dropi-rider-brand-mark{display:grid;place-items:center;width:36px;height:36px;border-radius:12px;background:#f16b32;color:#fff;font-size:19px;font-weight:950}
.dropi-rider-safety-pill{display:inline-flex;align-items:center;gap:7px;border:1px solid #dce8df;border-radius:999px;background:#f5faf6;padding:8px 12px;color:#31523d;font-size:10px;font-weight:850}
.dropi-rider-safety-pill i{width:7px;height:7px;border-radius:50%;background:#3b9a61}
.dropi-rider-cockpit{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(250px,.85fr);gap:15px;margin:18px 0}
.dropi-rider-card{min-width:0;border:1px solid var(--rider-line);border-radius:21px;background:linear-gradient(145deg,#fff,#fbfcfa);padding:19px;box-shadow:0 9px 28px rgba(25,45,33,.045)}
.dropi-rider-card h2,.dropi-rider-card h3{margin:4px 0 8px;letter-spacing:-.4px}
.dropi-rider-eyebrow{font-size:9px;font-weight:950;letter-spacing:1.7px;color:#b75b35;text-transform:uppercase}
.dropi-rider-big{font-size:clamp(24px,3.2vw,35px);line-height:1.08;letter-spacing:-1px;font-weight:900}
.dropi-rider-sub{font-size:12px;line-height:1.6;color:#748078}
.dropi-rider-controls{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:17px}
.dropi-rider-controls button{min-height:58px;border-radius:15px!important;font-size:13px!important;font-weight:900!important;box-shadow:none!important}
.dropi-rider-controls #delivererOnline{background:linear-gradient(135deg,#f67c43,#e65c28)!important;border:0!important;color:#fff!important}
.dropi-rider-controls #delivererOffline{background:#f2f4f1!important;border:1px solid #e1e7e1!important;color:#34473a!important}
.dropi-rider-controls #delivererRefresh{grid-column:1/-1;min-height:46px;background:#fff!important;border:1px solid #e3e8e3!important;color:#3c5143!important}
.dropi-rider-quick-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0 20px}
.dropi-rider-quick{display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-width:0;padding:14px;border:1px solid var(--rider-line);border-radius:16px;background:#fff;color:#23382b;text-align:left}
.dropi-rider-quick b{font-size:12px}.dropi-rider-quick small{font-size:10px;color:#78847c;line-height:1.4}
.dropi-rider-quick .glyph{display:grid;place-items:center;width:34px;height:34px;border-radius:11px;background:#fff0e7;color:#bd542b;font-size:17px;font-weight:900}
#view-deliverer-space .driver-map{min-height:240px;border:1px solid #dfe9e2;border-radius:22px;background:radial-gradient(circle at 75% 25%,#fff2e9 0 7%,transparent 8%),linear-gradient(135deg,#edf5ef,#e3eee6);overflow:hidden;box-shadow:inset 0 0 0 1px #fff}
#view-deliverer-space .driver-map .map-label{border-radius:12px;background:#fffdf8eF;color:#385242;padding:10px 14px;font-weight:800}
#view-deliverer-space .driver-map .map-pin{color:#e86531}
#view-deliverer-space .driver-cards{gap:13px}
#view-deliverer-space .driver-cards .portal-card{border:1px solid var(--rider-line);border-radius:18px;background:#fff;box-shadow:0 8px 25px rgba(25,45,33,.045);padding:18px}
#view-deliverer-space .driver-cards .portal-card>span{color:#b65c36;font-size:9px;letter-spacing:1.3px;font-weight:950}
#view-deliverer-space .driver-cards .portal-card h3{font-size:17px;letter-spacing:-.4px}
#view-deliverer-space .driver-cards .portal-card p{font-size:11px;line-height:1.55;color:#748078}
#view-deliverer-space .driver-cards .portal-card .btn{min-height:44px;border-radius:12px;font-weight:850}
#view-deliverer-space #delivererWorkspace{margin-top:20px}
#view-deliverer-space #delivererWorkspace .seller-panel{border:1px solid var(--rider-line);border-radius:22px;background:#fff;padding:clamp(16px,3vw,25px);box-shadow:0 9px 28px rgba(25,45,33,.045)}
#view-deliverer-space #delivererWorkspace h2{font-size:23px;letter-spacing:-.6px}
#view-deliverer-space #delivererWorkspace h3{margin-top:23px;font-size:16px}
#view-deliverer-space #delivererStatus{margin:10px 0;padding:10px 12px;border-radius:11px;background:#f6f8f5}
.dropi-rider-safety-note{display:flex;gap:12px;align-items:flex-start;margin:15px 0;padding:14px;border:1px solid #f0dfce;border-radius:15px;background:#fff8f1;color:#634b3b}
.dropi-rider-safety-note b{display:block;margin-bottom:3px;font-size:11px}
.dropi-rider-safety-note span{font-size:10px;line-height:1.55}
.dropi-rider-focus-shade{display:none}
#view-deliverer-space.rider-focus .dropi-rider-focus-shade{display:flex;position:fixed;z-index:10000;inset:0;align-items:center;justify-content:center;padding:24px;background:rgba(9,22,15,.97);color:#fff;text-align:center}
.dropi-rider-focus-panel{max-width:460px}
.dropi-rider-focus-panel .focus-icon{font-size:46px;margin-bottom:18px}
.dropi-rider-focus-panel h2{font-size:clamp(25px,6vw,36px);color:#fff}
.dropi-rider-focus-panel p{color:#d3e0d7;font-size:14px;line-height:1.7}
.dropi-rider-focus-panel button{margin-top:16px;min-height:52px;padding:0 22px;border:1px solid #ffffff44;border-radius:14px;background:#fff;color:#183124;font-weight:900}
.dropi-rider-focus-toggle{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:52px;margin:12px 0;border:1px solid #e8d6c8;border-radius:14px;background:#fff8f2;color:#81472e;font-size:12px;font-weight:900}
@media(max-width:760px){.dropi-rider-cockpit{grid-template-columns:1fr}.dropi-rider-quick-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.dropi-rider-quick{padding:11px}.dropi-rider-quick small{font-size:9px}#view-deliverer-space .driver-head{border-radius:20px!important}}
@media(max-width:420px){.dropi-rider-quick-grid{grid-template-columns:1fr 1fr}.dropi-rider-quick:last-child{grid-column:1/-1}.dropi-rider-controls{grid-template-columns:1fr}.dropi-rider-controls #delivererRefresh{grid-column:auto}}
@media(prefers-reduced-motion:reduce){#view-deliverer-space *{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
`;
function addStyle(){if(byId('dropi-rider-cockpit-style'))return;const st=document.createElement('style');st.id='dropi-rider-cockpit-style';st.textContent=css;document.head.append(st)}
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n}
function addCockpit(){
 const root=byId('view-deliverer-space');if(!root||byId('dropi-rider-cockpit'))return;
 const head=root.querySelector('.driver-head');if(!head)return;
 const topline=el('div','dropi-rider-topline');const brand=el('div','dropi-rider-brand');brand.append(el('span','dropi-rider-brand-mark','D'),el('span','','DROPI DELIVERY'));
 const safety=el('span','dropi-rider-safety-pill');safety.append(el('i'),document.createTextNode('Sécurité prioritaire'));topline.append(brand,safety);head.prepend(topline);
 const cockpit=el('section','dropi-rider-cockpit');cockpit.id='dropi-rider-cockpit';
 const left=el('article','dropi-rider-card');left.append(el('div','dropi-rider-eyebrow','VOTRE JOURNÉE · ESPACE LIVREUR'),el('div','dropi-rider-big','Prêt à prendre la route ?'),el('p','dropi-rider-sub','Gérez votre disponibilité et vos missions depuis un espace clair, pensé pour les professionnels de la livraison.'));
 const controls=el('div','dropi-rider-controls');
 ['delivererOnline','delivererOffline','delivererRefresh'].forEach(id=>{const b=byId(id);if(b)controls.append(b)});
 left.append(controls);
 const right=el('article','dropi-rider-card');right.append(el('div','dropi-rider-eyebrow','ROUTE & CONCENTRATION'),el('h3','','Votre sécurité passe avant la livraison.'),el('p','dropi-rider-sub','Consultez votre itinéraire et vos informations uniquement lorsque vous êtes stationné en sécurité. Ne manipulez jamais le téléphone en roulant.'));
 const note=el('div','dropi-rider-safety-note');note.append(el('span','','✦'),(()=>{const x=el('div');x.append(el('b','','Un trajet plus serein'),el('span','','Les prochaines évolutions intégreront les consignes vocales et les commandes mains libres compatibles.'));return x})());right.append(note);
 cockpit.append(left,right);head.insertAdjacentElement('afterend',cockpit);
 const quick=el('div','dropi-rider-quick-grid');
 const shortcuts=[['⌖','Mes missions','Voir les courses qui me sont attribuées','delivererMissions'],['↗','Suivi du trajet','Ouvrir les informations de mission','delivererWorkspace'],['₣','Mes revenus','Consulter les paiements enregistrés','delivererPayments']];
 shortcuts.forEach(([g,t,d,id])=>{const b=el('button','dropi-rider-quick');b.type='button';b.append(el('span','glyph',g),el('b','',t),el('small','',d));b.addEventListener('click',()=>{const target=byId(id);if(target)target.scrollIntoView({behavior:'smooth',block:'start'})});quick.append(b)});
 cockpit.insertAdjacentElement('afterend',quick);
 const toggle=el('button','dropi-rider-focus-toggle','◉  Mode concentration — sécuriser l’écran avant de rouler');toggle.type='button';toggle.addEventListener('click',()=>setFocus(true));quick.insertAdjacentElement('afterend',toggle);
 const voice=el('div','dropi-rider-voice-tools');const speak=el('button','primary','🔊 Écouter mon résumé');speak.type='button';const stopVoice=el('button','','■ Arrêter la lecture');stopVoice.type='button';stopVoice.disabled=true;const hint=el('span','dropi-rider-voice-hint','Lecture vocale à utiliser à l’arrêt. Aucun ordre de mission n’est créé par la voix.');voice.append(speak,stopVoice,hint);toggle.insertAdjacentElement('afterend',voice);
 const stopSpeech=()=>{if('speechSynthesis'in window)window.speechSynthesis.cancel();stopVoice.disabled=true;speak.disabled=false};
 speak.addEventListener('click',()=>{if(!('speechSynthesis'in window)||!('SpeechSynthesisUtterance'in window)){hint.textContent='La lecture vocale n’est pas disponible sur cet appareil.';return}stopSpeech();const parts=[byId('delivererStatus')?.textContent,byId('delivererNegotiations')?.innerText,byId('delivererMissions')?.innerText,byId('delivererPaymentsStatus')?.textContent,byId('delivererPayments')?.innerText].map(x=>String(x||'').replace(/\\s+/g,' ').trim()).filter(Boolean);const summary=parts.join('. ').slice(0,4200);if(!summary){hint.textContent='Aucune information de mission à lire pour le moment.';return}const utterance=new SpeechSynthesisUtterance('Résumé DROPI livreur. '+summary);utterance.lang='fr-FR';utterance.rate=.92;utterance.onend=stopSpeech;utterance.onerror=stopSpeech;speak.disabled=true;stopVoice.disabled=false;window.speechSynthesis.speak(utterance)});
 stopVoice.addEventListener('click',stopSpeech);
 const stats=el('section','dropi-rider-live-stats');stats.setAttribute('aria-label','Résumé des éléments chargés');const statDefs=[['delivererMissions','Missions affichées'],['delivererNegotiations','Négociations affichées'],['delivererPayments','Paiements affichés']];const statNodes=[];statDefs.forEach(([id,label])=>{const card=el('div','dropi-rider-live-stat');const value=el('strong','','—');value.setAttribute('aria-live','polite');const caption=el('span','',label);card.append(value,caption);stats.append(card);statNodes.push({id,value})});voice.insertAdjacentElement('afterend',stats);
 const updateStats=()=>statNodes.forEach(({id,value})=>{const target=byId(id);value.textContent=target?String(target.querySelectorAll('.seller-product-row').length):'—'});updateStats();
 ['delivererMissions','delivererNegotiations','delivererPayments'].forEach(id=>{const target=byId(id);if(target)new MutationObserver(updateStats).observe(target,{childList:true,subtree:true})});
 root.addEventListener('click',e=>{if(e.target.closest('#delivererOnline,#delivererOffline,#delivererRefresh'))stopSpeech()});
 const shade=el('div','dropi-rider-focus-shade');shade.innerHTML='<div class="dropi-rider-focus-panel"><div class="focus-icon">🏍️</div><div class="dropi-rider-eyebrow" style="color:#f5b18b">DROPI DELIVERY · MODE CONCENTRATION</div><h2>Les yeux sur la route.</h2><p>Votre écran est volontairement mis de côté. Ne touchez pas au téléphone pendant que vous conduisez. Arrêtez-vous dans un endroit sûr avant de consulter une mission ou une carte.</p><button type="button" id="dropiRiderExitFocus">Je suis stationné · reprendre</button></div>';
 root.append(shade);byId('dropiRiderExitFocus').addEventListener('click',()=>setFocus(false));
 const workspace=byId('delivererWorkspace');if(workspace){const h=workspace.querySelector('.seller-panel');if(h){const safe=el('div','dropi-rider-safety-note');safe.append(el('span','','⚠'),(()=>{const x=el('div');x.append(el('b','','Utilisation à l’arrêt uniquement'),el('span','','Les boutons de mission, les offres et les preuves de livraison doivent être utilisés lorsque la moto est immobilisée dans un lieu sûr.'));return x})());h.prepend(safe)}}
}
function setFocus(v){focus=!!v;const root=byId('view-deliverer-space');if(root)root.classList.toggle('rider-focus',focus);document.body.style.overflow=focus?'hidden':''}
function boot(){addStyle();addCockpit();const root=byId('view-deliverer-space');if(root&&!root.dataset.dropiRiderObserver){root.dataset.dropiRiderObserver='1';new MutationObserver(()=>{if(!byId('dropi-rider-cockpit'))addCockpit()}).observe(root,{childList:true,subtree:true})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
window.addEventListener('pagehide',()=>{if(focus)setFocus(false)});
})();