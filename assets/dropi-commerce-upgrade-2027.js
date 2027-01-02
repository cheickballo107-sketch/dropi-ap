(()=>{'use strict';
if(window.__dropiCommerceUpgrade2027)return;window.__dropiCommerceUpgrade2027=true;
const $=id=>document.getElementById(id);
const catalog=[
['Mangue','Fruits','kg'],['Banane douce','Fruits','kg'],['Banane plantain','Fruits','kg'],['Orange','Fruits','kg'],['Ananas','Fruits','pièce'],['Papaye','Fruits','pièce'],['Avocat','Fruits','pièce'],['Citron','Fruits','kg'],['Pomme','Fruits','kg'],['Pastèque','Fruits','pièce'],
['Tomate','Légumes','kg'],['Oignon','Légumes','kg'],['Piment','Légumes','kg'],['Carotte','Légumes','kg'],['Chou','Légumes','pièce'],['Aubergine','Légumes','kg'],['Gombo','Légumes','kg'],['Concombre','Légumes','kg'],
['Igname','Vivriers','kg'],['Manioc','Vivriers','kg'],['Attiéké','Vivriers','kg'],['Placali','Vivriers','kg'],['Pomme de terre','Vivriers','kg'],['Patate douce','Vivriers','kg'],['Riz local','Vivriers','kg'],['Maïs','Vivriers','kg'],['Haricot','Vivriers','kg'],['Arachide','Vivriers','kg'],
['Huile de palme','Épicerie','litre'],['Huile végétale','Épicerie','litre'],['Riz','Épicerie','sac'],['Sucre','Épicerie','kg'],['Farine','Épicerie','kg'],['Pâtes alimentaires','Épicerie','paquet'],['Lait','Épicerie','litre'],['Sel','Épicerie','paquet'],['Café','Épicerie','paquet'],['Thé','Épicerie','boîte'],
['Eau minérale','Boissons','bouteille'],['Jus de fruits','Boissons','bouteille'],['Savon','Hygiène','unité'],['Dentifrice','Hygiène','tube'],['Papier toilette','Hygiène','paquet'],['Lessive','Entretien','paquet'],['Liquide vaisselle','Entretien','bouteille'],['Eau de javel','Entretien','litre'],
['Poulet','Boucherie & poissonnerie','kg'],['Poisson frais','Boucherie & poissonnerie','kg'],['Viande de bœuf','Boucherie & poissonnerie','kg'],['Œufs','Boucherie & poissonnerie','plateau']
];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function installMarket(){
 const view=$('view-marketplace');if(!view||$('dropi-rayons-2027'))return;
 const section=document.createElement('section');section.id='dropi-rayons-2027';section.className='dropi-rayons';
 section.innerHTML='<div class="dropi-rayons-head"><div><span class="dropi-rayons-kicker">DROPI · ACHAT SIMPLIFIÉ</span><h2>Explorez par rayon</h2><p>Accédez rapidement aux familles de produits. Les résultats affichés restent ceux réellement publiés par les vendeurs.</p></div><span class="dropi-rayons-count">6 univers</span></div><div class="dropi-rayons-grid">'+[
 ['Fruits & légumes','Mangues, bananes, tomates, oignons…','mangue'],
 ['Vivriers & produits locaux','Igname, manioc, attiéké, placali…','attiéké'],
 ['Épicerie','Riz, huiles, farine, pâtes…','riz'],
 ['Boissons','Eau, jus et boissons…','boisson'],
 ['Hygiène & entretien','Savon, lessive, dentifrice…','savon'],
 ['Maison & quotidien','Articles utiles pour la maison…','maison']
 ].map((x,i)=>'<button type="button" class="dropi-rayon-card" data-dropi-query="'+esc(x[2])+'"><span>0'+(i+1)+'</span><b>'+esc(x[0])+'</b><small>'+esc(x[1])+'</small><i aria-hidden="true">Explorer →</i></button>').join('')+'</div><p class="dropi-rayons-foot">Les prix, quantités disponibles et qualités sont confirmés par chaque vendeur au moment de la publication.</p>';
 const controls=$('dropiCatalogControls');(controls||view.querySelector('.section-head'))?.insertAdjacentElement('afterend',section);
 section.addEventListener('click',e=>{const b=e.target.closest('[data-dropi-query]');if(!b)return;const input=$('search');if(input){input.value=b.dataset.dropiQuery;input.dispatchEvent(new Event('input',{bubbles:true}));}else if(typeof applySearch==='function')applySearch();});
}
function installAdmin(){
 const host=$('adminOps');if(!host||$('dropi-admin-reference-catalog'))return;
 const section=document.createElement('section');section.id='dropi-admin-reference-catalog';section.className='dropi-admin-reference';
 const groups=[...new Set(catalog.map(x=>x[1]))];
 section.innerHTML='<div class="dropi-admin-ref-head"><div><span class="dropi-rayons-kicker">DROPI · BASE DE RÉFÉRENCE</span><h2>Catalogue de départ du supermarché</h2><p>Une liste de produits courants à utiliser pour préparer les fiches. Elle ne crée aucun stock, aucun prix et aucune annonce publique.</p></div><div class="dropi-admin-ref-actions"><button type="button" class="btn orange" id="dropiExportReference">Télécharger le catalogue CSV</button><button type="button" class="btn ghost" id="dropiCopyReference">Copier la liste</button></div></div><div class="dropi-admin-ref-stats"><b>'+catalog.length+' références</b><span>'+groups.length+' rayons</span><span>Prix et stocks à renseigner par l’administration ou les vendeurs</span></div><div class="dropi-admin-ref-grid">'+groups.map(g=>'<article><h3>'+esc(g)+'</h3><ul>'+catalog.filter(x=>x[1]===g).map(x=>'<li><span>'+esc(x[0])+'</span><small>'+esc(x[2])+'</small></li>').join('')+'</ul></article>').join('')+'</div><p class="dropi-admin-ref-note">Avant toute mise en vente : vérifier le conditionnement, la qualité, l’origine, le prix réel et le stock disponible.</p>';
 host.append(section);
 $('dropiExportReference').addEventListener('click',()=>{const rows=[['Produit','Rayon','Unité de vente','Prix FCFA','Stock','Statut'],...catalog.map(x=>[x[0],x[1],x[2],'','','À compléter'])];const csv='\ufeff'+rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(';')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='DROPI_catalogue_reference_supermarche.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1200);});
 $('dropiCopyReference').addEventListener('click',async()=>{const txt=catalog.map(x=>x.join(' | ')).join('\n');const b=$('dropiCopyReference');try{await navigator.clipboard.writeText(txt);b.textContent='Liste copiée';}catch(e){b.textContent='Copie indisponible';}});
}
function addStyles(){if($('dropi-commerce-upgrade-styles'))return;const s=document.createElement('style');s.id='dropi-commerce-upgrade-styles';s.textContent=`
.dropi-rayons{margin:18px 0 22px;padding:clamp(16px,2.5vw,24px);border:1px solid #e8e9e4;border-radius:20px;background:linear-gradient(135deg,#fff,#f7f8f4)}
.dropi-rayons-head,.dropi-admin-ref-head{display:flex;align-items:flex-end;justify-content:space-between;gap:18px}
.dropi-rayons-kicker{font-size:9px;font-weight:900;letter-spacing:1.5px;color:#b65d37}
.dropi-rayons h2,.dropi-admin-reference h2{margin:6px 0;color:#183b30;font-size:clamp(21px,3vw,28px);letter-spacing:-.7px}
.dropi-rayons-head p,.dropi-admin-ref-head p{max-width:650px;margin:0;color:#69736c;font-size:12px;line-height:1.65}
.dropi-rayons-count{padding:8px 11px;border-radius:99px;background:#edf2ed;color:#315b46;font-size:10px;font-weight:850;white-space:nowrap}
.dropi-rayons-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:17px}
.dropi-rayon-card{display:flex;min-height:132px;flex-direction:column;align-items:flex-start;gap:6px;padding:15px;border:1px solid #e8e9e4;border-radius:14px;background:#fff;text-align:left;transition:transform .18s,border-color .18s,box-shadow .18s}
.dropi-rayon-card:hover{transform:translateY(-2px);border-color:#e8b89e;box-shadow:0 10px 24px #243b2d12}
.dropi-rayon-card>span{color:#b65d37;font-size:9px;font-weight:900;letter-spacing:1px}
.dropi-rayon-card b{color:#203c30;font-size:15px}
.dropi-rayon-card small{color:#6f776f;font-size:10px;line-height:1.45}
.dropi-rayon-card i{margin-top:auto;color:#b65d37;font-size:10px;font-style:normal;font-weight:850}
.dropi-rayons-foot,.dropi-admin-ref-note{margin:12px 0 0;color:#747b74;font-size:10px;line-height:1.6}
.dropi-admin-reference{margin-top:22px;padding:clamp(16px,2.5vw,24px);border:1px solid #e7e5dc;border-radius:18px;background:#fff}
.dropi-admin-ref-actions{display:flex;flex-wrap:wrap;gap:8px}
.dropi-admin-ref-stats{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}
.dropi-admin-ref-stats>*{padding:8px 11px;border-radius:9px;background:#f5f6f2;color:#536057;font-size:10px}
.dropi-admin-ref-stats b{color:#244b38}
.dropi-admin-ref-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.dropi-admin-ref-grid article{padding:13px;border:1px solid #eceee8;border-radius:12px;background:#fbfcfa}
.dropi-admin-ref-grid h3{margin:0 0 8px;color:#244b38;font-size:13px}
.dropi-admin-ref-grid ul{display:grid;gap:6px;margin:0;padding:0;list-style:none}
.dropi-admin-ref-grid li{display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid #eceee8;color:#4c574f;font-size:10px}
.dropi-admin-ref-grid li small{color:#9a684b;white-space:nowrap}
@media(max-width:720px){.dropi-rayons-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.dropi-admin-ref-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.dropi-rayons-head,.dropi-admin-ref-head{align-items:flex-start;flex-direction:column}}
@media(max-width:420px){.dropi-rayons-grid,.dropi-admin-ref-grid{grid-template-columns:1fr}.dropi-rayon-card{min-height:112px}.dropi-admin-ref-actions{width:100%}.dropi-admin-ref-actions button{flex:1}}
`;document.head.append(s)}
function boot(){addStyles();installMarket();installAdmin();let n=0;const timer=setInterval(()=>{n++;installMarket();installAdmin();if(( $('dropi-rayons-2027')&&$('dropi-admin-reference-catalog'))||n>40)clearInterval(timer)},500)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
