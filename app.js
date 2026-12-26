const input=document.querySelector('input'), nav=document.querySelector('nav');
const cards=[...document.querySelectorAll('article')];
const statusBox=document.querySelector('#status');
let type='0', timer;
const clean=s=>s.normalize('NFKD').replace(/[\u0640\u064b-\u065f]/g,'').replace(/ة/g,'ه').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\s/g,'');
function filter(){
 const q=clean(input.value);
 for(const card of cards)card.hidden=(type!=='0'&&type!==card.dataset.type)||!clean(card.textContent).includes(q);
 document.querySelector('#empty').hidden=cards.some(c=>!c.hidden);
}
input.oninput=filter;
nav.hidden=false;
nav.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 type=b.dataset.type;
 for(const el of nav.children)el.setAttribute('aria-pressed',el===b);
 filter();
};
for(const btn of document.querySelectorAll('.row button')){
 btn.hidden=false;
 btn.onclick=async()=>{
  const number=btn.parentNode.querySelector('bdi');
  const range=document.createRange(),selection=window.getSelection();
  const select=()=>{range.selectNodeContents(number);selection.removeAllRanges();selection.addRange(range)};
  let ok=false;
  try{await navigator.clipboard.writeText(number.textContent);ok=true}
  catch{select();try{ok=document.execCommand('copy')}catch{}if(ok)selection.removeAllRanges()}
  clearTimeout(timer);
  statusBox.textContent=ok?'تم نسخ الرقم '+number.textContent:'اضغط مطولًا على الرقم لنسخه';
  timer=setTimeout(()=>statusBox.textContent='',2300);
 };
}
