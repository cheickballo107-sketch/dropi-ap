/* DROPI — Afrique & traditions : catalogue culturel et visuels cohérents */
(() => {
  if (window.__dropiAfricaTraditions2027) return;
  window.__dropiAfricaTraditions2027 = true;

  const IMG = {
    mode: 'https://afroculture.net/wp-content/uploads/2016/12/tenue-baoul%C3%A9-cote-d-ivoire.jpg',
    tissus: 'https://www.seamstars.com/assets/blog/african_fabrics_guide.webp',
    bijoux: 'https://images.squarespace-cdn.com/content/v1/5f17619b983c685c7b863b59/1603319009647-UPDHE3GLCRKSA0DO8HSF/resized%2Bbraceletsstill.jpg',
    chaussures: 'https://nyotakazuri.com/cdn/shop/files/WhatsApp_Image_2025-09-19_at_17.16.45_34c74d39.jpg?v=1758614678',
    artisanat: 'https://zsxkvszxbhpwnvzxdydv.supabase.co/storage/v1/object/public/generated-images/kie/0c2ff1dd-c4c2-4f82-8ca8-c3d53f56fd61/slot-1-1763583237759.png',
    festival: 'https://bnnvara-3opreis.cdn.prepr.io/4dzon8t6efm1/w_1920%2Cq_100/torsten-pursche-1726576312.jpg',
    kente: 'https://www.mgkente.com/cdn/shop/collections/323.jpg?v=1690130967',
    terroir: 'https://savannahsoulfruits.com/cdn/shop/files/small.jpg?v=1768728358&width=3840',
    beaute: 'https://cdn.24.co.za/files/Cms/General/d/562/c0c218cffe2746e5ba3d38dc3b0ef462.jpg',
    maison: 'https://www.dilwana.com/cdn/shop/files/Handcrafted_Nile_Amphora_by_Dilwana_5.jpg?v=1755091474&width=720',
    musique: 'https://res.cloudinary.com/jerrick/image/upload/c_scale%2Cf_jpg%2Cq_auto/6803d18aa86ed7001d763cc7.png',
    balafon: 'https://www.afromode.jp/save_image/n241-23_1-1.jpg',
    bolon: 'https://baragnouma.com/23518-large_default/bolon-3-strings.jpg',
    livres: 'https://www.incultureparent.com/wp-content/uploads/2012/11/Children%E2%80%99s-Books-that-Travel-to-Africa.png',
    cuisine: 'https://www.africanewstracker.com/sites/default/files/2025-05/African%20utensils.jpg',
    soin: 'https://d2j6dbq0eux0bg.cloudfront.net/images/89847032/4151413376.jpg',
    jeux: 'https://www.unicef.org/sites/default/files/styles/media_large_image/public/Mali-4-FR.jpg.webp?itok=vC76swBk',
    cadeaux: 'https://www.reflektiondesign.com/cdn/shop/files/small-african-decor-gift-baskets_d0c233c5-a269-4e5d-b585-4630a06dd3ea_1024x1024.jpg?v=1734737162',
    vannerie: 'https://rufinadesigns.com/cdn/shop/articles/how-long-do-bolga-baskets-last-1_1200x800.jpg?v=1723474982'
  };

  const css = [
    '#view-africa .af27-collection{position:relative;overflow:hidden;isolation:isolate;background:#203d30!important;color:#fff;min-height:205px;padding:0;border:0}',
    '#view-africa .af27-collection:before{content:"";position:absolute;inset:0;background-image:var(--af-photo);background-size:cover;background-position:center;z-index:-2;transition:transform .45s ease}',
    '#view-africa .af27-collection:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(12,25,18,.94),rgba(12,25,18,.12));z-index:-1}',
    '#view-africa .af27-collection:hover:before{transform:scale(1.05)}',
    '#view-africa .af27-collection-kicker,#view-africa .af27-collection strong,#view-africa .af27-collection span:last-child{position:relative;color:#fff}',
    '#view-africa .af27-collection-kicker{color:#f0c979}',
    '#view-africa .af27-collection span:last-child{color:#f3eee5}',
    '#view-africa .af27-value{position:relative;overflow:hidden;min-height:185px;padding-top:120px;background:#fff}',
    '#view-africa .af27-value:before{content:"";position:absolute;left:0;right:0;top:0;height:105px;background-image:var(--af-photo);background-size:cover;background-position:center}',
    '#view-africa .af27-country{position:relative;overflow:hidden;min-height:112px;padding-top:58px;background:#fff}',
    '#view-africa .af27-country:before{content:"";position:absolute;inset:0 0 auto;height:48px;background-image:var(--af-photo);background-size:cover;background-position:center}',
    '@media(max-width:760px){#view-africa .af27-collection{min-height:165px}#view-africa .af27-value{min-height:160px;padding-top:105px}#view-africa .af27-value:before{height:90px}}',

    '#view-africa{--af-ink:#17251f;--af-forest:#203d30;--af-clay:#a84e32;--af-gold:#d7a653;--af-paper:#f7f3eb;--af-muted:#746f64;padding:8px 0 34px}',
    '#view-africa .af27-wrap{display:grid;gap:30px}',
    '#view-africa .af27-hero{position:relative;min-height:clamp(340px,48vw,520px);display:flex;align-items:center;overflow:hidden;border-radius:25px;color:#fff;background:#19382d;isolation:isolate}',
    '#view-africa .af27-hero-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 38%;z-index:-2}',
    '#view-africa .af27-hero:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,28,20,.88),rgba(10,28,20,.48) 58%,rgba(10,28,20,.12)),linear-gradient(0deg,rgba(10,28,20,.25),transparent 65%);z-index:-1}',
    '#view-africa .af27-hero-copy{max-width:700px;padding:clamp(24px,5vw,58px)}',
    '#view-africa .af27-eyebrow{font-size:10px;font-weight:900;letter-spacing:2.2px;text-transform:uppercase;color:#f0c979}',
    '#view-africa .af27-hero h1{max-width:650px;margin:12px 0;font:700 clamp(39px,7vw,66px)/1.01 Georgia,serif;letter-spacing:-1.8px;color:#fff}',
    '#view-africa .af27-hero p{max-width:590px;margin:0;color:#f1eee6;font-size:clamp(14px,2.4vw,20px);line-height:1.8}',
    '#view-africa .af27-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}',
    '#view-africa .af27-btn{display:inline-flex;align-items:center;justify-content:center;min-height:43px;padding:0 16px;border:1px solid #ffffff80;border-radius:9px;background:#fff;color:#20372b;font-size:11px;font-weight:900;cursor:pointer}',
    '#view-africa .af27-btn.alt{background:#ffffff12;color:#fff}',
    '#view-africa .af27-section{display:grid;gap:15px}',
    '#view-africa .af27-heading{display:flex;align-items:end;justify-content:space-between;gap:15px}',
    '#view-africa .af27-heading h2{margin:5px 0 0;color:var(--af-ink);font:700 clamp(25px,3.4vw,36px)/1.08 Georgia,serif;letter-spacing:-.7px}',
    '#view-africa .af27-heading p{max-width:450px;margin:0;color:var(--af-muted);font-size:11px;line-height:1.65}',
    '#view-africa .af27-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}',
    '#view-africa .af27-card{position:relative;min-height:300px;overflow:hidden;border:0;border-radius:20px;background:#203d30;color:#fff;isolation:isolate;cursor:pointer;text-align:left;padding:0}',
    '#view-africa .af27-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform .5s ease;background:linear-gradient(135deg,#203d30,#b16a3b 55%,#d7a653)}',
    '#view-africa .af27-card:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,rgba(13,24,19,.9),rgba(13,24,19,.02) 78%)}',
    '#view-africa .af27-card:hover img{transform:scale(1.045)}',
    '#view-africa .af27-card-copy{position:absolute;left:0;right:0;bottom:0;padding:18px}',
    '#view-africa .af27-card-copy small{display:block;margin-bottom:6px;color:#f0c979;font-size:9px;font-weight:900;letter-spacing:1.5px;text-transform:uppercase}',
    '#view-africa .af27-card-copy strong{display:block;font:700 22px/1.1 Georgia,serif}',
    '#view-africa .af27-card-copy span{display:block;margin-top:7px;color:#f1eee7;font-size:10px;line-height:1.55}',
    '#view-africa .af27-culture{display:grid;grid-template-columns:1.12fr .88fr;min-height:350px;overflow:hidden;border-radius:20px;background:#203d30;color:#fff}',
    '#view-africa .af27-culture-photo{position:relative;min-height:350px;overflow:hidden;background:linear-gradient(135deg,#203d30,#b16a3b 55%,#d7a653)}',
    '#view-africa .af27-culture-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 38%}',
    '#view-africa .af27-culture-copy{display:flex;flex-direction:column;justify-content:center;padding:clamp(22px,4vw,42px)}',
    '#view-africa .af27-culture-copy h2{margin:9px 0 12px;color:#fff;font:700 clamp(27px,3.5vw,42px)/1.04 Georgia,serif}',
    '#view-africa .af27-culture-copy p{margin:0;color:#e5e8df;font-size:12px;line-height:1.8}',
    '#view-africa .af27-culture-copy .af27-btn{align-self:flex-start;margin-top:18px;background:#e1ad58;border-color:#e1ad58}',
    '#view-africa .af27-country-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}',
    '#view-africa .af27-collection-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}',
    '#view-africa .af27-collection{display:flex;min-height:180px;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:9px;padding:17px;border:1px solid #e3dacb;border-radius:14px;background:linear-gradient(145deg,#fffdf8,#eee5d6);color:var(--af-ink);text-align:left;cursor:pointer}',
    '#view-africa .af27-collection:nth-child(2){background:linear-gradient(145deg,#f8f0dc,#e7d1a7)}',
    '#view-africa .af27-collection:nth-child(3){background:linear-gradient(145deg,#f6e9df,#e6c5ad)}',
    '#view-africa .af27-collection:nth-child(4){background:linear-gradient(145deg,#e8eee5,#cbd9c8)}',
    '#view-africa .af27-collection:nth-child(5){background:linear-gradient(145deg,#eee8f1,#d9cbe2)}',
    '#view-africa .af27-collection-kicker{font-size:8px;font-weight:900;letter-spacing:1.2px;color:#96502f}',
    '#view-africa .af27-collection strong{font:700 18px/1.12 Georgia,serif}',
    '#view-africa .af27-collection span:last-child{font-size:10px;line-height:1.55;color:#655f54}',
    '#view-africa .af27-collection:hover{border-color:#b87842;transform:translateY(-2px)}',
    '#view-africa .af27-country{padding:15px 12px;border:1px solid #e4ddd1;border-radius:11px;background:#fff;color:var(--af-ink);text-align:left;cursor:pointer}',
    '#view-africa .af27-country:before{content:"";display:block;height:5px;margin:-15px -12px 12px;background:linear-gradient(90deg,#e5a64d 0 33%,#fff 33% 66%,#27845c 66%);opacity:.9}',
    '#view-africa .af27-instrument-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}',
    '#view-africa .af27-instrument{display:grid;grid-template-columns:150px minmax(0,1fr);align-items:center;gap:15px;min-width:0;overflow:hidden;padding:10px;border:1px solid #e4ddd1;border-radius:15px;background:#fff;text-align:left;cursor:pointer;transition:transform .2s,box-shadow .2s}',
    '#view-africa .af27-instrument:hover{transform:translateY(-3px);box-shadow:0 12px 25px rgba(30,45,35,.1)}',
    '#view-africa .af27-instrument img{display:block;width:100%;height:130px;object-fit:contain;background:#f4f0e8;border-radius:10px}',
    '#view-africa .af27-instrument span{display:grid;gap:7px}',
    '#view-africa .af27-instrument b{font:700 20px Georgia,serif;color:var(--af-ink)}',
    '#view-africa .af27-instrument small{font-size:11px;line-height:1.6;color:var(--af-muted)}',
    '#view-africa .af27-instrument-note{margin:0;color:var(--af-muted);font-size:10px;line-height:1.7}',
    '#view-africa .af27-country b{display:block;font:700 15px Georgia,serif}',
    '#view-africa .af27-country span{display:block;margin-top:5px;color:var(--af-muted);font-size:9px;line-height:1.45}',
    '#view-africa .af27-country:hover{border-color:#c58a45;background:#fffaf1}',
    '#view-africa .af27-note{padding:15px 17px;border-left:3px solid var(--af-gold);background:#eee7da;color:#655c4e;font-size:10px;line-height:1.7}',
    '#view-africa .af27-values{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}',
    '#view-africa .af27-style{padding:clamp(20px,4vw,38px);border-radius:20px;background:#f0eadf;border:1px solid #e2d8c8}',
    '#view-africa .af27-style-intro{display:flex;align-items:center;justify-content:space-between;gap:20px}',
    '#view-africa .af27-style-intro h2{margin:6px 0;color:var(--af-ink);font:700 clamp(27px,3.5vw,39px)/1.08 Georgia,serif}',
    '#view-africa .af27-style-intro p{max-width:620px;margin:0;color:var(--af-muted);font-size:11px;line-height:1.75}',
    '#view-africa .af27-style-mark{display:grid;place-items:center;flex:none;width:58px;height:58px;border-radius:18px;background:#203d30;color:#e1ad58;font-size:30px}',
    '#view-africa .af27-style-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:22px}',
    '#view-africa .af27-style-grid label{display:grid;gap:7px;color:#35463b;font-size:10px;font-weight:900}',
    '#view-africa .af27-style-grid select{width:100%;min-height:43px;padding:0 10px;border:1px solid #d8cebd;border-radius:9px;background:#fff;color:#26372e;font:500 11px Arial,sans-serif}',
    '#view-africa .af27-style-actions{display:flex;align-items:center;gap:13px;flex-wrap:wrap;margin-top:18px}',
    '#view-africa .af27-style-actions .af27-btn{background:#203d30;color:#fff;border-color:#203d30}',
    '#view-africa .af27-style-actions span{color:#746f64;font-size:10px}',
    '#view-africa .af27-style-result{margin-top:16px;padding:18px;border-radius:12px;background:#fff;border:1px solid #ded5c7;color:#27392e;font-size:12px;line-height:1.8}',
    '#view-africa .af27-style-result strong{font-family:Georgia,serif;font-size:18px}',
    '#view-africa .af27-style-result .af27-btn{margin-top:12px;background:#a84e32;color:#fff;border-color:#a84e32}',
    '#view-africa .af27-value{padding:19px;border:1px solid #e6dfd3;border-radius:13px;background:#fff}',
    '#view-africa .af27-value-icon{display:grid;place-items:center;width:34px;height:34px;margin-bottom:11px;border-radius:10px;background:#eee6d8;color:#8c4c2e;font-size:17px}',
    '#view-africa .af27-value strong{display:block;color:var(--af-ink);font:700 17px Georgia,serif}',
    '#view-africa .af27-value p{margin:7px 0 0;color:var(--af-muted);font-size:10px;line-height:1.65}',
    '#view-africa .af27-value-icon{font-weight:900}',
    '#view-africa .af27-seller{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:clamp(22px,4vw,36px);border-radius:18px;background:linear-gradient(115deg,#182e24,#31513b);color:#fff}',
    '#view-africa .af27-seller h2{margin:7px 0;color:#fff;font:700 clamp(24px,3vw,34px) Georgia,serif}',
    '#view-africa .af27-seller p{max-width:580px;margin:0;color:#e2e8df;font-size:11px;line-height:1.7}',
    '#view-africa .af27-seller .af27-btn{flex:none;background:#e1ad58;border-color:#e1ad58}',
    '#view-africa .af27-card:focus-visible,#view-africa .af27-country:focus-visible,#view-africa .af27-btn:focus-visible{outline:3px solid #e1ad58;outline-offset:3px}',
    '@media(max-width:760px){#view-africa .af27-instrument-grid{grid-template-columns:1fr}#view-africa .af27-instrument{grid-template-columns:112px minmax(0,1fr);gap:11px}#view-africa .af27-instrument img{height:105px}#view-africa .af27-hero{min-height:0;border-radius:18px;background:#19382d}#view-africa .af27-hero:before{background:linear-gradient(145deg,#1d3d31,#10291f)}#view-africa .af27-hero-copy{padding:clamp(25px,6vw,42px)}#view-africa .af27-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#view-africa .af27-card{min-height:205px}#view-africa .af27-card-copy{padding:12px}#view-africa .af27-card-copy strong{font-size:18px}#view-africa .af27-culture{grid-template-columns:1fr}#view-africa .af27-culture-photo{min-height:230px}#view-africa .af27-country-row{grid-template-columns:repeat(2,minmax(0,1fr))}#view-africa .af27-collection-grid{grid-template-columns:1fr 1fr}#view-africa .af27-collection{min-height:155px;padding:13px}#view-africa .af27-heading{align-items:start;flex-direction:column}#view-africa .af27-seller{align-items:flex-start;flex-direction:column}#view-africa .af27-values{grid-template-columns:1fr}#view-africa .af27-value{padding:15px}#view-africa .af27-style-grid{grid-template-columns:1fr 1fr}#view-africa .af27-style-mark{width:44px;height:44px}}',
    '@media(max-width:390px){#view-africa .af27-grid{grid-template-columns:1fr 1fr}#view-africa .af27-card{min-height:180px}}',
    '@media(prefers-reduced-motion:reduce){#view-africa .af27-card img{transition:none}}'
  ].join('\n');
  const style=document.createElement('style');style.id='dropi-africa-traditions-2027';style.textContent=css;document.head.appendChild(style);

  const categories=[
    {name:'Mode traditionnelle',tag:'Tenues & parures',desc:'Boubous, pagnes baoulé, kita, kenté, bogolan, adiré, toghu et tenues de cérémonie.',query:'vêtements traditionnels africains boubou pagne baoulé kita kente bogolan toghu tenues artisanales',img:IMG.mode,alt:'Tenues traditionnelles africaines en pagne et tissus tissés'},
    {name:'Pagnes & textiles',tag:'Tissages & étoffes',desc:'Wax, kita, kenté, bogolan, adiré, Faso dan fani, raphia et tissus tissés à la main.',query:'tissus africains wax kita kente bogolan adire faso dan fani textile tissé',img:IMG.tissus,alt:'Étoffes et textiles traditionnels africains'},
    {name:'Bracelets & bijoux',tag:'Perles & métaux',desc:'Bracelets, chaînes, colliers, perles, bijoux en bronze, laiton et parures de cérémonie.',query:'bijoux traditionnels africains bracelets perles colliers bronze laiton parures artisanales',img:IMG.bijoux,alt:'Bijoux artisanaux africains en perles et métaux'},
    {name:'Chaussures africaines',tag:'Cuir & tressage',desc:'Sandales en cuir, babouches artisanales, chaussures perlées et créations de cordonniers africains.',query:'sandales africaines artisanales cuir chaussures perlées chaussures traditionnelles africaines',img:IMG.chaussures,alt:'Sandales africaines artisanales en cuir et perles'},
    {name:'Masques & artisanat',tag:'Sculpture & savoir-faire',desc:'Masques, statuettes, sculptures, bronzes, poteries, calebasses et objets façonnés à la main.',query:'masques africains sculptures bois bronze artisanat poterie calebasse objets traditionnels',img:IMG.artisanat,alt:'Masques et sculptures traditionnels africains'},
    {name:'Festivals & cérémonies',tag:'Fêtes & traditions',desc:'Festivals de masques, danses de villages, fêtes des récoltes, cérémonies, costumes et accessoires rituels.',query:'festival culturel traditionnel africain danse masques cérémonie fête village Afrique de l Ouest',img:IMG.festival,alt:'Célébration culturelle africaine avec danseurs et costumes traditionnels'},
    {name:'Saveurs & terroirs',tag:'Épicerie africaine',desc:'Bissap, gingembre, fonio, attiéké, gari, manioc, cacao, noix de cajou, épices, miel et produits locaux.',query:'produits terroir africain bissap hibiscus gingembre fonio attieke gari cacao noix cajou épices',img:IMG.terroir,alt:'Produits alimentaires et épices du terroir africain'},
    {name:'Beauté & soins naturels',tag:'Rituels de beauté',desc:'Beurre de karité, savon noir, huiles de baobab, moringa, poudres végétales et soins capillaires.',query:'cosmétiques africains beurre karité savon noir huile baobab moringa soins naturels',img:IMG.beaute,alt:'Soins et cosmétiques naturels africains'},
    {name:'Maison & décoration',tag:'Art de vivre',desc:'Poteries, calebasses, tabourets, luminaires, tissus d’ameublement, sculptures et décoration murale.',query:'artisanat décoration intérieure africaine poterie calebasse tabouret sculpture lampe',img:IMG.maison,alt:'Objets artisanaux africains pour la maison'},
    {name:'Instruments traditionnels',tag:'Sons du continent',desc:'Balafons, djembés, djun-djun, koras, ngonis et bongonis, tambours parlants, tama, shekerés, flûtes et arcs musicaux.',query:'instruments musique traditionnels africains balafon kora ngoni bongoni djembé tama shekere flûte',img:IMG.musique,alt:'Instruments de musique traditionnels africains balafon kora djembé et tambours'},
    {name:'Cuisine & ustensiles',tag:'Cuisine traditionnelle',desc:'Mortiers, pilons, canaris, marmites, couscoussiers, bols en terre, calebasses et ustensiles en bois.',query:'ustensiles cuisine traditionnelle africaine mortier pilon canari marmite calebasse bois',img:IMG.cuisine,alt:'Ustensiles et accessoires de cuisine traditionnelle africaine'},
    {name:'Vannerie & fibres',tag:'Tressage & rangement',desc:'Paniers Bolga, corbeilles, nattes, éventails, sacs tressés, chapeaux et objets en raphia.',query:'vannerie africaine panier bolga raphia nattes éventails sacs tressés artisanat',img:IMG.vannerie,alt:'Paniers et objets tressés en fibres naturelles africaines'},
    {name:'Jeux & enfance',tag:'Jeux & transmission',desc:'Awalé, jeux en bois, poupées en tissu, jouets artisanaux, instruments pour enfants et jeux éducatifs.',query:'jeux traditionnels africains awalé jouets bois poupées tissu artisanat enfants',img:IMG.jeux,alt:'Jeux traditionnels africains et jouets artisanaux'},
    {name:'Livres & langues africaines',tag:'Savoir & patrimoine',desc:'Livres jeunesse, contes, dictionnaires, bandes dessinées, apprentissage des langues et récits du continent.',query:'livres contes africains littérature jeunesse langues africaines livres artisanat édition',img:IMG.livres,alt:'Livres jeunesse et contes illustrés autour de l’Afrique'},
    {name:'Cuir & maroquinerie',tag:'Matières & métiers',desc:'Sacs, pochettes, ceintures, portefeuilles, sandales, étuis et accessoires en cuir fabriqués en Afrique.',query:'maroquinerie africaine artisanale sacs cuir ceintures pochettes sandales',img:IMG.chaussures,alt:'Articles de maroquinerie artisanale africaine'},
    {name:'Art & décoration murale',tag:'Créations contemporaines',desc:'Peintures, photographies, affiches, tableaux, tentures, paniers muraux et œuvres d’artistes africains.',query:'art contemporain africain peinture tableau photographie tenture décoration artisanale',img:IMG.artisanat,alt:'Art et créations décoratives d’artistes africains'},
    {name:'Agriculture & jardin',tag:'Productions locales',desc:'Graines, semences, plants, outils agricoles, paniers de récolte et produits de coopératives locales.',query:'agriculture africaine produits locaux graines semences outils paniers récolte',img:IMG.terroir,alt:'Produits agricoles et récoltes locales africaines'},
    {name:'Cadeaux & pièces uniques',tag:'Créations personnalisées',desc:'Coffrets du terroir, souvenirs, objets gravés, cadeaux de cérémonie et créations sur commande.',query:'coffrets cadeaux africains artisanat produits terroir objets personnalisés',img:IMG.cadeaux,alt:'Coffret de créations artisanales africaines'}
  ];

  const countries=[
    ['🇨🇮','Côte d’Ivoire','Pagne kita, pagne baoulé, bijoux akan, sandales, masques baoulé','produits artisanaux traditions Côte d’Ivoire pagne kita baoulé bijoux akan sandales masques'],
    ['🇬🇭','Ghana','Kenté, perles krobo, sandales ashanti, accessoires adinkra','produits traditionnels Ghana kente perles krobo sandales ashanti adinkra'],
    ['🇲🇱','Mali','Bogolan, indigo, maroquinerie, bijoux et artisanat','produits traditionnels Mali bogolan indigo maroquinerie bijoux artisanat'],
    ['🇸🇳','Sénégal','Tissus tissés, bijoux, accessoires cérémoniels et artisanat','produits traditionnels Sénégal tissus tissés bijoux artisanat'],
    ['🇧🇯','Bénin','Tenues, textiles, artisanat, objets et accessoires de fêtes','produits traditionnels Bénin textiles artisanat accessoires festivals'],
    ['🇧🇫','Burkina Faso','Faso dan fani, bronze, cuir, vannerie et masques','produits traditionnels Burkina Faso faso dan fani bronze cuir masques'],
    ['🇳🇬','Nigeria','Aso-oke, adiré, gele, perles et chaussures traditionnelles','produits traditionnels Nigeria aso oke adire gele perles chaussures'],
    ['🇰🇪','Kenya','Perles masaï, sandales perlées, textiles et artisanat','produits traditionnels Kenya bijoux masaï sandales perlées artisanat']
,
    ['🇹🇬','Togo','Kente togolais, batiks, perles, paniers et artisanat','produits traditionnels Togo kente batik perles paniers artisanat'],
    ['🇨🇲','Cameroun','Toghu, perles, sculptures, bronze et artisanat textile','produits traditionnels Cameroun toghu perles sculptures bronze textile'],
    ['🇨🇩','RDC','Raphia, art Kuba, sculptures, vannerie et créations contemporaines','produits traditionnels RDC raphia Kuba sculptures vannerie artisanat'],
    ['🇲🇦','Maroc','Tapis, cuir, poterie, zellige, vannerie et objets de maison','artisanat marocain tapis cuir poterie zellige vannerie objets maison']  ];

  // Secours photographique par catégorie : aucune carte ne retombe sur un visuel illustré.
  window.__dropiAfricaFallbackImage = window.__dropiAfricaFallbackImage || function(label){
    const key=String(label||'').toLowerCase();
    const photos=[
      ['mode',IMG.mode],
      ['pagnes','https://www.seamstars.com/assets/blog/african_fabrics_guide.webp'],
      ['bracelets','https://images.squarespace-cdn.com/content/v1/5f17619b983c685c7b863b59/1603319009647-UPDHE3GLCRKSA0DO8HSF/resized%2Bbraceletsstill.jpg'],
      ['chaussures','https://nyotakazuri.com/cdn/shop/files/WhatsApp_Image_2025-09-19_at_17.16.45_34c74d39.jpg?v=1758614678'],
      ['masques','https://zsxkvszxbhpwnvzxdydv.supabase.co/storage/v1/object/public/generated-images/kie/0c2ff1dd-c4c2-4f82-8ca8-c3d53f56fd61/slot-1-1763583237759.png'],
      ['festivals',IMG.festival],
      ['saveurs','https://savannahsoulfruits.com/cdn/shop/files/small.jpg?v=1768728358&width=3840'],
      ['beaute','https://cdn.24.co.za/files/Cms/General/d/562/c0c218cffe2746e5ba3d38dc3b0ef462.jpg'],
      ['maison','https://www.dilwana.com/cdn/shop/files/Handcrafted_Nile_Amphora_by_Dilwana_5.jpg?v=1755091474&width=720'],
      ['instruments',IMG.musique],
      ['balafon',IMG.balafon],
      ['bolon',IMG.bolon],
      ['livres',IMG.livres],
      ['cuisine','https://www.africanewstracker.com/sites/default/files/2025-05/African%20utensils.jpg'],
      ['vannerie','https://rufinadesigns.com/cdn/shop/articles/how-long-do-bolga-baskets-last-1_1200x800.jpg?v=1723474982'],
      ['jeux','https://www.unicef.org/sites/default/files/styles/media_large_image/public/Mali-4-FR.jpg.webp?itok=vC76swBk'],
      ['cadeaux','https://www.reflektiondesign.com/cdn/shop/files/small-african-decor-gift-baskets_d0c233c5-a269-4e5d-b585-4630a06dd3ea_1024x1024.jpg?v=1734737162']
    ];
    const found=photos.find(([name])=>key.includes(name));
    return found?found[1]:'https://static.livebooks.com/dbade8fa1a584f62a804aa32ef9b3d86/i/a396ea355ac149e7973353af44323e12/1/GCuCv726vxAVM9sgguVj4g/Montrose-17.jpg';
  };

  function search(query){
    if(typeof categorySearch==='function') categorySearch(query);
    else if(typeof navigate==='function') navigate('marketplace');
  }

  function render(){
    const root=document.getElementById('view-africa');
    if(!root||root.dataset.afTraditionsRendered==='1') return;
    root.dataset.afTraditionsRendered='1';
    const cards=categories.map(c=>'<button class="af27-card" type="button" data-af-query="'+c.query.replace(/"/g,'&quot;')+'"><img loading="lazy" decoding="async" src="'+c.img+'" alt="'+c.alt.replace(/"/g,'&quot;')+'" onerror="this.onerror=null;this.src=window.__dropiAfricaFallbackImage(\''+c.name.replace(/'/g,'')+'\')"><span class="af27-card-copy"><small>'+c.tag+'</small><strong>'+c.name+'</strong><span>'+c.desc+'</span></span></button>').join('');
    const places=countries.map(c=>'<button class="af27-country" type="button" data-af-query="'+c[3]+'"><b>'+c[0]+' '+c[1]+'</b><span>'+c[2]+'</span></button>').join('');
    root.innerHTML='<div class="af27-wrap">'+
      '<section class="af27-hero" aria-label="Afrique & traditions"><img class="af27-hero-image" src="'+IMG.mode+'" alt="Mode traditionnelle africaine et création artisanale" loading="eager" fetchpriority="high" decoding="async" onerror="this.onerror=null;this.src=window.__dropiAfricaFallbackImage(\'mode\')"><div class="af27-hero-copy"><div class="af27-eyebrow">DROPI · AFRIQUE & TRADITIONS</div><h1>Nos traditions.<br>Nos créations.<br>Notre Afrique.</h1><p>Découvrez et achetez les créations du continent : bijoux traditionnels, pagnes, chaussures artisanales, tenues, masques et accessoires de festivals. Chaque produit doit raconter son pays et son savoir-faire.</p><div class="af27-actions"><button class="af27-btn" type="button" data-af-query="produits traditionnels africains artisanat mode pagnes bijoux chaussures">Explorer les produits africains</button><button class="af27-btn alt" type="button" data-af-scroll="af27-countries">Explorer par pays</button></div></div></section>'+
      '<section class="af27-section"><div class="af27-heading"><div><div class="af27-eyebrow" style="color:#a85b35">DES PRODUITS QUI NOUS RESSEMBLENT</div><h2>Explorez les catégories</h2></div><p>Des images cohérentes avec les produits présentés. Pas de visuels de mode occidentale pour illustrer une tenue traditionnelle africaine.</p></div><div class="af27-grid">'+cards+'</div></section>'+
      '<section class="af27-section af27-instruments" aria-label="Instruments traditionnels africains"><div class="af27-heading"><div><div class="af27-eyebrow" style="color:#a85b35">MUSIQUES & SAVOIR-FAIRE</div><h2>Les instruments à découvrir</h2></div><p>Des instruments présentés séparément pour reconnaître leurs formes et leurs usages, sans confondre les familles.</p></div><div class="af27-instrument-grid"><button class="af27-instrument" type="button" data-af-query="balafon traditionnel africain instrument artisanal"><img loading="lazy" decoding="async" src="'+IMG.balafon+'" alt="Balafon traditionnel en bois avec résonateurs en calebasse"><span><b>Le balafon</b><small>Lames de bois et résonateurs en calebasse.</small></span></button><button class="af27-instrument" type="button" data-af-query="bolon instrument traditionnel mandingue africain"><img loading="lazy" decoding="async" src="'+IMG.bolon+'" alt="Bolon traditionnel à caisse de résonance en calebasse et cordes"><span><b>Le bolon</b><small>Instrument à cordes et caisse en calebasse.</small></span></button></div><p class="af27-instrument-note">La recherche inclut aussi les koras, ngonis, bongonis, M’bolon, djembés, djun-djun, tambours parlants, tama, shekerés et flûtes. Les fiches détaillées devront confirmer l’appellation exacte de chaque instrument.</p></section>'+
      '<section class="af27-style" id="af27-style"><div class="af27-style-intro"><div><div class="af27-eyebrow" style="color:#a85b35">VOTRE CONSEILLER DE STYLE</div><h2>Composez une tenue qui vous ressemble.</h2><p>Associez librement les tissus et inspirations de différentes régions. Vous pouvez demander un ensemble complet ou choisir chaque pièce vous-même.</p></div><div class="af27-style-mark" aria-hidden="true">✳</div></div><div class="af27-style-grid"><label>Inspiration culturelle<select id="af27-style-origin"><option value="libre">Mélange libre de traditions</option><option value="senufo">Inspiration Sénoufo</option><option value="baoule">Inspiration Baoulé</option><option value="dan">Inspiration Dan / Yacouba</option><option value="gouro">Inspiration Gouro</option><option value="bete">Inspiration Bété</option><option value="lobi">Inspiration Lobi</option><option value="akan">Inspiration Akan / Ashanti</option><option value="mandingue">Inspiration mandingue</option><option value="yoruba">Inspiration Yoruba</option><option value="wolof">Inspiration sénégalaise / Wolof</option><option value="moderne">Afro-contemporain</option></select></label><label>Haut<select id="af27-style-top"><option value="haut en pagne baoulé">Haut en pagne baoulé</option><option value="haut en kita ivoirien">Haut en kita ivoirien</option><option value="haut en kenté ghanéen">Haut en kenté ghanéen</option><option value="haut en bogolan malien">Haut en bogolan malien</option><option value="haut en wax africain">Haut en wax africain</option><option value="boubou ou tunique traditionnelle">Boubou ou tunique traditionnelle</option><option value="propose-moi le haut">Surprends-moi</option></select></label><label>Bas<select id="af27-style-bottom"><option value="bas en pagne sénoufo">Bas en pagne sénoufo</option><option value="bas en pagne baoulé">Bas en pagne baoulé</option><option value="bas en kita">Bas en kita</option><option value="bas en kenté">Bas en kenté</option><option value="bas en bogolan">Bas en bogolan</option><option value="pantalon traditionnel">Pantalon traditionnel</option><option value="jupe longue en tissu africain">Jupe longue en tissu africain</option><option value="propose-moi le bas">Surprends-moi</option></select></label><label>Occasion<select id="af27-style-occasion"><option value="cérémonie et mariage">Mariage / cérémonie</option><option value="fête et festival">Fête / festival</option><option value="sortie élégante">Sortie élégante</option><option value="tenue quotidienne confortable">Quotidien</option><option value="tenue traditionnelle de prestige">Grande occasion</option></select></label><label>Accessoires<select id="af27-style-accessory"><option value="bracelets et chaîne traditionnels">Bracelets & chaîne</option><option value="collier et perles traditionnelles">Collier & perles</option><option value="coiffe et accessoires de tête">Coiffe / foulard</option><option value="sandales artisanales en cuir">Sandales artisanales</option><option value="parure complète traditionnelle">Parure complète</option><option value="accessoires discrets">Accessoires discrets</option></select></label><label>Budget indicatif<select id="af27-style-budget"><option value="budget accessible">Accessible</option><option value="budget moyen" selected>Intermédiaire</option><option value="budget premium">Premium</option><option value="budget à définir">Je préfère voir les prix</option></select></label><label class="af27-style-custom">Votre idée personnelle (facultatif)<input id="af27-style-custom" type="text" maxlength="180" placeholder="Ex. haut Baoulé, bas Sénoufo, sandales en cuir"></label></div><div class="af27-style-actions"><button class="af27-btn" type="button" id="af27-style-compose">Composer ma tenue</button><span>Vous gardez le choix de chaque pièce.</span></div><div class="af27-style-result" id="af27-style-result" aria-live="polite" hidden></div></section>'+
      '<section class="af27-section" id="af27-collections"><div class="af27-heading"><div><div class="af27-eyebrow" style="color:#a85b35">LES SÉLECTIONS DROPI</div><h2>Découvrez autrement</h2></div><p>Des collections thématiques pour trouver des produits singuliers, composer des coffrets et découvrir de nouveaux artisans.</p></div><div class="af27-collection-grid"><button class="af27-collection" style="--af-photo:url(https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85)" type="button" data-af-query="objets artisanaux africains rares pièces uniques créations faites main"><span class="af27-collection-kicker">SÉLECTION DÉCOUVERTE</span><strong>Les trésors introuvables</strong><span>Petites séries, pièces singulières et créations difficiles à trouver.</span></button><button class="af27-collection" style="--af-photo:url(https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85)" type="button" data-af-query="coffret produits terroir africain bissap fonio épices miel gingembre"><span class="af27-collection-kicker">SAVEURS DU CONTINENT</span><strong>Le panier du terroir</strong><span>Des assortiments régionaux à offrir ou à découvrir.</span></button><button class="af27-collection" style="--af-photo:url(https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=85)" type="button" data-af-query="coffrets cadeaux africains artisanat bijoux textiles cadeaux entreprise mariage"><span class="af27-collection-kicker">À OFFRIR</span><strong>Les cadeaux d’Afrique</strong><span>Coffrets pour fêtes, mariages, anniversaires et entreprises.</span></button><button class="af27-collection" style="--af-photo:url(https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85)" type="button" data-af-query="décoration intérieure africaine artisanale poterie panier sculpture lampe tabouret"><span class="af27-collection-kicker">ART DE VIVRE</span><strong>La maison africaine</strong><span>Des objets artisanaux pour les intérieurs d’aujourd’hui.</span></button><button class="af27-collection" style="--af-photo:url(https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=85)" type="button" data-af-query="artisan africain création personnalisée sur commande objet gravé vêtement sur mesure"><span class="af27-collection-kicker">SUR MESURE</span><strong>Les créations sur commande</strong><span>Des articles personnalisés selon les envies du client.</span></button></div></section>'+
      '<section class="af27-section" aria-label="Les trouvailles à découvrir"><div class="af27-heading"><div><div class="af27-eyebrow" style="color:#a85b35">BIEN PLUS QUE LA MODE</div><h2>Les trésors du quotidien africain</h2></div><p>Des produits utiles, gourmands, décoratifs et parfois difficiles à trouver dans les boutiques classiques. Des créations locales à faire découvrir et à offrir.</p></div><div class="af27-note"><strong>Une sélection à fort potentiel de découverte :</strong> coffrets de dégustation régionaux, épices et condiments, paniers tressés sur mesure, ustensiles de cuisine traditionnels, instruments miniatures, jeux éducatifs en langues africaines, objets personnalisés et kits cadeaux de fêtes. Les vendeurs devront indiquer les ingrédients et dates de conservation pour l’alimentaire, la composition pour les cosmétiques, et les dimensions/matériaux pour l’artisanat.</div></section>'+
      '<section class="af27-section" aria-label="Acheter en confiance sur DROPI Afrique"><div class="af27-heading"><div><div class="af27-eyebrow" style="color:#a85b35">AVANT DE COMMANDER</div><h2>Choisissez en toute confiance</h2></div><p>Les informations utiles doivent être visibles avant le paiement, surtout pour les pièces artisanales, les produits alimentaires et les créations personnalisées.</p></div><div class="af27-values"><article class="af27-value" style="--af-photo:url(https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85)"><span class="af27-value-icon" aria-hidden="true">✓</span><strong>Vérifiez la disponibilité</strong><p>Stock immédiat, quantité limitée ou fabrication sur commande : le vendeur doit préciser le délai réel avant l’achat.</p></article><article class="af27-value" style="--af-photo:url(https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85)"><span class="af27-value-icon" aria-hidden="true">⌖</span><strong>Regardez l’origine</strong><p>Consultez le pays, la région, les matériaux et le nom de l’artisan lorsqu’ils sont renseignés et vérifiables.</p></article><article class="af27-value" style="--af-photo:url(https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85)"><span class="af27-value-icon" aria-hidden="true">↗</span><strong>Confirmez la livraison</strong><p>Vérifiez le prix de livraison, la zone desservie et le délai estimé avant de confirmer votre commande.</p></article></div><div class="af27-note">Pour les aliments : ingrédients, allergènes, date et conservation. Pour les cosmétiques : composition et précautions d’emploi. Pour les objets artisanaux : dimensions, matières et éventuelles variations faites main. Les prix et disponibilités affichés doivent provenir des fiches vendeurs, jamais être inventés par la page.</div></section>'+
      '<section class="af27-values" aria-label="Les engagements de DROPI Afrique"><article class="af27-value" style="--af-photo:url(https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85)"><span class="af27-value-icon" aria-hidden="true">⌖</span><strong>Une origine expliquée</strong><p>Pays, région et tradition sont renseignés lorsqu’ils sont connus et confirmés par le vendeur.</p></article><article class="af27-value" style="--af-photo:url(https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=85)"><span class="af27-value-icon" aria-hidden="true">✳</span><strong>Le savoir-faire valorisé</strong><p>Les matières, les techniques et le travail de l’artisan donnent du sens à chaque création.</p></article><article class="af27-value" style="--af-photo:url(https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85)"><span class="af27-value-icon" aria-hidden="true">▧</span><strong>Des photos authentiques</strong><p>Le vendeur présente l’article réellement proposé, avec ses propres photos et ses détails.</p></article></section>'+
      '<section class="af27-culture" id="af27-cultures"><div class="af27-culture-photo" role="img" aria-label="Danseurs masqués pendant un festival traditionnel dans les rues de Porto-Novo"><img loading="lazy" decoding="async" src="https://s.yimg.com/ny/api/res/1.2/WNdQ1cLe.7OD2La5HgqXeA--/YXBwaWQ9aGlnaGxhbmRlcjt3PTk2MDtoPTY0MDtjZj13ZWJw/https%3A/media.zenfs.com/en/euronews_us_news_articles_566/3f0d490194f85b99ea10d542674744c9" alt="Danseurs portant des masques traditionnels pendant un festival de rue au Bénin" onerror="this.onerror=null;this.src=window.__dropiAfricaFallbackImage(\'Festivals & cultures vivantes\')"></div><div class="af27-culture-copy"><div class="af27-eyebrow">FESTIVALS & CULTURES VIVANTES</div><h2>Préparez les fêtes avec les créations du continent.</h2><p>Masques, accessoires de danse, bracelets, chaînes, costumes, parures et objets de cérémonie. Les festivals se vivent dans les rues, les villages et les espaces culturels : les images doivent montrer ces scènes réelles, pas un marché générique.</p><button class="af27-btn" type="button" data-af-query="accessoires festivals africains masques costumes danse bracelets chaînes parures traditionnelles">Voir les articles de festivals</button></div></section>'+
      '<section class="af27-section" id="af27-countries"><div class="af27-heading"><div><div class="af27-eyebrow" style="color:#a85b35">UNE ORIGINE CLAIRE POUR CHAQUE CRÉATION</div><h2>Choisissez un pays</h2></div><p>On entre par pays pour découvrir les produits, les techniques, les créateurs et les traditions de chaque territoire.</p></div><div class="af27-country-row">'+places+'</div><div class="af27-note">Règle DROPI : chaque fiche produit devra préciser le pays d’origine, la communauté ou le savoir-faire lorsque cette information est connue, le nom du créateur, les matériaux et la fabrication. Ne jamais attribuer une tradition à un pays sans vérification du vendeur.</div></section>'+
      '<section class="af27-seller"><div><div class="af27-eyebrow">AUX ARTISANS, CRÉATEURS ET VENDEURS</div><h2>Faites découvrir votre savoir-faire.</h2><p>Publiez vos créations, produits du terroir, soins, objets de maison, instruments, jeux et coffrets. Ajoutez vos propres photos, le pays d’origine, les ingrédients ou matériaux, les dimensions, la conservation si nécessaire et votre histoire. Les photos de démonstration ne remplacent jamais la photo réelle de l’article vendu. Les pièces rares et les créations sur commande doivent aussi préciser les délais de fabrication, les quantités disponibles et les conditions de personnalisation.</p></div><button class="af27-btn" type="button" id="af27-seller-access">Espace vendeur</button></section>'+
      '</div>';

    root.querySelectorAll('[data-af-query]').forEach(button=>button.addEventListener('click',()=>search(button.getAttribute('data-af-query')||'')));
    root.querySelectorAll('[data-af-scroll]').forEach(button=>button.addEventListener('click',()=>{const target=document.getElementById(button.getAttribute('data-af-scroll'));if(target)target.scrollIntoView({behavior:'smooth',block:'start'});}));
    const compose=root.querySelector('#af27-style-compose');
    if(compose)compose.addEventListener('click',()=>{
      const val=id=>root.querySelector('#'+id)?.value||'';
      const originMap={libre:'mélange libre de traditions africaines',senufo:'inspiration Sénoufo',baoule:'inspiration Baoulé',dan:'inspiration Dan / Yacouba',gouro:'inspiration Gouro',bete:'inspiration Bété',lobi:'inspiration Lobi',akan:'inspiration Akan / Ashanti',mandingue:'inspiration mandingue',yoruba:'inspiration Yoruba',wolof:'inspiration sénégalaise / Wolof',moderne:'style afro-contemporain'};
      const top=val('af27-style-top'),bottom=val('af27-style-bottom'),occasion=val('af27-style-occasion'),accessory=val('af27-style-accessory'),budget=val('af27-style-budget'),origin=originMap[val('af27-style-origin')]||'mélange libre de traditions africaines';
      const custom=val('af27-style-custom').trim();
      const query=[origin,top,bottom,occasion,accessory,budget,custom,'tenue complète accessoires artisanat africain'].filter(Boolean).join(' ');
      const result=root.querySelector('#af27-style-result');
      result.hidden=false;
      result.innerHTML='<strong>Votre idée de tenue</strong><p>Une silhouette '+origin+', avec <b>'+top+'</b> pour le haut et <b>'+bottom+'</b> pour le bas. Pour compléter : <b>'+accessory+'</b>. Occasion : '+occasion+'. Budget : '+budget+'.</p><p>Conseil : si vous mélangez deux traditions, gardez une pièce forte et choisissez des accessoires plus sobres pour équilibrer l’ensemble. Vérifiez toujours l’origine réelle des tissus auprès du vendeur.</p><button class="af27-btn" type="button" id="af27-style-search">Rechercher les pièces de ma tenue</button>';
      result.querySelector('#af27-style-search').addEventListener('click',()=>search(query));
      result.scrollIntoView({behavior:'smooth',block:'nearest'});
    });
    const seller=root.querySelector('#af27-seller-access');
    if(seller)seller.addEventListener('click',()=>{
      if(typeof currentUser==='undefined'||!currentUser||typeof currentProfile==='undefined'||!currentProfile){
        if(typeof openLogin==='function')openLogin();
        const message=document.getElementById('loginMessage');if(message)message.textContent='Connectez-vous avec votre compte vendeur DROPI pour proposer vos créations.';
        return;
      }
      if(currentProfile.role!=='seller'&&currentProfile.role!=='admin'){alert('La mise en vente nécessite un profil vendeur autorisé.');return;}
      if(typeof navigate==='function')navigate('seller-space');
    });
  }
  window.dropiEnsureAfricaTraditions=function(){
    const root=document.getElementById('view-africa');
    if(!root)return false;
    if(root.querySelector('.af27-wrap'))return true;
    try{
      delete root.dataset.afTraditionsRendered;
      render();
      return !!root.querySelector('.af27-wrap');
    }catch(error){
      delete root.dataset.afTraditionsRendered;
      console.error('DROPI Afrique: impossible de construire la page.',error);
      return false;
    }
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render,{once:true});else render();
  const observer=new MutationObserver(()=>{const root=document.getElementById('view-africa');if(root&&root.dataset.afTraditionsRendered!=='1')render();});
  observer.observe(document.documentElement,{childList:true,subtree:true});
  window.setTimeout(()=>observer.disconnect(),15000);
})();