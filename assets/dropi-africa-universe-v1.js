/* DROPI — Univers Afrique, refonte éditoriale 2027 */
(() => {
  if (window.__dropiAfricaEditorial2027) return;
  window.__dropiAfricaEditorial2027 = true;
  const css = [
  '#view-africa{--af-ink:#17251f;--af-forest:#203d30;--af-clay:#a84e32;--af-gold:#d7a653;--af-paper:#f7f3eb;--af-muted:#746f64;padding:8px 0 34px}',
  '#view-africa .af27-wrap{display:grid;gap:30px}',
  '#view-africa .af27-hero{position:relative;min-height:470px;display:flex;align-items:end;overflow:hidden;border-radius:25px;color:#fff;background:#263d31 url("https://i.pinimg.com/originals/95/4a/3a/954a3a636da248c00a1806f92a5fb75c.jpg") center 48%/cover;isolation:isolate}',
  '#view-africa .af27-hero:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(14,29,22,.88),rgba(14,29,22,.53) 48%,rgba(14,29,22,.08)),linear-gradient(0deg,rgba(14,29,22,.28),transparent 60%);z-index:-1}',
  '#view-africa .af27-hero-copy{max-width:680px;padding:clamp(24px,5vw,58px)}',
  '#view-africa .af27-eyebrow{font-size:10px;font-weight:900;letter-spacing:2.2px;text-transform:uppercase;color:#f0c979}',
  '#view-africa .af27-hero h1{max-width:620px;margin:12px 0;font:700 clamp(38px,6vw,66px)/.99 Georgia,serif;letter-spacing:-1.8px;color:#fff}',
  '#view-africa .af27-hero p{max-width:490px;margin:0;color:#f1eee6;font-size:14px;line-height:1.8}',
  '#view-africa .af27-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}',
  '#view-africa .af27-btn{display:inline-flex;align-items:center;justify-content:center;min-height:43px;padding:0 16px;border:1px solid #ffffff80;border-radius:8px;background:#fff;color:#20372b;font-size:11px;font-weight:900;cursor:pointer}',
  '#view-africa .af27-btn.alt{background:#ffffff12;color:#fff}',
  '#view-africa .af27-section{display:grid;gap:15px}',
  '#view-africa .af27-heading{display:flex;align-items:end;justify-content:space-between;gap:15px}',
  '#view-africa .af27-heading h2{margin:5px 0 0;color:var(--af-ink);font:700 clamp(25px,3.4vw,36px)/1.08 Georgia,serif;letter-spacing:-.7px}',
  '#view-africa .af27-heading p{max-width:440px;margin:0;color:var(--af-muted);font-size:11px;line-height:1.65}',
  '#view-africa .af27-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}',
  '#view-africa .af27-card{position:relative;min-height:260px;overflow:hidden;border:0;border-radius:15px;background:#35463b;color:#fff;isolation:isolate;cursor:pointer;text-align:left}',
  '#view-africa .af27-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform .55s ease}',
  '#view-africa .af27-card:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,rgba(13,24,19,.88),rgba(13,24,19,.04) 76%)}',
  '#view-africa .af27-card:hover img{transform:scale(1.045)}',
  '#view-africa .af27-card-copy{position:absolute;left:0;right:0;bottom:0;padding:18px}',
  '#view-africa .af27-card-copy small{display:block;margin-bottom:6px;color:#f0c979;font-size:9px;font-weight:900;letter-spacing:1.5px;text-transform:uppercase}',
  '#view-africa .af27-card-copy strong{display:block;font:700 22px/1.1 Georgia,serif}',
  '#view-africa .af27-card-copy span{display:block;margin-top:7px;color:#f1eee7;font-size:10px;line-height:1.55}',
  '#view-africa .af27-culture{display:grid;grid-template-columns:1.12fr .88fr;min-height:350px;overflow:hidden;border-radius:20px;background:#203d30;color:#fff}',
  '#view-africa .af27-culture-photo{min-height:350px;background:url("https://site.finab.bj/_next/image?q=75&url=%2Fstorage%2Fuploads%2Factuality%2F5.png&w=3840") center/cover}',
  '#view-africa .af27-culture-copy{display:flex;flex-direction:column;justify-content:center;padding:clamp(22px,4vw,42px)}',
  '#view-africa .af27-culture-copy h2{margin:9px 0 12px;color:#fff;font:700 clamp(27px,3.5vw,42px)/1.04 Georgia,serif}',
  '#view-africa .af27-culture-copy p{margin:0;color:#e5e8df;font-size:12px;line-height:1.8}',
  '#view-africa .af27-culture-copy .af27-btn{align-self:flex-start;margin-top:18px;background:#e1ad58;border-color:#e1ad58}',
  '#view-africa .af27-country-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px}',
  '#view-africa .af27-country{padding:15px 12px;border:1px solid #e4ddd1;border-radius:11px;background:#fff;color:var(--af-ink);text-align:left;cursor:pointer}',
  '#view-africa .af27-country b{display:block;font:700 15px Georgia,serif}',
  '#view-africa .af27-country span{display:block;margin-top:5px;color:var(--af-muted);font-size:9px}',
  '#view-africa .af27-country:hover{border-color:#c58a45;background:#fffaf1}',
  '#view-africa .af27-note{padding:15px 17px;border-left:3px solid var(--af-gold);background:#eee7da;color:#655c4e;font-size:10px;line-height:1.7}',
  '#view-africa .af27-seller{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:clamp(22px,4vw,36px);border-radius:18px;background:linear-gradient(115deg,#182e24,#31513b);color:#fff}',
  '#view-africa .af27-seller h2{margin:7px 0;color:#fff;font:700 clamp(24px,3vw,34px) Georgia,serif}',
  '#view-africa .af27-seller p{max-width:580px;margin:0;color:#e2e8df;font-size:11px;line-height:1.7}',
  '#view-africa .af27-seller .af27-btn{flex:none;background:#e1ad58;border-color:#e1ad58}',
  '#view-africa .af27-card:focus-visible,#view-africa .af27-country:focus-visible,#view-africa .af27-btn:focus-visible{outline:3px solid #e1ad58;outline-offset:3px}',
  '@media(max-width:760px){#view-africa .af27-hero{min-height:440px;border-radius:18px;background-position:58% center}#view-africa .af27-hero:before{background:linear-gradient(0deg,rgba(13,25,19,.9),rgba(13,25,19,.1) 100%)}#view-africa .af27-hero-copy{padding:23px}#view-africa .af27-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#view-africa .af27-card{min-height:205px}#view-africa .af27-card-copy{padding:12px}#view-africa .af27-card-copy strong{font-size:18px}#view-africa .af27-culture{grid-template-columns:1fr}#view-africa .af27-culture-photo{min-height:220px}#view-africa .af27-country-row{grid-template-columns:repeat(2,minmax(0,1fr))}#view-africa .af27-heading{align-items:start;flex-direction:column}#view-africa .af27-seller{align-items:flex-start;flex-direction:column}}',
  '@media(max-width:390px){#view-africa .af27-grid{grid-template-columns:1fr 1fr}#view-africa .af27-card{min-height:180px}}',
  '@media(prefers-reduced-motion:reduce){#view-africa .af27-card img{transition:none}}'
  ].join('\n');
  const style = document.createElement('style');
  style.id = 'dropi-africa-editorial-2027';
  style.textContent = css;
  document.head.appendChild(style);

  function render() {
    const root = document.getElementById('view-africa');
    if (!root || root.dataset.af27Rendered === '1') return;
    root.dataset.af27Rendered = '1';
    root.innerHTML = [
      '<div class="af27-wrap">',
      '<section class="af27-hero" aria-label="Univers Afrique"><div class="af27-hero-copy"><div class="af27-eyebrow">DROPI · MARCHÉ DES TRADITIONS AFRICAINES</div><h1>Les traditions africaines, à porter et à vivre.</h1><p>Pagnes, tenues traditionnelles, bracelets, chaînes, chaussures, parures et objets de nos savoir-faire. Découvrez des articles authentiques, classés par pays et par tradition.</p><div class="af27-actions"><button class="af27-btn" type="button" data-af-query="articles traditionnels africains pagnes bijoux chaussures bracelets">Voir les articles traditionnels</button><button class="af27-btn alt" type="button" data-af-scroll="af27-cultures">Festival & cérémonies</button></div></div></section>',
      '<section class="af27-section"><div class="af27-heading"><div><div class="af27-eyebrow" style="color:#a85b35">LE MARCHÉ DES SAVOIR-FAIRE</div><h2>Choisissez ce que vous recherchez</h2></div><p>Ici, uniquement des articles traditionnels et des créations inspirées des savoir-faire africains. Chaque image représente la catégorie mise en avant.</p></div><div class="af27-grid">',
      '<button class="af27-card" type="button" data-af-query="tenues traditionnelles africaines boubou kaba kente agbada bogolan"><img loading="lazy" src="https://i.pinimg.com/736x/51/21/0e/51210efa6050156ff634981c4b8fe710.jpg" alt="Femmes en tenues traditionnelles kente du Ghana"><span class="af27-card-copy"><small>Habits de cérémonie</small><strong>Tenues traditionnelles</strong><span>Boubous, kaba, kente, pagnes cousus et habits de fête.</span></span></button>',
      '<button class="af27-card" type="button" data-af-query="pagnes wax kita bogolan tissus africains"><img loading="lazy" src="https://afroshopparis.com/cdn/shop/articles/Tissus_Aficains_Motifs_3df25182-4754-46ed-9ead-233d28bd8b7b_1200x1200.jpg?v=1706125231" alt="Textiles et étoffes"><span class="af27-card-copy"><small>Wax, kita & bogolan</small><strong>Pagnes & tissus</strong><span>Wax, kita, kente, bogolan, pagnes tissés et étoffes.</span></span></button>',
      '<button class="af27-card" type="button" data-af-query="artisanat africain poterie vannerie sculpture décoration"><img loading="lazy" src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85" alt="Artisanat et objets faits main"><span class="af27-card-copy"><small>Geste & matière</small><strong>Artisanat</strong><span>Objets façonnés, décoration et pièces uniques.</span></span></button>',
      '<button class="af27-card" type="button" data-af-query="bracelets traditionnels africains perles colliers chaînes parures bijoux"><img loading="lazy" src="https://d2j6dbq0eux0bg.cloudfront.net/images/83462600/3465811593.jpg" alt="Colliers traditionnels africains en perles multicolores"><span class="af27-card-copy"><small>Perles & ornements</small><strong>Bracelets, chaînes & parures</strong><span>Bracelets traditionnels, colliers, chaînes, perles et bijoux de cérémonie.</span></span></button>',
      '<button class="af27-card" type="button" data-af-query="chaussures africaines sandales artisanales cuir traditionnelles babouches"><img loading="lazy" src="https://i.pinimg.com/736x/3b/82/23/3b8223952439f1382effc56351f15df6.jpg" alt="Sandales traditionnelles artisanales du Ghana"><span class="af27-card-copy"><small>Cuir & travail manuel</small><strong>Chaussures africaines</strong><span>Sandales artisanales, chaussures en cuir et modèles de cérémonie.</span></span></button>',
      '<button class="af27-card" type="button" data-af-query="artisanat traditionnel africain poterie vannerie sculpture masques objets bois"><img loading="lazy" src="https://africandelightstore.com/cdn/shop/collections/ad-collection-image-home-gifts_b98a45e9-5074-413b-bebc-2aa5c785f279.png?v=1779471280" alt="Objets artisanaux africains, paniers, poteries et sculpture"><span class="af27-card-copy"><small>Savoir-faire & patrimoine</small><strong>Artisanat traditionnel</strong><span>Poteries, vannerie, sculptures, objets en bois et décoration artisanale.</span></span></button>',
      '</div></section>',
      '<section class="af27-culture" id="af27-cultures"><div class="af27-culture-photo" role="img" aria-label="Scène de musique et de culture vivante"></div><div class="af27-culture-copy"><div class="af27-eyebrow">FESTIVALS & CÉRÉMONIES</div><h2>Préparez vos fêtes avec les bons accessoires.</h2><p>Vous avez un festival, une fête traditionnelle, une cérémonie ou une sortie culturelle ? Retrouvez les bracelets, chaînes, parures, tenues, chaussures et ornements adaptés. Les événements se déroulent dans les rues, les places et les espaces de célébration.</p><button class="af27-btn" type="button" data-af-query="accessoires traditionnels africains festival bracelets chaînes parures tenues">Préparer un festival</button></div></section>',
      '<section class="af27-section"><div class="af27-heading"><div><div class="af27-eyebrow" style="color:#a85b35">UNE ORIGINE, UNE IDENTITÉ</div><h2>Explorez par pays</h2></div><p>Choisissez un pays pour retrouver ses pagnes, bijoux, chaussures, accessoires et objets traditionnels. Les vendeurs devront préciser l’origine de leurs produits.</p></div><div class="af27-country-row">',
      '<button class="af27-country" type="button" data-af-query="traditions Côte d’Ivoire pagnes bijoux bracelets chaussures"><b>Côte d’Ivoire</b><span>Baoulé, Sénoufo, Dan & autres</span></button><button class="af27-country" type="button" data-af-query="traditions Ghana kente bijoux sandales"><b>Ghana</b><span>Kente & artisanat</span></button><button class="af27-country" type="button" data-af-query="traditions Sénégal perles bijoux tissus chaussures"><b>Sénégal</b><span>Perles & savoir-faire</span></button><button class="af27-country" type="button" data-af-query="traditions Mali bogolan bijoux artisanat"><b>Mali</b><span>Bogolan & artisanat</span></button><button class="af27-country" type="button" data-af-query="traditions Burkina Faso Faso Dan Fani bijoux"><b>Burkina Faso</b><span>Faso Dan Fani</span></button><button class="af27-country" type="button" data-af-query="traditions Bénin perles artisanat vêtements"><b>Bénin</b><span>Perles & traditions</span></button><button class="af27-country" type="button" data-af-query="traditions Togo pagnes bijoux artisanat"><b>Togo</b><span>Tissages & ornements</span></button><button class="af27-country" type="button" data-af-query="traditions Nigeria aso oke gele bijoux"><b>Nigeria</b><span>Aso-oke & parures</span></button><button class="af27-country" type="button" data-af-query="traditions Cameroun vêtements bijoux artisanat"><b>Cameroun</b><span>Tenues & artisanat</span></button><button class="af27-country" type="button" data-af-query="traditions Maroc babouches artisanat bijoux"><b>Maroc</b><span>Babouches & artisanat</span></button>',
      '</div><div class="af27-note">Les visuels servent à illustrer les univers. L’origine d’un article, d’un motif ou d’une pratique culturelle doit être confirmée par le vendeur ou le créateur avant toute attribution précise.</div></section>',
      '<section class="af27-seller"><div><div class="af27-eyebrow">AUX CRÉATEURS ET COMMERÇANTS</div><h2>Votre talent mérite une scène.</h2><p>Présentez vos créations, racontez leur origine et proposez vos articles à une clientèle locale et internationale. La publication reste réservée aux comptes vendeurs autorisés.</p></div><button class="af27-btn" type="button" id="af27-seller-access">Rejoindre l’espace vendeur</button></section>',
      '</div>'
    ].join('');

    root.querySelectorAll('[data-af-query]').forEach(button => button.addEventListener('click', () => {
      const query = button.getAttribute('data-af-query') || '';
      if (typeof categorySearch === 'function') categorySearch(query);
      else if (typeof navigate === 'function') navigate('marketplace');
    }));
    root.querySelectorAll('[data-af-scroll]').forEach(button => button.addEventListener('click', () => {
      const target = document.getElementById(button.getAttribute('data-af-scroll'));
      if (target) target.scrollIntoView({behavior:'smooth',block:'start'});
    }));
    const seller = root.querySelector('#af27-seller-access');
    if (seller) seller.addEventListener('click', () => {
      if (typeof currentUser === 'undefined' || !currentUser || typeof currentProfile === 'undefined' || !currentProfile) {
        if (typeof openLogin === 'function') openLogin();
        const message = document.getElementById('loginMessage');
        if (message) message.textContent = 'Connectez-vous avec votre compte vendeur DROPI pour proposer vos créations.';
        return;
      }
      if (currentProfile.role !== 'seller' && currentProfile.role !== 'admin') {
        alert('La mise en vente nécessite un profil vendeur autorisé.');
        return;
      }
      if (typeof navigate === 'function') navigate('seller-space');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render, {once:true});
  else render();
  const observer = new MutationObserver(() => {
    const root = document.getElementById('view-africa');
    if (root && root.dataset.af27Rendered !== '1') render();
  });
  observer.observe(document.documentElement,{childList:true,subtree:true});
  window.setTimeout(() => observer.disconnect(),15000);
})();