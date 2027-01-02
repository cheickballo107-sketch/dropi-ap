(() => {
  if (window.__dropiSmartDeliveryV1) return;
  window.__dropiSmartDeliveryV1 = true;
  const css = document.createElement('style');
  css.id = 'dropi-smart-delivery-v1-style';
  css.textContent = '.dropi-smart-delivery{margin:22px 0;padding:clamp(18px,3vw,26px);border:1px solid #ead9c8;border-radius:22px;background:linear-gradient(135deg,#fffaf4,#f4e8dc);box-shadow:0 12px 30px rgba(74,48,29,.05)}.dropi-smart-delivery h3{margin:7px 0 8px;color:#432f24;font-size:clamp(21px,3vw,28px);letter-spacing:-.7px}.dropi-smart-delivery p{color:#766456;font-size:12px;line-height:1.65;margin:7px 0 15px}.dsd-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:16px 0}.dsd-field{display:flex;flex-direction:column;gap:7px;color:#49382c;font-size:12px;font-weight:800}.dsd-field input,.dsd-field select{width:100%;min-height:44px;padding:10px 12px;border:1px solid #dfd0c1;border-radius:11px;background:#fff;color:#382e26;font:inherit;font-weight:600}.dsd-options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:12px 0}.dsd-option{display:block;border:1px solid #e4d4c5;border-radius:14px;background:#fff;padding:13px;cursor:pointer}.dsd-option:has(input:checked){border:2px solid #d9683c;background:#fff8f2;padding:12px}.dsd-option input,.dsd-budget input{accent-color:#d9683c}.dsd-option strong{display:block;margin:7px 0 4px;color:#493326;font-size:13px}.dsd-option small{display:block;color:#79695d;font-size:10px;line-height:1.45}.dsd-budget{display:grid;gap:9px;margin:12px 0}.dsd-budget label{display:flex;align-items:flex-start;gap:9px;padding:11px 12px;border:1px solid #e6d9ce;border-radius:12px;background:#fff;color:#4d3c30;font-size:12px;line-height:1.45}.dsd-budget input{margin-top:2px}.dsd-note{padding:11px 13px;border-radius:12px;background:#fff4e9;color:#76513b;font-size:11px;line-height:1.55}.dsd-status{margin-top:14px;padding:13px;border:1px solid #e6d9ce;border-radius:13px;background:#fff;color:#4d3c30;font-size:12px;line-height:1.6}.dsd-status[hidden]{display:none}.dsd-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:15px}.dsd-actions button{min-height:44px}@media(max-width:620px){.dsd-grid{grid-template-columns:1fr}.dsd-options{grid-template-columns:1fr}.dsd-option{display:grid;grid-template-columns:20px 1fr;column-gap:7px}.dsd-option input{grid-row:1/3}.dsd-option strong{margin:0 0 3px}.dsd-option small{grid-column:2}}';
  document.head.appendChild(css);
  function escapeText(value) {
    return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }
  function mount() {
    const planner = document.getElementById('dropiProvisionPlanner');
    if (!planner || document.getElementById('dropiSmartDelivery')) return;
    const panel = document.createElement('section');
    panel.id = 'dropiSmartDelivery';
    panel.className = 'dropi-smart-delivery';
    panel.setAttribute('aria-labelledby', 'dsd-title');
    panel.innerHTML =
      '<div class="kicker">DROPI · LIVRAISON INTELLIGENTE</div>' +
      '<h3 id="dsd-title">Votre budget doit-il aussi couvrir la livraison ?</h3>' +
      '<p>Choisissez votre formule et votre règle de budget. Le tarif final sera communiqué après une proposition réelle d’un livreur ; aucun frais ne sera ajouté sans votre accord.</p>' +
      '<div class="dsd-budget" role="radiogroup" aria-label="Inclusion des frais de livraison dans le budget">' +
      '<label><input type="radio" name="dsd-budget-mode" value="included" checked> <span><strong>Oui, livraison comprise.</strong><br>Le total provisions + livraison ne doit pas dépasser mon budget.</span></label>' +
      '<label><input type="radio" name="dsd-budget-mode" value="separate"> <span><strong>Non, livraison en supplément.</strong><br>Mon budget indiqué concerne uniquement les provisions.</span></label>' +
      '<label><input type="radio" name="dsd-budget-mode" value="undecided"> <span><strong>Je veux d’abord voir le tarif.</strong><br>Je déciderai après la proposition du livreur.</span></label></div>' +
      '<div class="dsd-grid"><label class="dsd-field">Formule de livraison<select id="dsd-service"><option value="economy">Économique · tournée regroupée si possible</option><option value="standard" selected>Standard · délai et coût équilibrés</option><option value="express">Express · priorité à la rapidité</option></select></label>' +
      '<label class="dsd-field">Adresse de livraison<input id="dsd-address" type="text" autocomplete="street-address" placeholder="Commune, quartier, repère…"></label></div>' +
      '<div class="dsd-options" aria-label="Détails des formules">' +
      '<label class="dsd-option"><input type="radio" name="dsd-tier" value="economy"><span><strong>Économique</strong><small>Regroupement possible avec d’autres commandes compatibles.</small></span></label>' +
      '<label class="dsd-option"><input type="radio" name="dsd-tier" value="standard" checked><span><strong>Standard</strong><small>Une organisation équilibrée selon la disponibilité des livreurs.</small></span></label>' +
      '<label class="dsd-option"><input type="radio" name="dsd-tier" value="express"><span><strong>Express</strong><small>Priorité de recherche ; tarif proposé avant confirmation.</small></span></label></div>' +
      '<div class="dsd-note">Le parcours prévu : recherche d’un livreur → proposition de tarif et d’itinéraire → votre acceptation → total définitif → paiement sécurisé. La recherche réelle et le paiement ne sont pas déclenchés par cet écran tant que le service de missions et le paiement ne sont pas raccordés.</div>' +
      '<div class="dsd-actions"><button class="btn orange" id="dsd-prepare" type="button">Préparer ma demande de livraison</button><button class="btn ghost" id="dsd-reset" type="button">Réinitialiser</button></div>' +
      '<div class="dsd-status" id="dsd-status" role="status" aria-live="polite" hidden></div>';
    planner.insertAdjacentElement('afterend', panel);
    const service = panel.querySelector('#dsd-service');
    const tierRadios = [...panel.querySelectorAll('input[name="dsd-tier"]')];
    service.addEventListener('change', () => tierRadios.forEach(r => r.checked = r.value === service.value));
    tierRadios.forEach(r => r.addEventListener('change', () => { if (r.checked) service.value = r.value; }));
    panel.querySelector('#dsd-prepare').addEventListener('click', () => {
      const address = panel.querySelector('#dsd-address').value.trim();
      const mode = panel.querySelector('input[name="dsd-budget-mode"]:checked')?.value || 'included';
      const tier = service.value;
      const status = panel.querySelector('#dsd-status');
      if (!address) { status.hidden = false; status.textContent = 'Ajoutez votre commune, votre quartier et un repère pour préparer la demande.'; panel.querySelector('#dsd-address').focus(); return; }
      const budgetInput = document.getElementById('provisionBudget');
      const budget = budgetInput && Number(budgetInput.value) > 0 ? Number(budgetInput.value).toLocaleString('fr-FR') + ' FCFA' : 'à définir';
      const modeText = mode === 'included' ? 'Livraison comprise dans le budget' : mode === 'separate' ? 'Livraison à payer en supplément' : 'Tarif à examiner avant décision';
      const tierText = tier === 'economy' ? 'Économique' : tier === 'express' ? 'Express' : 'Standard';
      status.hidden = false;
      status.innerHTML = '<strong>Demande préparée — pas encore envoyée.</strong><br>Adresse : ' + escapeText(address) + '<br>Formule : ' + tierText + '<br>Budget provisions saisi : ' + budget + '<br>' + modeText + '.<br><br>La recherche d’un livreur, le calcul GPS et le paiement doivent encore être reliés aux services backend pour créer une mission réelle. Aucun livreur ni tarif fictif ne vous est présenté.';
      status.scrollIntoView({behavior:'smooth',block:'nearest'});
    });
    panel.querySelector('#dsd-reset').addEventListener('click', () => {
      panel.querySelector('#dsd-address').value = '';
      panel.querySelector('input[name="dsd-budget-mode"][value="included"]').checked = true;
      service.value = 'standard';
      tierRadios.forEach(r => r.checked = r.value === 'standard');
      const status = panel.querySelector('#dsd-status'); status.hidden = true; status.textContent = '';
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})();