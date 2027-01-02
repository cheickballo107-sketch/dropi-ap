(() => {
  if (window.__dropiAfricaUniverseV1) return;
  window.__dropiAfricaUniverseV1 = true;
  const style = document.createElement('style');
  style.id = 'dropi-africa-universe-v1-style';
  style.textContent = '#view-africa .dropi-africa-intro{margin:12px 0 20px;padding:clamp(20px,4vw,38px);border:1px solid #e8d8c8;border-radius:24px;background:linear-gradient(118deg,#fffaf3 0%,#f5e9dc 56%,#efe3d3 100%);position:relative;overflow:hidden}#view-africa .dropi-africa-intro:after{content:"";position:absolute;width:210px;height:210px;border:1px solid rgba(178,105,58,.16);border-radius:50%;right:-72px;top:-90px;box-shadow:0 0 0 24px rgba(178,105,58,.035),0 0 0 48px rgba(178,105,58,.025);pointer-events:none}#view-africa .dropi-africa-intro .kicker{color:#a6532d}#view-africa .dropi-africa-intro h2{position:relative;z-index:1;max-width:760px;margin:9px 0 10px;color:#38291f;font-size:clamp(26px,4.2vw,44px);line-height:1.08;letter-spacing:-1.3px}#view-africa .dropi-africa-intro p{position:relative;z-index:1;max-width:760px;margin:0;color:#6d5949;font-size:13px;line-height:1.75}#view-africa .dropi-africa-tags{position:relative;z-index:1;display:flex;gap:8px;flex-wrap:wrap;margin-top:17px}#view-africa .dropi-africa-tags span{padding:8px 11px;border:1px solid rgba(166,83,45,.2);border-radius:999px;background:rgba(255,255,255,.68);color:#75462f;font-size:10px;font-weight:800}#view-africa .dropi-africa-explore{margin:24px 0 28px}#view-africa .dropi-africa-explore-head{display:flex;align-items:end;justify-content:space-between;gap:15px;margin-bottom:13px}#view-africa .dropi-africa-explore-head h2{margin:5px 0 0;font-size:clamp(21px,3vw,28px);letter-spacing:-.5px}#view-africa .dropi-africa-explore-head p{margin:0;color:var(--muted);font-size:11px}#view-africa .dropi-africa-entry-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}#view-africa .dropi-africa-entry{position:relative;display:flex;min-height:178px;flex-direction:column;justify-content:end;overflow:hidden;padding:0;border:0;border-radius:17px;background:#554334;text-align:left;cursor:pointer;isolation:isolate}#view-africa .dropi-africa-entry img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform .45s ease}#view-africa .dropi-africa-entry:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(18,20,18,.02) 18%,rgba(18,20,18,.76) 100%)}#view-africa .dropi-africa-entry:hover img{transform:scale(1.055)}#view-africa .dropi-africa-entry span{padding:16px 13px 5px;color:#fff;font-size:14px;font-weight:850}#view-africa .dropi-africa-entry small{padding:0 13px 15px;color:rgba(255,255,255,.88);font-size:10px;line-height:1.45}#view-africa .dropi-africa-origin{margin:18px 0 28px;padding:15px 17px;border-left:3px solid #d16a3d;border-radius:0 12px 12px 0;background:#fff8f0;color:#6e5746;font-size:11px;line-height:1.65}#view-africa .dropi-africa-origin strong{color:#493326}#view-africa .ivory-hero{margin-top:20px}@media(max-width:760px){#view-africa .dropi-africa-entry-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#view-africa .dropi-africa-entry{min-height:155px}#view-africa .dropi-africa-explore-head{align-items:start;flex-direction:column;gap:5px}}@media(max-width:380px){#view-africa .dropi-africa-entry{min-height:135px}#view-africa .dropi-africa-entry span{font-size:12px;padding-inline:10px}#view-africa .dropi-africa-entry small{padding-inline:10px;font-size:9px}}@media(prefers-reduced-motion:reduce){#view-africa .dropi-africa-entry img{transition:none}}';
  document.head.appendChild(style);
  function addExplorePanel() {
    const root = document.getElementById('view-africa');
    if (!root || document.getElementById('dropiAfricaExploreV1')) return;
    const intro = root.querySelector('.pageintro');
    if (!intro) return;
    const heading = intro.querySelector('h1');
    const description = intro.querySelector('.muted');
    if (heading) heading.textContent = 'Afrique & traditions';
    if (description) description.textContent = 'Explorez la mode africaine, les tissus, les créations artisanales, les bijoux et les savoir-faire du continent. DROPI met d’abord à l’honneur les créateurs et commerçants de Côte d’Ivoire, avec une vision ouverte sur toute l’Afrique.';
    const panel = document.createElement('section');
    panel.id = 'dropiAfricaExploreV1';
    panel.className = 'dropi-africa-explore';
    panel.setAttribute('aria-label', 'Explorer les univers Afrique et traditions');
    panel.innerHTML =
      '<div class="dropi-africa-intro"><div class="kicker">DROPI · UNIVERS AFRIQUE</div><h2>Nos cultures, nos créations, notre style.</h2><p>Des pièces traditionnelles aux silhouettes africaines contemporaines : découvrez des articles proposés par les vendeurs, artisans et créateurs, et composez un style qui vous ressemble.</p><div class="dropi-africa-tags"><span>Créations locales</span><span>Mode africaine</span><span>Artisanat & savoir-faire</span><span>Afrique contemporaine</span></div></div>' +
      '<div class="dropi-africa-explore-head"><div><div class="kicker">CHOISISSEZ VOTRE UNIVERS</div><h2>Explorez par catégorie</h2></div><p>Appuyez sur une catégorie pour voir les articles publiés.</p></div>' +
      '<div class="dropi-africa-entry-grid">' +
      '<button class="dropi-africa-entry" type="button" data-query="tenue africaine mode africaine vêtement traditionnel"><img src="https://africanfabs.com/cdn/shop/files/JU-7154-Green-Ancient-Hex-Wave_1024x1024.jpg?v=1773573312" alt="Tenue africaine contemporaine et traditionnelle" loading="lazy"><span>Mode africaine</span><small>Tenues, robes, ensembles et couture</small></button>' +
      '<button class="dropi-africa-entry" type="button" data-query="pagne wax kita tissu tissé bazin"><img src="https://afroculture.net/wp-content/uploads/2016/12/tenue-baoul%C3%A9-cote-d-ivoire.jpg" alt="Tenues et étoffes traditionnelles ivoiriennes" loading="lazy"><span>Pagnes & tissus</span><small>Wax, kita, pagnes tissés et étoffes</small></button>' +
      '<button class="dropi-africa-entry" type="button" data-query="artisanat africain créations artisanales"><img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85" alt="Objets artisanaux et créations" loading="lazy"><span>Artisanat</span><small>Objets, décoration et créations locales</small></button>' +
      '<button class="dropi-africa-entry" type="button" data-query="bijoux africains perles accessoires parures"><img src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85" alt="Bijoux et accessoires" loading="lazy"><span>Bijoux & accessoires</span><small>Perles, parures, sacs et ornements</small></button>' +
      '</div>' +
      '<div class="dropi-africa-origin"><strong>Notre point de départ : la Côte d’Ivoire.</strong> Les traditions ivoiriennes gardent leur espace dédié plus bas dans cette page. L’univers Afrique a vocation à accueillir progressivement les créations et vendeurs d’autres pays, sans mélanger les origines ni attribuer une tradition au mauvais peuple.</div>';
    intro.insertAdjacentElement('afterend', panel);
    panel.querySelectorAll('.dropi-africa-entry').forEach(button => {
      button.addEventListener('click', () => {
        const query = button.getAttribute('data-query') || '';
        if (typeof categorySearch === 'function') categorySearch(query);
      });
    });
    const cultureHeading = [...root.querySelectorAll('.culture-heading')].find(el => /communautés et leurs savoir-faire/i.test(el.textContent));
    if (cultureHeading) {
      const kicker = cultureHeading.querySelector('.kicker');
      const title = cultureHeading.querySelector('h2');
      if (kicker) kicker.textContent = 'ÉDITION CÔTE D’IVOIRE';
      if (title) title.textContent = 'Les traditions ivoiriennes à l’honneur';
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addExplorePanel, {once:true});
  else addExplorePanel();
})();


/* DROPI Africa — identité patrimoniale renforcée et accès vendeur contrôlé */
(() => {
  if (window.__dropiAfricaHeritageV2) return;
  window.__dropiAfricaHeritageV2 = true;
  const css = document.createElement('style');
  css.id = 'dropi-africa-heritage-v2-style';
  css.textContent = '#view-africa{--af-ink:#1d3028;--af-earth:#8b432b;--af-gold:#c49a52;--af-cream:#f7f0e4}#view-africa .pageintro{position:relative;overflow:hidden;padding:clamp(22px,4vw,42px);border:1px solid #d9c6a9;border-radius:23px;background:linear-gradient(120deg,#172d25 0%,#254333 57%,#513b2b 100%);color:#fff;isolation:isolate}#view-africa .pageintro:before{content:"";position:absolute;inset:0;z-index:-1;opacity:.19;background-image:repeating-linear-gradient(45deg,transparent 0 13px,#d9b66f 13px 15px,transparent 15px 28px),repeating-linear-gradient(-45deg,transparent 0 19px,#e9d8b6 19px 21px,transparent 21px 38px);mask-image:linear-gradient(90deg,#000,transparent 85%)}#view-africa .pageintro:after{content:"";position:absolute;right:-45px;bottom:-125px;width:290px;height:290px;border:2px solid rgba(229,190,112,.45);border-radius:50%;box-shadow:0 0 0 15px rgba(229,190,112,.06),0 0 0 32px rgba(229,190,112,.06),0 0 0 50px rgba(229,190,112,.04);z-index:-1}#view-africa .pageintro .kicker{color:#e9c77e;letter-spacing:2px}#view-africa .pageintro h1{max-width:760px;color:#fff;font-family:Georgia,serif;font-size:clamp(30px,5vw,52px);line-height:1.02;letter-spacing:-1.3px;margin:9px 0 12px}#view-africa .pageintro .muted{max-width:760px;color:rgba(255,255,255,.84);font-size:13px;line-height:1.75}#view-africa .dropi-africa-intro{border:1px solid #d8c09a;background:linear-gradient(115deg,#fff9ef,#eee0c8 58%,#f6ead8);box-shadow:0 13px 34px rgba(49,37,25,.08)}#view-africa .dropi-africa-intro:before{content:"";position:absolute;right:18px;top:18px;width:92px;height:92px;opacity:.32;background:repeating-linear-gradient(0deg,#9b542f 0 3px,transparent 3px 9px),repeating-linear-gradient(90deg,transparent 0 9px,#9b542f 9px 12px,transparent 12px 18px);clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}#view-africa .dropi-africa-intro h2{font-family:Georgia,serif;color:#26382d;max-width:680px}#view-africa .dropi-africa-intro p{color:#5f4c3b}#view-africa .dropi-africa-tags span{border-color:#d8bd8b;background:#fffaf2;color:#65452f}#view-africa .dropi-africa-entry{border:1px solid rgba(190,151,88,.45);border-radius:12px}#view-africa .dropi-africa-entry:after{background:linear-gradient(180deg,rgba(15,30,23,.03) 8%,rgba(15,30,23,.84) 100%)}#view-africa .culture-heading h2,#view-africa .ivory-hero-copy h2,#view-africa .festival-shop h2,#view-africa .seller-tradition h2{font-family:Georgia,serif;color:#25372d}#view-africa .ethnic-card{border-color:#ddcfb9;border-radius:12px;box-shadow:0 8px 22px rgba(43,35,25,.07)}#view-africa .ethnic-card h3{font-family:Georgia,serif;color:#563a2a}#view-africa .tradition-shop{border-color:#ddc9a8;border-radius:11px;background:linear-gradient(145deg,#fffaf1,#efe2cf)}#view-africa .tradition-shop b{font-family:Georgia,serif;color:#543725}#view-africa .festival-shop{border-color:#d5bd94;background:linear-gradient(120deg,#f8f0e3,#e8dcc5)}#view-africa .seller-tradition{border-color:#c9a76e;background:linear-gradient(120deg,#183329,#2b4938);color:#fff}#view-africa .seller-tradition h2{color:#fff}#view-africa .seller-tradition p{color:rgba(255,255,255,.82)}#view-africa .seller-tradition .kicker{color:#e7c47a}#view-africa .seller-tradition .btn{background:#d28a43;color:#1d2e25;border:1px solid #e8c27e;font-weight:850}#topnav button[data-view="africa"]{border-color:rgba(190,151,88,.55)}#topnav button[data-view="africa"]:before{content:"✳";margin-right:6px;color:#c48d47}@media(max-width:760px){#view-africa .pageintro{border-radius:17px}#view-africa .pageintro:after{width:190px;height:190px;right:-85px;bottom:-95px}#view-africa .ethnic-card{border-radius:10px}#view-africa .seller-tradition{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){#view-africa *{scroll-behavior:auto!important}}';
  document.head.appendChild(css);
  function decorateSellerAccess() {
    const section = document.querySelector('#view-africa .seller-tradition');
    if (!section || section.dataset.dropiAccessV2 === '1') return;
    section.dataset.dropiAccessV2 = '1';
    const heading = section.querySelector('h2');
    const paragraph = section.querySelector('p');
    const button = section.querySelector('button');
    if (heading) heading.textContent = 'Votre savoir-faire mérite sa place ici.';
    if (paragraph) paragraph.textContent = 'Artisans, tisserands, créateurs, couturiers et commerçants : connectez-vous à votre compte vendeur DROPI pour présenter vos créations dans cet espace dédié. La navigation reste libre pour les visiteurs ; la mise en vente et la gestion des articles sont réservées aux vendeurs connectés.';
    if (button) {
      const secureButton = button.cloneNode(true);
      button.replaceWith(secureButton);
      secureButton.removeAttribute('onclick');
      secureButton.textContent = 'Accéder à mon espace vendeur →';
      secureButton.addEventListener('click', event => {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (typeof currentUser === 'undefined' || !currentUser || typeof currentProfile === 'undefined' || !currentProfile) {
          if (typeof window.openLogin === 'function') window.openLogin();
          const msg = document.getElementById('loginMessage');
          if (msg) msg.textContent = 'Connectez-vous avec votre compte vendeur DROPI pour proposer vos créations dans Afrique & traditions.';
          return;
        }
        if (currentProfile.role !== 'seller' && currentProfile.role !== 'admin') {
          alert('La mise en vente dans cet univers nécessite un profil vendeur. Connectez-vous avec un compte vendeur ou demandez l’activation du profil vendeur.');
          return;
        }
        if (typeof navigate === 'function') navigate('seller-space');
      }, true);
    }
    const note = document.createElement('div');
    note.className = 'dropi-africa-origin';
    note.innerHTML = '<strong>Un espace de vente, pas une vitrine anonyme.</strong> Chaque vendeur doit se connecter. Les visiteurs peuvent découvrir les articles, mais seuls les comptes vendeurs autorisés peuvent gérer et publier leurs offres.';
    section.insertAdjacentElement('afterend', note);
  }
  function apply() {
    const root = document.getElementById('view-africa');
    if (!root) return;
    decorateSellerAccess();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply, {once:true});
  else apply();
  const observer = new MutationObserver(apply);
  observer.observe(document.documentElement, {childList:true,subtree:true});
  window.setTimeout(() => observer.disconnect(), 12000);
})();

/* DROPI Africa — signature visuelle et finitions d’accessibilité */
(() => {
  if (window.__dropiAfricaSignatureV3) return;
  window.__dropiAfricaSignatureV3 = true;
  const css = document.createElement('style');
  css.id = 'dropi-africa-signature-v3-style';
  css.textContent = `
    #view-africa .dropi-africa-signature{display:flex;align-items:center;gap:13px;margin:0 0 17px;position:relative;z-index:2}
    #view-africa .dropi-africa-signature-mark{width:48px;height:48px;flex:0 0 48px;display:grid;place-items:center;border:1px solid rgba(231,196,122,.72);border-radius:15px;background:linear-gradient(145deg,rgba(255,255,255,.13),rgba(255,255,255,.035));box-shadow:inset 0 0 0 4px rgba(231,196,122,.08)}
    #view-africa .dropi-africa-signature-mark svg{width:31px;height:31px;display:block}
    #view-africa .dropi-africa-signature-copy{display:flex;flex-direction:column;gap:3px}
    #view-africa .dropi-africa-signature-copy strong{font-family:Georgia,serif;color:#fff;font-size:17px;letter-spacing:.1px}
    #view-africa .dropi-africa-signature-copy small{color:#e9c77e;font-size:9px;font-weight:850;letter-spacing:1.7px;text-transform:uppercase}
    #view-africa .dropi-africa-intro{padding-top:25px}
    #view-africa .dropi-africa-intro .kicker{letter-spacing:1.8px}
    #view-africa .dropi-africa-entry:focus-visible{outline:3px solid #c49a52;outline-offset:3px}
    #view-africa .seller-tradition .btn:focus-visible{outline:3px solid #f4d99e;outline-offset:3px}
    @media(max-width:480px){#view-africa .dropi-africa-signature{gap:10px;margin-bottom:13px}#view-africa .dropi-africa-signature-mark{width:42px;height:42px;flex-basis:42px}#view-africa .dropi-africa-signature-copy strong{font-size:15px}#view-africa .dropi-africa-intro{padding-top:20px}}
  `;
  document.head.appendChild(css);
  function applySignature(){
    const root=document.getElementById('view-africa');
    if(!root) return;
    const intro=root.querySelector('.pageintro');
    if(intro && !intro.querySelector('.dropi-africa-signature')){
      const mark='<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M20 3 36 20 20 37 4 20 20 3Z" stroke="#E9C77E" stroke-width="1.8"/><path d="M20 9 30 20 20 31 10 20 20 9Z" stroke="#E9C77E" stroke-width="1.5"/><path d="M20 14v12M14 20h12M15.8 15.8l8.4 8.4m0-8.4-8.4 8.4" stroke="#F7E8C7" stroke-width="1.5" stroke-linecap="round"/><circle cx="20" cy="20" r="2.3" fill="#D58A49"/></svg>';
      const signature=document.createElement('div');
      signature.className='dropi-africa-signature';
      signature.innerHTML='<span class="dropi-africa-signature-mark">'+mark+'</span><span class="dropi-africa-signature-copy"><strong>DROPI · Afrique & traditions</strong><small>Identité, héritage et création</small></span>';
      intro.insertBefore(signature,intro.firstChild);
    }
    root.querySelectorAll('.dropi-africa-entry img').forEach(img=>{
      if(img.dataset.dropiFallback==='1') return;
      img.dataset.dropiFallback='1';
      img.addEventListener('error',()=>{
        img.style.display='none';
        const card=img.closest('.dropi-africa-entry');
        if(card) card.style.background='linear-gradient(145deg,#274235,#815039)';
      },{once:true});
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',applySignature,{once:true});
  else applySignature();
  const observer=new MutationObserver(applySignature);
  observer.observe(document.documentElement,{childList:true,subtree:true});
  window.setTimeout(()=>observer.disconnect(),12000);
})();


/* DROPI Africa — immersion patrimoniale : décor illustré, couleurs et motifs */
(() => {
  if (window.__dropiAfricaImmersionV4) return;
  window.__dropiAfricaImmersionV4 = true;
  const css = document.createElement('style');
  css.id = 'dropi-africa-immersion-v4-style';
  css.textContent = `
    /* Cette ambiance ne touche qu'à l'univers Afrique. */
    #view-africa{
      --af-terracotta:#a94f32;--af-sun:#e3ad43;--af-indigo:#263d58;
      --af-leaf:#315b42;--af-clay:#713b2b;--af-cream:#fff4df;
      position:relative;isolation:isolate;overflow:hidden;
      padding:16px clamp(10px,2vw,22px) 38px;border-radius:25px;
      background:
        radial-gradient(ellipse at 8% 8%,rgba(229,173,67,.24),transparent 26%),
        radial-gradient(ellipse at 94% 19%,rgba(49,91,66,.20),transparent 24%),
        radial-gradient(ellipse at 4% 72%,rgba(169,79,50,.16),transparent 25%),
        linear-gradient(145deg,#f4e2c3 0%,#fff3dc 34%,#e8d0a8 72%,#f6e6c9 100%);
      box-shadow:inset 0 0 0 1px rgba(119,70,39,.16);
    }
    #view-africa:before{
      content:"";position:absolute;z-index:-1;inset:0;pointer-events:none;opacity:.42;
      background-image:
        repeating-linear-gradient(0deg,transparent 0 34px,rgba(126,65,39,.07) 34px 36px,transparent 36px 68px),
        repeating-linear-gradient(90deg,transparent 0 34px,rgba(126,65,39,.055) 34px 36px,transparent 36px 68px),
        radial-gradient(circle at 50% 50%,rgba(255,255,255,.42) 0 2px,transparent 3px);
      background-size:auto,auto,18px 18px;
    }
    #view-africa:after{
      content:"";position:absolute;z-index:-1;pointer-events:none;top:0;right:0;width:min(36vw,370px);height:100%;
      opacity:.20;background:
        repeating-linear-gradient(45deg,transparent 0 12px,#9b4b31 12px 15px,transparent 15px 27px),
        repeating-linear-gradient(-45deg,transparent 0 17px,#d39b37 17px 20px,transparent 20px 35px);
      mask-image:linear-gradient(180deg,#000,transparent 80%);
    }
    #view-africa .pageintro{
      min-height:265px;display:flex;flex-direction:column;justify-content:center;
      border:2px solid #d7a34e!important;border-radius:20px!important;
      background:
        radial-gradient(circle at 83% 30%,rgba(233,185,87,.22) 0 7%,transparent 7.5%),
        radial-gradient(circle at 83% 30%,transparent 0 12%,rgba(233,185,87,.30) 12.2% 12.7%,transparent 13%),
        linear-gradient(112deg,#17372b 0%,#28513b 48%,#78432d 100%)!important;
      box-shadow:0 15px 35px rgba(68,43,25,.18),inset 0 0 0 5px rgba(242,205,132,.09);
    }
    #view-africa .pageintro:before{
      opacity:.36!important;mask-image:none!important;
      background:
        repeating-linear-gradient(45deg,transparent 0 12px,#e4b85e 12px 14px,transparent 14px 27px),
        repeating-linear-gradient(-45deg,transparent 0 18px,#e7d3a6 18px 20px,transparent 20px 37px),
        radial-gradient(circle at 80% 35%,#d88a42 0 2px,transparent 3px)!important;
      background-size:auto,auto,16px 16px!important;
    }
    #view-africa .pageintro:after{
      right:-36px!important;bottom:-132px!important;width:310px!important;height:310px!important;
      border:3px solid rgba(235,190,101,.7)!important;
      box-shadow:0 0 0 12px rgba(235,190,101,.12),0 0 0 28px rgba(235,190,101,.10),0 0 0 48px rgba(235,190,101,.08)!important;
    }
    #view-africa .dropi-africa-intro{
      position:relative;overflow:hidden;border:1px solid #c58b4b!important;
      background:linear-gradient(115deg,#fff4df 0%,#f0d7ae 56%,#f8e9ce 100%)!important;
      box-shadow:0 12px 30px rgba(89,54,30,.12)!important;
    }
    #view-africa .dropi-africa-intro:after{
      content:"";position:absolute;right:18px;bottom:-30px;width:125px;height:125px;opacity:.20;
      border:10px double #9d4c31;transform:rotate(45deg);pointer-events:none;
    }
    #view-africa .dropi-africa-intro:before{
      content:"";position:absolute;right:58px;bottom:10px;width:48px;height:48px;opacity:.34;
      background:repeating-linear-gradient(0deg,#a54f32 0 4px,transparent 4px 9px);
      clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);
    }
    #view-africa .dropi-africa-entry{
      min-height:205px!important;border:2px solid #c18a4a!important;border-radius:15px!important;
      box-shadow:0 9px 22px rgba(71,43,25,.15);background-color:#6b4933;
    }
    #view-africa .dropi-africa-entry:after{
      background:linear-gradient(180deg,rgba(22,36,27,.02) 5%,rgba(22,36,27,.88) 100%)!important;
    }
    #view-africa .dropi-africa-entry span{font-family:Georgia,serif;font-size:16px!important}
    #view-africa .culture-heading,#view-africa .ivory-hero,#view-africa .festival-shop,
    #view-africa .seller-tradition,#view-africa .ethnic-card,#view-africa .tradition-shop{
      box-shadow:0 9px 24px rgba(78,49,28,.09);
    }
    #view-africa .culture-heading{padding:15px 17px;border-left:5px solid #b45b35;border-radius:0 13px 13px 0;background:linear-gradient(90deg,#f1d7ae,#fff3df 75%)}
    #view-africa .ethnic-card{background:linear-gradient(145deg,#fffaf0,#f0dfc2)!important;border:1px solid #d3a66b!important}
    #view-africa .tradition-shop{background:linear-gradient(135deg,#f9e8c9,#fff8e9)!important}
    #view-africa .festival-shop{background:linear-gradient(115deg,#e9c47f,#f8e9cb 55%,#d7a06b)!important}
    #view-africa .seller-tradition{
      border:2px solid #d7ad62!important;
      background:
        repeating-linear-gradient(135deg,rgba(226,184,98,.09) 0 9px,transparent 9px 19px),
        linear-gradient(115deg,#17382b,#31553d 58%,#75422d)!important;
    }
    #view-africa .dropi-africa-origin{
      border-left-color:#bd6a37!important;
      background:linear-gradient(100deg,#fff0d8,#f4dfbd)!important;
      color:#59402e!important;
    }
    #view-africa .dropi-africa-origin strong{color:#733d29!important}
    @media(max-width:760px){
      #view-africa{padding:9px 8px 25px;border-radius:17px}
      #view-africa .pageintro{min-height:245px!important}
      #view-africa .dropi-africa-entry{min-height:168px!important}
    }
    @media(max-width:390px){#view-africa .dropi-africa-entry{min-height:145px!important}}
    @media(prefers-reduced-motion:reduce){#view-africa *{animation:none!important;transition:none!important}}
  `;
  document.head.appendChild(css);
})();


/* DROPI Africa — illustration originale de paysage et de savoir-faire (V5) */
(() => {
  if (window.__dropiAfricaIllustrationV5) return;
  window.__dropiAfricaIllustrationV5 = true;
  const css = document.createElement('style');
  css.id = 'dropi-africa-illustration-v5-style';
  css.textContent = `
    #view-africa .pageintro{isolation:isolate}
    #view-africa .dropi-africa-landscape{position:absolute;z-index:0;right:0;bottom:0;width:min(53%,590px);height:100%;opacity:.94;pointer-events:none;overflow:hidden;mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,.42) 19%,#000 48%)}
    #view-africa .dropi-africa-landscape svg{display:block;width:100%;height:100%}
    #view-africa .pageintro>.kicker,#view-africa .pageintro>h1,#view-africa .pageintro>.muted{position:relative;z-index:2}
    #view-africa .dropi-africa-signature{position:relative;z-index:3}
    #view-africa .pageintro>.muted{max-width:min(680px,68%)}
    #view-africa .dropi-africa-landscape .af-art-line{fill:none;stroke:#f5d99b;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;opacity:.86}
    #view-africa .dropi-africa-landscape .af-art-detail{fill:none;stroke:#f3c56c;stroke-width:1.4;opacity:.78}
    #view-africa .dropi-africa-landscape .af-art-fill{fill:#d58a49}
    @media(max-width:760px){#view-africa .dropi-africa-landscape{width:72%;height:74%;opacity:.43;mask-image:linear-gradient(90deg,transparent 0%,#000 48%)}#view-africa .pageintro>.muted{max-width:100%;padding-right:4px}}
    @media(max-width:420px){#view-africa .dropi-africa-landscape{width:88%;height:62%;opacity:.30}}
  `;
  document.head.appendChild(css);
  function insertLandscape(){
    const intro=document.querySelector('#view-africa .pageintro');
    if(!intro || intro.querySelector('.dropi-africa-landscape')) return;
    const art=document.createElement('div');
    art.className='dropi-africa-landscape';
    art.setAttribute('aria-hidden','true');
    art.innerHTML=`
      <svg viewBox="0 0 620 340" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="afSkyV5" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e7b65b" stop-opacity=".16"/><stop offset="1" stop-color="#d16d3f" stop-opacity=".06"/></linearGradient>
          <pattern id="afWeaveV5" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 9H18M9 0V18" stroke="#e9c47d" stroke-width="1" opacity=".22"/><path d="M0 0 18 18M18 0 0 18" stroke="#e9c47d" stroke-width=".7" opacity=".14"/></pattern>
        </defs>
        <path d="M0 0H620V340H0Z" fill="url(#afSkyV5)"/>
        <circle cx="465" cy="83" r="42" fill="#e8b95e" opacity=".75"/><circle cx="465" cy="83" r="56" fill="none" stroke="#f1d69d" stroke-width="1.5" opacity=".45"/>
        <path d="M0 230Q110 165 220 216T440 201T620 204V340H0Z" fill="#315b42" opacity=".82"/>
        <path d="M0 263Q140 206 265 250T500 232T620 250V340H0Z" fill="#a95535" opacity=".72"/>
        <path d="M0 292Q150 245 310 277T620 264V340H0Z" fill="#d18b49" opacity=".44"/>
        <path d="M0 0H620V340H0Z" fill="url(#afWeaveV5)" opacity=".65"/>
        <path d="M390 251Q375 211 384 169Q369 141 371 119Q377 102 390 119Q401 91 413 113Q431 96 439 119Q455 111 459 131Q453 155 436 171Q448 211 445 251Z" fill="#d58a49"/>
        <path d="M413 245Q409 196 415 154M415 167Q394 145 386 125M417 158Q433 139 445 128M413 184Q392 174 382 158M417 190Q438 177 451 160" class="af-art-line"/>
        <path d="M387 131Q403 119 414 131M420 132Q434 116 447 133M397 150Q410 142 418 151" class="af-art-detail"/>
        <path d="M466 255V196L515 161L564 196V255Z" fill="#8d492f" stroke="#f0c778" stroke-width="2"/>
        <path d="M456 198L515 153L574 198" class="af-art-line"/>
        <path d="M502 255V218Q515 201 528 218V255" fill="#203d30" stroke="#f0c778" stroke-width="2"/>
        <path d="M478 210H491V224H478ZM540 210H553V224H540Z" fill="#e9bd6b"/>
        <path d="M467 235H563M515 162V178" class="af-art-detail"/>
        <path d="M72 267L92 222L112 267Z" fill="#e5ad58" stroke="#f5d99b" stroke-width="1.8"/>
        <path d="M62 222H122L112 210H72Z" fill="#a95535" stroke="#f5d99b" stroke-width="1.5"/>
        <path d="M77 267V281M107 267V281M68 281H117" class="af-art-line"/>
        <path d="M130 274Q145 251 160 274L154 290H136Z" fill="#d58a49" stroke="#f5d99b" stroke-width="1.7"/>
        <path d="M135 272Q145 260 155 272M138 279H152M140 284H150" class="af-art-detail"/>
        <path d="M0 310L30 292L60 310L90 292L120 310L150 292L180 310L210 292L240 310L270 292L300 310L330 292L360 310L390 292L420 310L450 292L480 310L510 292L540 310L570 292L600 310L620 298V340H0Z" fill="#203d30" opacity=".7"/>
        <path d="M0 315H620M0 329H620" stroke="#f1c36b" stroke-width="2" opacity=".8"/>
        <path d="M14 315L24 329L34 315L44 329L54 315L64 329L74 315L84 329L94 315L104 329L114 315L124 329L134 315L144 329L154 315L164 329L174 315L184 329L194 315L204 329L214 315L224 329L234 315L244 329L254 315L264 329L274 315L284 329L294 315L304 329L314 315L324 329L334 315L344 329L354 315L364 329L374 315L384 329L394 315L404 329L414 315L424 329L434 315L444 329L454 315L464 329L474 315L484 329L494 315L504 329L514 315L524 329L534 315L544 329L554 315L564 329L574 315L584 329L594 315L604 329" fill="none" stroke="#e9bd6b" stroke-width="1.5" opacity=".9"/>
        <path d="M27 42L43 58L27 74L11 58Z M82 68L94 80L82 92L70 80Z M560 35L576 51L560 67L544 51Z" class="af-art-detail"/>
        <path d="M27 49V67M18 58H36M560 42V60M551 51H569" class="af-art-line"/>
      </svg>`;
    intro.appendChild(art);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',insertLandscape,{once:true});
  else insertLandscape();
  const observer=new MutationObserver(insertLandscape);
  observer.observe(document.documentElement,{childList:true,subtree:true});
  window.setTimeout(()=>observer.disconnect(),12000);
})();


/* DROPI Africa — finitions des cartes et hiérarchie visuelle (V6) */
(() => {
  if (window.__dropiAfricaFinishingV6) return;
  window.__dropiAfricaFinishingV6 = true;
  const css = document.createElement('style');
  css.id = 'dropi-africa-finishing-v6-style';
  css.textContent = `
    #view-africa .dropi-africa-entry{isolation:isolate;overflow:hidden;transform:translateZ(0)}
    #view-africa .dropi-africa-entry img{filter:saturate(1.08) contrast(1.03);transform:scale(1.001)}
    #view-africa .dropi-africa-entry:before{
      content:"";position:absolute;z-index:0;top:12px;right:12px;width:35px;height:35px;
      border:1px solid rgba(255,232,185,.82);opacity:.88;transform:rotate(45deg);
      background:repeating-linear-gradient(0deg,rgba(255,232,185,.18) 0 3px,transparent 3px 7px);
      pointer-events:none;
    }
    #view-africa .dropi-africa-entry span,#view-africa .dropi-africa-entry small{position:relative;z-index:1}
    #view-africa .dropi-africa-entry:hover{box-shadow:0 14px 28px rgba(64,39,23,.22);border-color:#e2b65f!important}
    #view-africa .culture-heading{position:relative;overflow:hidden}
    #view-africa .culture-heading:after{
      content:"";position:absolute;right:14px;top:50%;width:34px;height:34px;
      border:1px solid rgba(157,76,49,.38);transform:translateY(-50%) rotate(45deg);
      background:repeating-linear-gradient(45deg,transparent 0 5px,rgba(157,76,49,.16) 5px 7px);
      pointer-events:none;
    }
    #view-africa .ivory-hero,#view-africa .festival-shop,#view-africa .seller-tradition{
      position:relative;overflow:hidden;
    }
    #view-africa .ivory-hero{border-color:#c99a5b}
    #view-africa .festival-shop{border-radius:16px}
    #view-africa .seller-tradition{border-radius:18px}
    #view-africa .dropi-africa-origin{border-radius:0 13px 13px 0}
    @media(max-width:480px){
      #view-africa .culture-heading{padding-right:55px}
      #view-africa .culture-heading:after{right:10px;width:27px;height:27px}
      #view-africa .dropi-africa-entry:before{top:9px;right:9px;width:27px;height:27px}
    }
    @media(hover:none){#view-africa .dropi-africa-entry:hover{box-shadow:0 9px 22px rgba(71,43,25,.15)}}
    @media(prefers-reduced-motion:reduce){#view-africa .dropi-africa-entry img{transform:none}}
  `;
  document.head.appendChild(css);
})();


/* DROPI Africa — repères culturels et provenance des créations (V7) */
(() => {
  if (window.__dropiAfricaProvenanceV7) return;
  window.__dropiAfricaProvenanceV7 = true;
  const css = document.createElement('style');
  css.id = 'dropi-africa-provenance-v7-style';
  css.textContent = `
    #view-africa .dropi-africa-provenance{
      margin:26px 0 30px;padding:clamp(18px,3vw,27px);
      border:1px solid #c99b5c;border-radius:17px;
      background:linear-gradient(135deg,#18382b 0%,#254b37 58%,#70432e 100%);
      color:#fff;box-shadow:0 12px 28px rgba(59,39,25,.15);position:relative;overflow:hidden;
    }
    #view-africa .dropi-africa-provenance:after{
      content:"";position:absolute;right:-35px;top:-50px;width:170px;height:170px;
      border:2px solid rgba(239,198,119,.55);transform:rotate(45deg);
      box-shadow:0 0 0 13px rgba(239,198,119,.07),0 0 0 28px rgba(239,198,119,.05);
      pointer-events:none;
    }
    #view-africa .dropi-africa-provenance .kicker{color:#efc677;letter-spacing:1.7px}
    #view-africa .dropi-africa-provenance h2{position:relative;z-index:1;margin:7px 0 8px;color:#fff;font:700 clamp(22px,3vw,30px)/1.12 Georgia,serif}
    #view-africa .dropi-africa-provenance>p{position:relative;z-index:1;max-width:760px;margin:0;color:rgba(255,255,255,.83);font-size:12px;line-height:1.7}
    #view-africa .dropi-africa-provenance-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:17px;position:relative;z-index:1}
    #view-africa .dropi-africa-provenance-item{padding:13px;border:1px solid rgba(239,198,119,.35);border-radius:12px;background:rgba(255,248,230,.09)}
    #view-africa .dropi-africa-provenance-item b{display:block;margin-bottom:5px;color:#f2d28e;font-size:12px}
    #view-africa .dropi-africa-provenance-item span{display:block;color:rgba(255,255,255,.82);font-size:10px;line-height:1.55}
    #view-africa .dropi-africa-provenance-note{margin-top:13px;padding:10px 12px;border-left:3px solid #e6b65f;background:rgba(255,255,255,.08);color:#fff4df;font-size:10px;line-height:1.6}
    @media(max-width:650px){#view-africa .dropi-africa-provenance-grid{grid-template-columns:1fr}#view-africa .dropi-africa-provenance:after{width:115px;height:115px;right:-48px;top:-40px}}
  `;
  document.head.appendChild(css);
  function addProvenanceGuide(){
    const root=document.getElementById('view-africa');
    if(!root || root.querySelector('.dropi-africa-provenance')) return;
    const heading=[...root.querySelectorAll('.culture-heading')].find(el=>/traditions ivoiriennes à l’honneur/i.test(el.textContent));
    if(!heading) return;
    const panel=document.createElement('section');
    panel.className='dropi-africa-provenance';
    panel.setAttribute('aria-label','Repères pour présenter l’origine des créations');
    panel.innerHTML=`
      <div class="kicker">L’ORIGINE AVANT TOUT</div>
      <h2>Chaque création a son histoire.</h2>
      <p>DROPI veut mettre en valeur les cultures sans les confondre. Une pièce doit être présentée avec son origine réelle et les informations données par son créateur ou son vendeur.</p>
      <div class="dropi-africa-provenance-grid">
        <div class="dropi-africa-provenance-item"><b>01 · Le lieu</b><span>Pays, région ou localité de fabrication, lorsqu’ils sont connus.</span></div>
        <div class="dropi-africa-provenance-item"><b>02 · Le savoir-faire</b><span>Technique, matière et nom de la création, selon les indications vérifiables de l’artisan.</span></div>
        <div class="dropi-africa-provenance-item"><b>03 · Le contexte</b><span>Usage quotidien, cérémonie ou fête, uniquement si le créateur le confirme.</span></div>
      </div>
      <div class="dropi-africa-provenance-note">Les motifs décoratifs de cette page sont des illustrations d’ambiance. Ils ne sont pas présentés comme des symboles authentiques d’une communauté précise.</div>
    `;
    heading.insertAdjacentElement('beforebegin',panel);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',addProvenanceGuide,{once:true});
  else addProvenanceGuide();
  const observer=new MutationObserver(addProvenanceGuide);
  observer.observe(document.documentElement,{childList:true,subtree:true});
  window.setTimeout(()=>observer.disconnect(),12000);
})();


/* DROPI Côte d’Ivoire — visuel éditorial distinct pour éviter les doublons (V8) */
(() => {
  if (window.__dropiIvoryEditorialV8) return;
  window.__dropiIvoryEditorialV8 = true;
  const css = document.createElement('style');
  css.id = 'dropi-ivory-editorial-v8-style';
  css.textContent = `
    #view-africa .ivory-hero{background:#1d3d30!important;border-color:#d5a65e!important}
    #view-africa .ivory-hero>img.dropi-ivory-scene{
      display:block;width:100%;height:100%;min-height:300px;max-height:430px;
      object-fit:cover;object-position:center;background:#294a38;
    }
    #view-africa .ivory-hero-copy{color:#fff}
    #view-africa .ivory-hero-copy .kicker{color:#e9c77e}
    #view-africa .ivory-hero-copy h2{color:#fff}
    #view-africa .ivory-hero-copy p{color:rgba(255,255,255,.84)}
    #view-africa .ivory-hero-copy .btn{background:#e4a64e;color:#23372b;border-color:#f0c77f}
    @media(max-width:760px){#view-africa .ivory-hero>img.dropi-ivory-scene{min-height:215px;max-height:260px}}
  `;
  document.head.appendChild(css);
  function replaceRepeatedHeroPhoto(){
    const root=document.getElementById('view-africa');
    if(!root) return;
    const hero=root.querySelector('.ivory-hero');
    const img=hero && hero.querySelector(':scope > img');
    if(!img || img.dataset.dropiEditorialV8==='1') return;
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600">
      <defs>
        <linearGradient id="sky8" x2="0" y2="1"><stop stop-color="#e9b65e"/><stop offset="1" stop-color="#f3d9a7"/></linearGradient>
        <linearGradient id="ground8" x2="0" y2="1"><stop stop-color="#b96a3e"/><stop offset="1" stop-color="#70412e"/></linearGradient>
        <pattern id="cloth8" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 16H32M16 0V32" stroke="#f2d28e" stroke-width="3" opacity=".55"/><path d="M0 0 32 32M32 0 0 32" stroke="#1d4735" stroke-width="2" opacity=".45"/></pattern>
      </defs>
      <rect width="900" height="600" fill="url(#sky8)"/>
      <circle cx="720" cy="112" r="58" fill="#fff0c7" opacity=".8"/>
      <path d="M0 360Q160 280 320 345T620 320T900 350V600H0Z" fill="#315b42"/>
      <path d="M0 425Q180 350 360 410T700 395T900 420V600H0Z" fill="url(#ground8)"/>
      <path d="M0 505Q180 450 360 490T700 470T900 500V600H0Z" fill="#d28a49" opacity=".65"/>
      <g stroke="#f2d28e" stroke-width="5" stroke-linejoin="round">
        <path d="M85 365V230L190 160L295 230V365Z" fill="#a95335"/>
        <path d="M65 235 190 145 315 235" fill="none"/>
        <path d="M160 365V285Q190 255 220 285V365Z" fill="#234533"/>
        <path d="M345 380V270L440 205L535 270V380Z" fill="#8a4b31"/>
        <path d="M325 275 440 190 555 275" fill="none"/>
        <path d="M415 380V305Q440 280 465 305V380Z" fill="#244632"/>
      </g>
      <g>
        <path d="M650 390Q630 300 650 220Q625 185 635 155Q650 135 665 160Q685 115 700 153Q725 130 735 160Q760 150 765 180Q750 215 725 230Q745 300 735 390Z" fill="#284d37"/>
        <path d="M690 390Q685 280 700 205M700 245Q670 210 650 185M705 235Q735 205 750 180" fill="none" stroke="#d9ad62" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g stroke="#f4d69b" stroke-width="5" stroke-linejoin="round">
        <path d="M80 435H315L290 510H105Z" fill="#e5b45f"/>
        <path d="M92 435H303L283 475H112Z" fill="url(#cloth8)"/>
        <path d="M365 440H565L545 505H385Z" fill="#284a39"/>
        <path d="M375 440H555L535 470H395Z" fill="#bd6039"/>
        <path d="M600 440Q650 400 700 440L685 520H615Z" fill="#c98948"/>
        <path d="M610 445Q650 420 690 445M620 465H680M625 485H675" fill="none"/>
      </g>
      <g fill="#f3d49a" opacity=".9">
        <circle cx="145" cy="395" r="10"/><path d="M130 410Q145 395 160 410L170 455H120Z"/>
        <circle cx="340" cy="400" r="10"/><path d="M325 415Q340 400 355 415L365 455H315Z"/>
        <circle cx="570" cy="398" r="10"/><path d="M555 413Q570 398 585 413L595 455H545Z"/>
      </g>
      <path d="M0 545L30 520L60 545L90 520L120 545L150 520L180 545L210 520L240 545L270 520L300 545L330 520L360 545L390 520L420 545L450 520L480 545L510 520L540 545L570 520L600 545L630 520L660 545L690 520L720 545L750 520L780 545L810 520L840 545L870 520L900 545V600H0Z" fill="#203d30" opacity=".92"/>
      <path d="M0 548H900M0 565H900" stroke="#e8bd6c" stroke-width="4"/>
    </svg>`;
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
    img.alt='Illustration originale d’un marché ivoirien, avec étals, étoffes, paniers, maisons et paysage';
    img.classList.add('dropi-ivory-scene');
    img.dataset.dropiEditorialV8='1';
    img.removeAttribute('loading');
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',replaceRepeatedHeroPhoto,{once:true});
  else replaceRepeatedHeroPhoto();
  const observer=new MutationObserver(replaceRepeatedHeroPhoto);
  observer.observe(document.documentElement,{childList:true,subtree:true});
  window.setTimeout(()=>observer.disconnect(),12000);
})();


/* DROPI Afrique & traditions — transparence des visuels culturels (V9) */
(()=> {
  if(window.__dropiAfricaVisualLabelsV9) return;
  window.__dropiAfricaVisualLabelsV9 = true;
  const install = () => {
    const root = document.getElementById('view-africa');
    if(!root) return;
    if(!document.getElementById('dropi-africa-visual-labels-v9')) {
      const style = document.createElement('style');
      style.id = 'dropi-africa-visual-labels-v9';
      style.textContent = `
        #view-africa .ethnic-card{position:relative;overflow:hidden}
        #view-africa .ethnic-card .textile-swatch{position:relative;min-height:150px}
        #view-africa .ethnic-card .textile-swatch:after{
          content:"Visuel d’ambiance";position:absolute;left:10px;bottom:10px;
          padding:5px 8px;border-radius:5px;background:rgba(29,43,35,.82);
          color:#fff;font:700 9px/1.2 system-ui,sans-serif;letter-spacing:.2px
        }
        #view-africa .ethnic-card>img{display:block}
        #view-africa .ethnic-card .dropi-photo-note{
          position:absolute;top:9px;left:9px;z-index:2;padding:5px 8px;
          border-radius:5px;background:rgba(29,43,35,.84);color:#fff;
          font:700 9px/1.2 system-ui,sans-serif
        }
      `;
      document.head.appendChild(style);
    }
    root.querySelectorAll('.ethnic-card>img').forEach(img=>{
      const card=img.closest('.ethnic-card');
      if(card && !card.querySelector('.dropi-photo-note')){
        const note=document.createElement('span');
        note.className='dropi-photo-note';
        note.textContent='Photo d’illustration';
        card.appendChild(note);
      }
    });
  };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
  const observer=new MutationObserver(install);
  observer.observe(document.documentElement,{childList:true,subtree:true});
  window.setTimeout(()=>observer.disconnect(),12000);
})();


/* DROPI Afrique & traditions — hiérarchie et confort des cartes culturelles (V10) */
(()=> {
  if(window.__dropiAfricaCardsV10) return;
  window.__dropiAfricaCardsV10 = true;
  const install = () => {
    const root=document.getElementById('view-africa');
    if(!root || document.getElementById('dropi-africa-cards-v10')) return;
    const style=document.createElement('style');
    style.id='dropi-africa-cards-v10';
    style.textContent=`
      #view-africa .ethnic-grid{
        display:grid;grid-template-columns:repeat(2,minmax(0,1fr));
        gap:16px;margin:18px 0 30px
      }
      #view-africa .ethnic-card{
        display:flex;flex-direction:column;min-width:0;
        border:1px solid #dfcfb8;border-radius:17px;overflow:hidden;
        background:linear-gradient(155deg,#fffdf8 0%,#f6ecdc 100%);
        box-shadow:0 8px 24px rgba(52,39,25,.07);
        transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease
      }
      #view-africa .ethnic-card:hover{
        transform:translateY(-3px);border-color:#c99b5d;
        box-shadow:0 14px 30px rgba(52,39,25,.12)
      }
      #view-africa .ethnic-card>img,
      #view-africa .ethnic-card>.textile-swatch{
        width:100%;height:clamp(150px,19vw,220px);min-height:0;
        object-fit:cover;flex:0 0 auto
      }
      #view-africa .ethnic-card>div:not(.textile-swatch){
        display:flex;flex:1;flex-direction:column;align-items:flex-start;
        padding:17px 18px 18px
      }
      #view-africa .ethnic-card .kicker{
        display:inline-flex;align-items:center;margin:0 0 7px;
        padding:5px 8px;border:1px solid #e2cfaa;border-radius:5px;
        background:#fff8e9;color:#80502e;font-size:9px;letter-spacing:1px
      }
      #view-africa .ethnic-card h3{
        margin:0 0 8px;font-size:clamp(17px,2vw,21px);line-height:1.2;
        letter-spacing:-.3px
      }
      #view-africa .ethnic-card p{
        margin:0 0 15px;color:#6d5b4a;font-size:12px;line-height:1.7
      }
      #view-africa .ethnic-card .text-action{
        margin-top:auto;padding:9px 0 0;border:0;border-top:1px solid #e6d7c1;
        background:transparent;color:#9a4d2c;font-size:11px;font-weight:850;
        text-align:left
      }
      #view-africa .ethnic-card .text-action:hover{color:#63351f;text-decoration:underline}
      #view-africa .ethnic-card .dropi-photo-note{top:10px;left:10px}
      @media(max-width:620px){
        #view-africa .ethnic-grid{grid-template-columns:1fr;gap:12px}
        #view-africa .ethnic-card{display:grid;grid-template-columns: minmax(105px,34%) minmax(0,1fr);min-height:170px}
        #view-africa .ethnic-card>img,
        #view-africa .ethnic-card>.textile-swatch{
          width:100%;height:100%;min-height:170px;max-height:240px
        }
        #view-africa .ethnic-card>div:not(.textile-swatch){padding:13px 12px}
        #view-africa .ethnic-card h3{font-size:16px}
        #view-africa .ethnic-card p{font-size:11px;line-height:1.55;margin-bottom:10px}
        #view-africa .ethnic-card .kicker{font-size:8px;letter-spacing:.6px}
        #view-africa .ethnic-card .text-action{font-size:10px}
        #view-africa .ethnic-card .dropi-photo-note{top:7px;left:7px;font-size:8px}
        #view-africa .ethnic-card .textile-swatch:after{left:6px;bottom:7px;font-size:8px}
      }
      @media(max-width:360px){
        #view-africa .ethnic-card{grid-template-columns:100px minmax(0,1fr)}
        #view-africa .ethnic-card>div:not(.textile-swatch){padding:11px 9px}
      }
      @media(prefers-reduced-motion:reduce){
        #view-africa .ethnic-card{transition:none}
        #view-africa .ethnic-card:hover{transform:none}
      }
    `;
    document.head.appendChild(style);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
})();
