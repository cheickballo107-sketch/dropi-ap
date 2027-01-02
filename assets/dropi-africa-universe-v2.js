(() => {
'use strict';
if (window.__dropiAfricaUniverseV2) return;
window.__dropiAfricaUniverseV2 = true;
const install = () => {
 const root = document.getElementById('view-africa');
 if (!root || root.dataset.dropiAfricaV2 === 'ready') return;
 root.dataset.dropiAfricaV2 = 'ready';
 const style = document.createElement('style');
 style.id = 'dropi-africa-universe-v2-style';
 style.textContent = [
 '#view-africa.dropi-africa-v2{--ink:#182b25;--forest:#214638;--clay:#a64f35;--gold:#d5a34d;color:var(--ink);padding:clamp(8px,2vw,20px);border-radius:22px;background:#f5f0e6;overflow:hidden}',
 '#view-africa .af2-hero{position:relative;display:grid;grid-template-columns:1.05fr .95fr;min-height:clamp(420px,48vw,580px);overflow:hidden;border-radius:20px;background:#17372c;color:white;isolation:isolate}',
 '#view-africa .af2-copy{position:relative;z-index:2;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:clamp(25px,5vw,62px);background:linear-gradient(90deg,#17372c 0%,rgba(23,55,44,.96) 65%,rgba(23,55,44,.58) 100%)}',
 '#view-africa .af2-kicker{color:#e9c477;font-size:10px;font-weight:850;letter-spacing:2px;text-transform:uppercase}',
 '#view-africa .af2-hero h1{max-width:650px;margin:18px 0 15px;color:white;font-family:Georgia,serif;font-size:clamp(38px,5.4vw,70px);line-height:.99;letter-spacing:-2px}',
 '#view-africa .af2-hero h1 em{color:#e8b968;font-style:normal}',
 '#view-africa .af2-hero p{max-width:510px;color:rgba(255,255,255,.82);font-size:13px;line-height:1.8}',
 '#view-africa .af2-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:23px}',
 '#view-africa .af2-btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 18px;border:1px solid transparent;border-radius:999px;font-size:11px;font-weight:850;cursor:pointer}',
 '#view-africa .af2-primary{background:#e3ad58;color:#1b3026}',
 '#view-africa .af2-secondary{border-color:rgba(255,255,255,.4);background:rgba(255,255,255,.07);color:white}',
 '#view-africa .af2-visual{position:relative;min-height:100%;background:#68452f}',
 '#view-africa .af2-visual img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}',
 '#view-africa .af2-visual:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#17372c 0%,rgba(23,55,44,.08) 45%,transparent 100%)}',
 '#view-africa .af2-caption{position:absolute;z-index:2;right:15px;bottom:15px;padding:8px 10px;border-radius:6px;background:rgba(17,34,26,.75);color:white;font-size:9px;letter-spacing:1px}',
 '#view-africa .af2-introline{display:flex;justify-content:space-between;gap:15px;margin:16px 2px 28px;padding:14px 0;border-bottom:1px solid #ded8ca;color:#62695f;font-size:11px;line-height:1.6}',
 '#view-africa .af2-introline strong{color:#244637}',
 '#view-africa .af2-section{margin:30px 0}',
 '#view-africa .af2-head{display:flex;align-items:end;justify-content:space-between;gap:15px;margin-bottom:15px}',
 '#view-africa .af2-head h2{margin:7px 0 0;color:#1c352a;font-family:Georgia,serif;font-size:clamp(24px,3vw,36px);line-height:1.08}',
 '#view-africa .af2-head p{max-width:450px;color:#70766d;font-size:11px;line-height:1.7}',
 '#view-africa .af2-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}',
 '#view-africa .af2-card{position:relative;display:flex;min-height:240px;flex-direction:column;justify-content:end;overflow:hidden;padding:0;border:0;border-radius:14px;background:#294737;text-align:left;cursor:pointer;isolation:isolate}',
 '#view-africa .af2-card img{position:absolute;z-index:-2;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .4s ease}',
 '#view-africa .af2-card:after{content:"";position:absolute;z-index:-1;inset:0;background:linear-gradient(180deg,transparent 20%,rgba(13,25,19,.86) 100%)}',
 '#view-africa .af2-card:hover img{transform:scale(1.05)}',
 '#view-africa .af2-card small{margin:0 14px 5px;color:#edc879;font-size:9px;font-weight:850;letter-spacing:1.2px;text-transform:uppercase}',
 '#view-africa .af2-card strong{margin:0 14px 14px;color:white;font-family:Georgia,serif;font-size:20px;line-height:1.1}',
 '#view-africa .af2-festival{display:grid;grid-template-columns:1.05fr .95fr;min-height:320px;overflow:hidden;border-radius:18px;background:#1d392e;color:white}',
 '#view-africa .af2-festival-copy{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:clamp(22px,4vw,42px)}',
 '#view-africa .af2-festival h2{margin:10px 0;color:white;font-family:Georgia,serif;font-size:clamp(26px,3.3vw,40px);line-height:1.05}',
 '#view-africa .af2-festival p{color:rgba(255,255,255,.8);font-size:12px;line-height:1.8}',
 '#view-africa .af2-festival-visual{position:relative;min-height:250px;background:#65442d}',
 '#view-africa .af2-festival-visual img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}',
 '#view-africa .af2-festival-visual:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#1d392e 0%,transparent 50%)}',
 '#view-africa .af2-pills{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0 15px}',
 '#view-africa .af2-pills span{padding:7px 9px;border:1px solid rgba(255,255,255,.25);border-radius:30px;color:#f3d99f;font-size:9px}',
 '#view-africa .af2-regions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px}',
 '#view-africa .af2-region{padding:17px;border:1px solid #e1d9ca;border-radius:12px;background:#fffdf8}',
 '#view-africa .af2-region small{color:#a65336;font-size:9px;font-weight:850;letter-spacing:1px}',
 '#view-africa .af2-region h3{margin:8px 0;color:#21392d;font-family:Georgia,serif;font-size:19px}',
 '#view-africa .af2-region p{color:#73766e;font-size:11px;line-height:1.65}',
 '#view-africa .af2-region button{padding:0;border:0;background:none;color:#a34f34;font-size:10px;font-weight:850;cursor:pointer}',
 '#view-africa .af2-maker{display:grid;grid-template-columns:1fr auto;align-items:center;gap:18px;padding:clamp(19px,3vw,30px);border:1px solid #d9c9a8;border-radius:15px;background:linear-gradient(110deg,#f0e4ce,#fffaf0)}',
 '#view-africa .af2-maker h2{margin:7px 0;color:#203a2d;font-family:Georgia,serif;font-size:clamp(22px,2.7vw,30px)}',
 '#view-africa .af2-maker p{max-width:620px;color:#697067;font-size:11px;line-height:1.75}',
 '#view-africa .af2-note{margin-top:18px;padding:13px 15px;border-left:3px solid #bd7545;background:#eee8dc;color:#686d64;font-size:10px;line-height:1.7}',
 '@media(max-width:800px){#view-africa .af2-hero{grid-template-columns:1fr;min-height:0}#view-africa .af2-copy{min-height:390px;background:linear-gradient(90deg,rgba(23,55,44,.96),rgba(23,55,44,.7))}#view-africa .af2-visual{position:absolute;z-index:0;inset:0;opacity:.48}#view-africa .af2-visual:after{background:linear-gradient(90deg,rgba(23,55,44,.9),rgba(23,55,44,.2))}#view-africa .af2-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#view-africa .af2-card{min-height:200px}#view-africa .af2-festival{grid-template-columns:1fr}#view-africa .af2-festival-visual{min-height:220px;order:-1}#view-africa .af2-festival-visual:after{background:linear-gradient(0deg,#1d392e,transparent 55%)}}',
 '@media(max-width:560px){#view-africa.dropi-africa-v2{padding:6px;border-radius:14px}#view-africa .af2-hero{border-radius:15px}#view-africa .af2-copy{min-height:425px;padding:24px 20px}#view-africa .af2-hero h1{font-size:clamp(38px,10.5vw,52px)}#view-africa .af2-introline{flex-direction:column;gap:3px;margin-bottom:23px}#view-africa .af2-head{align-items:flex-start;flex-direction:column;gap:5px}#view-africa .af2-section{margin:24px 0}#view-africa .af2-card{min-height:165px;border-radius:10px}#view-africa .af2-card strong{font-size:16px;margin-inline:10px}#view-africa .af2-card small{margin-inline:10px}#view-africa .af2-regions{grid-template-columns:1fr 1fr}#view-africa .af2-region{padding:12px}#view-africa .af2-region h3{font-size:16px}#view-africa .af2-maker{grid-template-columns:1fr;gap:12px}}',
 '@media(max-width:360px){#view-africa .af2-card{min-height:140px}#view-africa .af2-regions{grid-template-columns:1fr}}',
 '@media(prefers-reduced-motion:reduce){#view-africa .af2-card img{transition:none}}'
 ].join('');
 document.head.appendChild(style);
 root.classList.add('dropi-africa-v2');
 root.innerHTML = [
 '<section class="af2-hero" aria-labelledby="af2Title"><div class="af2-copy"><div class="af2-kicker">DROPI · UNIVERS AFRIQUE</div><h1 id="af2Title">L’Afrique en mouvement.<br><em>La création en héritage.</em></h1><p>Un espace vivant pour découvrir les styles, les savoir-faire, les saveurs et les créations du continent. La Côte d’Ivoire ouvre le voyage, l’Afrique entière y trouve sa place.</p><div class="af2-actions"><button class="af2-btn af2-primary" type="button" data-af2-query="mode africaine vêtements tenues créateurs">Explorer les créations</button><button class="af2-btn af2-secondary" type="button" data-af2-scroll="af2Festival">Voir l’Afrique en fête</button></div></div><div class="af2-visual"><img src="https://pix.avax.news/avaxnews/a3/24/000224a3.jpeg" alt="Défilé du carnaval Popo dans les rues de Bonoua, en Côte d’Ivoire" loading="eager"><a class="af2-caption" href="https://avax.news/pictures/140451" target="_blank" rel="noopener noreferrer">Photo : Popo Carnival · Bonoua ↗</a></div></section>',
 '<div class="af2-introline"><span><strong>Une identité africaine contemporaine</strong> — riche, diverse et tournée vers le monde.</span><span>Créateurs · Artisans · Commerçants · Cultures</span></div>',
 '<section class="af2-section"><div class="af2-head"><div><div class="af2-kicker">LES UNIVERS À DÉCOUVRIR</div><h2>Explorez l’Afrique par ses créations</h2></div><p>Des univers distincts, des produits réels et des vendeurs identifiés. Chaque catégorie mène aux articles disponibles sur DROPI.</p></div><div class="af2-grid">',
 '<button class="af2-card" type="button" data-af2-query="mode africaine vêtements robes ensembles couture"><img src="https://images.ctfassets.net/2stk9dntpgwb/BXC3pnwwqxxz6kHL8XmY8/9d904d3ef8430292bb2ad57925a8663f/Cynthia_Abila_1.jpg?fl=progressive&fm=jpg" alt="Création contemporaine de la styliste Cynthia Abila, présentée par Industrie Africa" loading="lazy"><small>Style & identité</small><strong>Mode africaine</strong></button>',
 '<button class="af2-card" type="button" data-af2-query="pagne wax kita tissu tissé bazin étoffes africaines"><img src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=800&q=85" alt="Textiles et étoffes" loading="lazy"><small>Matières & motifs</small><strong>Tissus & pagnes</strong></button>',
 '<button class="af2-card" type="button" data-af2-query="artisanat africain objets décoration vannerie sculpture"><img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=800&q=85" alt="Objets artisanaux" loading="lazy"><small>Fait main</small><strong>Artisanat</strong></button>',
 '<button class="af2-card" type="button" data-af2-query="bijoux africains perles colliers bracelets accessoires"><img src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=85" alt="Bijoux et parures" loading="lazy"><small>Détails précieux</small><strong>Bijoux & parures</strong></button>',
 '</div></section>',
 '<section class="af2-section af2-festival" id="af2Festival"><div class="af2-festival-copy"><div class="af2-kicker">RUES · FESTIVALS · CÉLÉBRATIONS</div><h2>Quand l’Afrique prend la rue.</h2><p>Les danses, les musiques, les masques et les grandes célébrations ont leur décor : rues animées, places de fête et espaces culturels. Ici, nous racontons cette énergie sans transformer un festival en scène de marché.</p><div class="af2-pills"><span>Danses & musiques</span><span>Masques & traditions</span><span>Festivals & événements</span></div><button class="af2-btn af2-primary" type="button" data-af2-query="masques africains instruments musique accessoires festival danse">Découvrir les articles liés aux fêtes</button></div><div class="af2-festival-visual"><img src="https://www.fratmat.info/media/k2/items/cache/ff5f1e476d0e3676439b97fe98352c9e_XL.jpg" alt="Danse Zaouli de Côte d’Ivoire, avec masque et costume traditionnel" loading="lazy"><a class="af2-caption" href="https://www.fratmat.info/article/86089/Culture/patrimoine-immateriel-de-lunesco-le-zaouli-dans-tous-ses-etats-avec-lascad-a-la-rotonde-des-arts-" target="_blank" rel="noopener noreferrer">Photo : Fraternité Matin · Zaouli ↗</a></div></section>',
 '<section class="af2-section"><div class="af2-head"><div><div class="af2-kicker">UN CONTINENT, DES IDENTITÉS</div><h2>Commencez votre découverte</h2></div><p>Les origines et les traditions seront précisées par les vendeurs et créateurs. Nous ne mélangeons pas les cultures et ne donnons pas une provenance non vérifiée.</p></div><div class="af2-regions">',
 '<article class="af2-region"><small>ÉDITION DE DÉPART</small><h3>Côte d’Ivoire</h3><p>Créations ivoiriennes, mode, artisanat, gastronomie et savoir-faire locaux.</p><button type="button" data-af2-query="créations ivoiriennes artisanat mode pagne">Explorer la sélection →</button></article>',
 '<article class="af2-region"><small>AFRIQUE DE L’OUEST</small><h3>Sénégal & Ghana</h3><p>Créateurs, textiles, accessoires et produits proposés par les vendeurs de ces pays.</p><button type="button" data-af2-query="créations Sénégal Ghana mode artisanat">Explorer les créations →</button></article>',
 '<article class="af2-region"><small>AFRIQUE DU CONTINENT</small><h3>Autres horizons</h3><p>Un espace appelé à accueillir progressivement les vendeurs et créations d’autres régions.</p><button type="button" data-af2-query="créations africaines artisanat mode">Voir les créations →</button></article>',
 '</div></section>',
 '<section class="af2-section"><div class="af2-maker"><div><div class="af2-kicker">AUX CRÉATEURS ET COMMERÇANTS</div><h2>Votre création mérite d’être découverte.</h2><p>Artisans, stylistes, couturiers, créateurs et commerçants : présentez vos produits dans un univers qui valorise leur qualité, leur origine et votre travail.</p></div><button class="af2-btn af2-primary" type="button" id="af2SellerAccess">Rejoindre DROPI comme vendeur →</button></div></section>',
 '<p class="af2-note">Les photos de cette page illustrent une ambiance ou une catégorie. Elles ne représentent pas automatiquement une communauté, une cérémonie ou l’origine d’un produit. Les fiches commerciales devront afficher les vraies photos, le prix, l’unité, la disponibilité et la provenance communiquée par le vendeur.</p>'
 ].join('');
 const search = query => { if (typeof window.categorySearch === 'function') window.categorySearch(query); else if (typeof window.navigate === 'function') window.navigate('marketplace'); };
 root.querySelectorAll('[data-af2-query]').forEach(el => el.addEventListener('click', () => search(el.dataset.af2Query || '')));
 root.querySelectorAll('[data-af2-scroll]').forEach(el => el.addEventListener('click', () => document.getElementById(el.dataset.af2Scroll)?.scrollIntoView({behavior:'smooth',block:'start'})));
 const seller = document.getElementById('af2SellerAccess');
 if (seller) seller.addEventListener('click', () => { if (typeof window.openLogin === 'function') window.openLogin(); else if (typeof window.navigate === 'function') window.navigate('seller-space'); });
 root.querySelectorAll('.af2-visual img,.af2-card img,.af2-festival-visual img').forEach(img => img.addEventListener('error', () => { img.style.display='none'; img.parentElement.style.background='linear-gradient(135deg,#214638,#9c5839)'; }, {once:true}));
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, {once:true}); else install();
})();