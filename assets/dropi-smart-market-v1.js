(()=>{
'use strict';
const $=id=>document.getElementById(id);
const norm=s=>String(s||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function install(){
 const host=$('dropiProvisionPlanner');if(!host||$('dropi-live-price-compare'))return;
 const section=document.createElement('section');section.id='dropi-live-price-compare';section.className='dropi-live-compare';
 section.innerHTML='<div class="kicker">DROPI · PRIX DU CATALOGUE</div><h3>Comparer les vendeurs avant de remplir le panier</h3><p class="dropi-compare-note">Les offres en rupture sont écartées du classement. DROPI compare les mêmes intitulés et conditionnements renseignés par les vendeurs. Vérifiez toujours la qualité et les détails de chaque fiche.</p><label class="dropi-compare-search">Produit à comparer<input id="dropiCompareQuery" type="search" placeholder="Ex. huile, riz, tomate…" autocomplete="off"></label><div id="dropiCompareResults" aria-live="polite"><p class="dropi-compare-empty">Chargement du catalogue…</p></div>';
 host.insertAdjacentElement('afterend',section);$('dropiCompareQuery').addEventListener('input',render);render();
}
function render(){
 const root=$('dropiCompareResults');if(!root)return;
 const catalogue=typeof products!=='undefined'&&Array.isArray(products)?products:[];
 if(!catalogue.length){root.innerHTML='<p class="dropi-compare-empty">Le catalogue n’est pas encore chargé. Revenez dans quelques instants.</p>';return;}
 const q=norm($('dropiCompareQuery')?.value);if(!q){root.innerHTML='<p class="dropi-compare-empty">Saisissez un produit pour rechercher les offres de plusieurs vendeurs.</p>';return;}
 const groups=new Map();
 catalogue.forEach(p=>{
  const name=String(p.name||'').trim(),nameKey=norm(name),price=p.price===null||p.price===undefined||String(p.price).trim()===''?NaN:Number(p.price);
  const unit=String(p.unit||p.unit_name||p.measurement_unit||p.attributes?.dropi_packaging?.sale_unit_label||'Conditionnement non précisé').trim();
  const stock=p.stock===null||p.stock===undefined||String(p.stock).trim()===''?null:Number(p.stock);
  if(!nameKey||!Number.isFinite(price)||price<0||stock===0||!(nameKey.includes(q)||norm([p.brand,p.category_name,p.description].join(' ')).includes(q)))return;
  const key=nameKey+'::'+norm(unit);if(!groups.has(key))groups.set(key,{name,unit,offers:[]});
  const g=groups.get(key);const shop=String(p.shop_name||'Boutique DROPI');
  if(g.offers.some(o=>o.shop===shop))return;
  g.offers.push({shop,price,stock,id:p.id});
 });
 const matches=[...groups.values()].filter(g=>g.offers.length>1).sort((a,b)=>a.name.localeCompare(b.name,'fr'));
 if(!matches.length){root.innerHTML='<p class="dropi-compare-empty">Aucune comparaison fiable trouvée. Il faut au moins deux vendeurs avec le même intitulé, le même conditionnement renseigné et un prix publié. Les articles en rupture sont exclus.</p>';return;}
 root.replaceChildren();
 matches.slice(0,12).forEach(g=>{
  const offers=g.offers.sort((a,b)=>a.price-b.price),card=document.createElement('article');card.className='dropi-compare-card';
  const heading=document.createElement('h4');heading.textContent=g.name;const unit=document.createElement('p');unit.className='dropi-compare-unit';unit.textContent='Conditionnement : '+g.unit;card.append(heading,unit);
  offers.forEach((o,i)=>{const row=document.createElement('div');row.className='dropi-compare-offer';const seller=document.createElement('span');seller.textContent=o.shop+(o.stock===null?' · stock non renseigné':' · stock '+o.stock);const price=document.createElement('strong');price.textContent=o.price.toLocaleString('fr-FR')+' FCFA';if(i===0){row.classList.add('is-lowest');const tag=document.createElement('small');tag.className='dropi-compare-best';tag.textContent='Prix publié le plus bas parmi les offres disponibles';row.append(tag)}row.append(seller,price);card.append(row)});
  const diff=offers[offers.length-1].price-offers[0].price;const foot=document.createElement('p');foot.className='dropi-compare-difference';foot.textContent='Écart constaté : '+Math.round(diff).toLocaleString('fr-FR')+' FCFA. Les frais de livraison éventuels ne sont pas inclus.';card.append(foot);root.append(card);
 });
}
function boot(){install();let attempts=0;const timer=setInterval(()=>{attempts++;if(typeof products!=='undefined'&&Array.isArray(products)&&products.length){render();clearInterval(timer)}if(attempts>=30)clearInterval(timer)},1000)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();


/* DROPI · Panier familial multi-vendeurs — prévisualisation sans commande */
(()=> {
 'use strict';
 const $=id=>document.getElementById(id);
 const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const money=n=>Math.round(n).toLocaleString('fr-FR')+' FCFA';
 function install(){
  const host=$('dropiProvisionPlanner');if(!host||$('dropi-family-smart-basket'))return;

  if(!$('dropi-family-basket-style')){const style=document.createElement('style');style.id='dropi-family-basket-style';style.textContent='.dropi-family-basket{margin:18px 0;padding:18px;border:1px solid #e7d8c8;border-radius:18px;background:linear-gradient(145deg,#fffaf3,#fff)}.dropi-family-basket h3{margin:6px 0;color:#3b3028;font-size:19px}.dropi-family-note{font-size:12px;line-height:1.6;color:#76685c}.dropi-family-lines{display:grid;gap:10px;margin-top:13px}.dropi-family-seller{padding:12px;border:1px solid #eee2d6;border-radius:12px;background:#fff}.dropi-family-seller h4{margin:0 0 9px;color:#3d3428}.dropi-family-line{display:grid;grid-template-columns:minmax(0,1fr) minmax(110px,auto) 66px auto;gap:8px;align-items:center;padding:9px 0;border-top:1px solid #f0e9e1}.dropi-family-line b,.dropi-family-line small{display:block}.dropi-family-line b{font-size:12px;color:#42352c}.dropi-family-line small{margin-top:3px;font-size:10px;color:#81766d}.dropi-family-line select,.dropi-family-line input{max-width:100%;min-width:0;padding:8px;border:1px solid #e6d9ce;border-radius:8px;background:#fff;color:#382e26;font:inherit;font-size:11px}.dropi-family-line strong{font-size:11px;text-align:right;color:#3e3027}.dropi-family-summary{display:grid;gap:6px;padding:14px;border-radius:11px;background:#f7f1ea;color:#59483b;font-size:11px;line-height:1.55}.dropi-family-summary strong{font-size:15px;color:#392e26}.dropi-family-review{display:grid;gap:7px;margin-top:10px;padding:12px;border:1px solid #e7d8c8;border-radius:10px;background:#fff}.dropi-family-review h4{margin:0;color:#3d3428}.dropi-family-review p,.dropi-family-review li{font-size:11px;line-height:1.55;color:#67594d}.dropi-family-review ul{margin:0;padding-left:18px}.dropi-family-review>strong{font-size:12px;color:#2c6651}@media(max-width:560px){.dropi-family-line{grid-template-columns:minmax(0,1fr) 65px}.dropi-family-line select{grid-column:1/-1;width:100%}.dropi-family-line strong{text-align:left}}';document.head.append(style)}

  const box=document.createElement('section');box.id='dropi-family-smart-basket';box.className='dropi-family-basket';
  box.innerHTML='<div class="kicker">DROPI · PANIER FAMILIAL INTELLIGENT</div><h3>Préparer les achats auprès de plusieurs vendeurs</h3><p class="dropi-family-note">DROPI rassemble les ingrédients des plats sélectionnés, évite les doublons, propose les offres disponibles et répartit la liste par vendeur. Rien n’est commandé ni payé depuis cette simulation.</p><button type="button" class="btn orange" id="dropiBuildFamilyBasket">Construire mon panier familial</button><div id="dropiFamilyBasketResults" aria-live="polite"></div>';
  host.insertAdjacentElement('afterend',box);$('dropiBuildFamilyBasket').addEventListener('click',build);
 }
 function catalog(){return Array.isArray(window.products)?window.products:(typeof products!=='undefined'&&Array.isArray(products)?products:[])}
 function recipeList(){const source=Array.isArray(window.dropiRecipes)?window.dropiRecipes:(typeof dropiRecipes!=='undefined'&&Array.isArray(dropiRecipes)?dropiRecipes:[]);return [...document.querySelectorAll('#provisionRecipeChoices input:checked')].map(i=>source.find(r=>String(r.id)===String(i.value))).filter(Boolean)}
 function build(){
  const out=$('dropiFamilyBasketResults');out.replaceChildren();const recipes=recipeList();
  if(!recipes.length){out.textContent='Sélectionnez d’abord au moins un plat dans les recettes du Marché du mois.';return}
  const ingredients=new Map();recipes.forEach(r=>(r.ingredients||[]).forEach(pair=>{const name=String(pair[0]||'').trim(),query=String(pair[1]||pair[0]||'').trim(),key=norm(name);if(key&&!ingredients.has(key))ingredients.set(key,{name,query})}));
  const productsList=catalog();if(!productsList.length){out.textContent='Le catalogue n’est pas encore chargé. Réessayez après son chargement.';return}
  const rows=[...ingredients.values()].map(item=>{const q=norm(item.query);const offers=productsList.filter(p=>{const name=norm([p.name,p.brand,p.category_name,p.description].join(' '));const price=p.price===null||p.price===undefined||String(p.price).trim()===''?NaN:Number(p.price);const stock=p.stock===null||p.stock===undefined||String(p.stock).trim()===''?null:Number(p.stock);return q&&name&&q.split(' ').some(w=>w.length>2&&name.includes(w))&&Number.isFinite(price)&&price>=0&&stock!==0}).map(p=>({p,price:Number(p.price),shop:String(p.shop_name||p.shop?.name||'Vendeur non précisé'),unit:String(p.unit||p.unit_name||p.measurement_unit||p.attributes?.dropi_packaging?.sale_unit_label||'Conditionnement non précisé'),stock:p.stock===null||p.stock===undefined||String(p.stock).trim()===''?null:Number(p.stock)})).sort((a,b)=>a.price-b.price);return {...item,offers,selected:0,qty:offers.length?1:0}});
  const title=document.createElement('h4');title.textContent='Votre sélection regroupée';out.append(title);
  const note=document.createElement('p');note.className='dropi-family-note';note.textContent=rows.length+' ingrédient(s) uniques après suppression des doublons. Quantité initiale : un conditionnement par ingrédient, à ajuster selon les besoins réels.';out.append(note);
  const list=document.createElement('div');list.className='dropi-family-lines';out.append(list);
  function draw(){list.replaceChildren();const groups=new Map();rows.forEach((r,index)=>{const chosen=r.offers[r.selected],seller=chosen?chosen.shop:'À trouver';if(!groups.has(seller))groups.set(seller,[]);groups.get(seller).push({r,index,chosen})});let total=0;
   groups.forEach((items,seller)=>{const group=document.createElement('section');group.className='dropi-family-seller';const h=document.createElement('h4');h.textContent=seller;group.append(h);
    items.forEach(({r,chosen})=>{const line=document.createElement('div');line.className='dropi-family-line';const info=document.createElement('div'),name=document.createElement('b'),detail=document.createElement('small');name.textContent=r.name;detail.textContent=chosen?chosen.p.name+' · '+chosen.unit+' · '+(chosen.stock===null?'stock non renseigné':'stock '+chosen.stock):'Produit manquant : aucune offre avec prix publié et stock disponible';info.append(name,detail);line.append(info);
     if(chosen){if(r.offers.length>1){const select=document.createElement('select');select.setAttribute('aria-label','Choisir le vendeur pour '+r.name);r.offers.forEach((o,i)=>{const option=document.createElement('option');option.value=String(i);option.textContent=o.shop+' — '+money(o.price);select.append(option)});select.value=String(r.selected);select.addEventListener('change',()=>{r.selected=Number(select.value);draw()});line.append(select)}
      const qty=document.createElement('input');qty.type='number';qty.min='0';qty.step='1';qty.value=String(r.qty);qty.setAttribute('aria-label','Nombre de conditionnements pour '+r.name);if(chosen.stock!==null)qty.max=String(chosen.stock);qty.addEventListener('change',()=>{let n=Math.max(0,Math.floor(Number(qty.value)||0));if(chosen.stock!==null)n=Math.min(n,chosen.stock);r.qty=n;draw()});line.append(qty);const subtotal=chosen.price*r.qty;total+=subtotal;const price=document.createElement('strong');price.textContent=money(subtotal);line.append(price)}
     group.append(line)});list.append(group)});
   const summary=document.createElement('div');summary.className='dropi-family-summary';const sum=document.createElement('strong');sum.textContent='Total estimatif des produits tarifés : '+money(total);summary.append(sum);
   const missing=rows.filter(r=>!r.offers.length);const info=document.createElement('p');info.textContent=missing.length?missing.length+' produit(s) sans offre exploitable : '+missing.map(r=>r.name).join(', ')+'. Le total est incomplet.':'Tous les ingrédients disposent d’au moins une offre avec prix publié.';summary.append(info);
   const sellers=new Set(rows.filter(r=>r.offers.length&&r.qty>0).map(r=>r.offers[r.selected].shop));const split=document.createElement('p');split.textContent=sellers.size+' vendeur(s) dans cette simulation. Les frais de livraison ne sont pas inclus.';summary.append(split);
   const recap=document.createElement('div');recap.className='dropi-family-review';const recapTitle=document.createElement('h4');recapTitle.textContent='Répartition des sous-commandes';recap.append(recapTitle);
   const recapList=document.createElement('ul');groups.forEach((items,seller)=>{const active=items.filter(x=>x.chosen&&x.r.qty>0);if(!active.length)return;const subtotal=active.reduce((sum,x)=>sum+x.chosen.price*x.r.qty,0);const li=document.createElement('li');li.textContent=seller+' : '+active.length+' ligne(s), produits '+money(subtotal)+', livraison à calculer séparément.';recapList.append(li)});recap.append(recapList);
   const deliveryLabel=document.createElement('label');deliveryLabel.textContent='Adresse ou quartier de livraison (préparation uniquement)';deliveryLabel.style.cssText='display:grid;gap:6px;font-size:11px;font-weight:800;color:#59483b;margin-top:8px';
   const address=document.createElement('input');address.type='text';address.placeholder='Ex. Cocody Angré, Abidjan';address.setAttribute('aria-label','Adresse ou quartier de livraison');address.autocomplete='street-address';address.style.cssText='width:100%;padding:11px;border:1px solid #e7d8c8;border-radius:9px;font:inherit';deliveryLabel.append(address);recap.append(deliveryLabel);
   const deliveryPending=document.createElement('p');deliveryPending.textContent='Cette adresse n’est pas envoyée à un service de livraison. Aucun tarif ni délai n’est inventé : chaque livraison devra être chiffrée et confirmée avant le total final.';recap.append(deliveryPending);summary.append(recap);
   const safety=document.createElement('p');safety.textContent='Préparation uniquement : aucune commande, substitution, dépense ou modification de commande sans validation explicite du client.';summary.append(safety);
   const reviewButton=document.createElement('button');reviewButton.type='button';reviewButton.className='btn orange';reviewButton.textContent='Vérifier le panier avant commande';
   const review=document.createElement('div');review.className='dropi-family-review';review.setAttribute('aria-live','polite');
   reviewButton.addEventListener('click',()=>{
    review.replaceChildren();const heading=document.createElement('h4');heading.textContent='Contrôle avant validation';review.append(heading);
    const blockers=[];
    if(missing.length)blockers.push(missing.length+' ingrédient(s) sans offre tarifée.');
    const zero=rows.filter(r=>r.offers.length&&r.qty===0);if(zero.length)blockers.push(zero.length+' produit(s) avec quantité nulle.');
    const unknownStock=rows.filter(r=>r.offers.length&&r.qty>0&&r.offers[r.selected].stock===null);if(unknownStock.length)blockers.push(unknownStock.length+' produit(s) dont le stock n’est pas renseigné.');
    const lines=document.createElement('ul');if(blockers.length){blockers.forEach(message=>{const li=document.createElement('li');li.textContent=message;lines.append(li)});const status=document.createElement('strong');status.textContent='Panier incomplet : vérifiez ces points avant de poursuivre.';review.append(status,lines)}else{const status=document.createElement('strong');status.textContent='Les produits sélectionnés ont des prix publiés et des quantités positives.';review.append(status)}
    const delivery=document.createElement('p');delivery.textContent='Étape encore nécessaire : obtenir une estimation de livraison et confirmer l’adresse, les délais et le montant final auprès des vendeurs. Ces informations ne sont pas encore calculées ici.';review.append(delivery);
    const payment=document.createElement('p');payment.textContent='Aucun paiement ni ordre d’achat n’a été déclenché. La validation finale devra afficher le récapitulatif complet et demander un accord explicite.';review.append(payment);
   });
   summary.append(reviewButton,review);list.append(summary)}
  draw();
 }
 function boot(){install();let tries=0;const timer=setInterval(()=>{tries++;install();if($('dropi-family-smart-basket')||tries>=20)clearInterval(timer)},500)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
