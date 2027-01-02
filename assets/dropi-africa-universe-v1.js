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