'use strict';
const PUBLIC=false;
const get=id=>document.getElementById(id);
const pairs=['AA','AB','AC','BB','BC','CC'];
const gcd=(a,b)=>b?gcd(b,a%b):a;
function fraction(a,b){
  const g=gcd(a,b);
  return g===b?String(a/b):a/g+'/'+(b/g);
}
function update(){
  const c=Number(get('c').value);
  get('weight').textContent=c;
  const weights=[1,4,2*c,4,4*c,c*c].map(x=>x*x);
  const total=weights.reduce((a,b)=>a+b,0);
  get('bars').replaceChildren(...pairs.map((pair,i)=>{
    const row=document.createElement('div');
    row.className='row';
    row.innerHTML=pair+'<div class="track"><div class="fill"></div></div><span>'+weights[i]+'</span>';
    row.querySelector('.fill').style.width=100*weights[i]/total+'%';
    return row;
  }));
  const means=['A','B','C'].map(letter=>fraction(weights.reduce((s,v,i)=>
    s+v*Array.from(pairs[i]).filter(x=>x===letter).length,0),total));
  get('stats').textContent='Agreement probability '+total+'/'+(3+c)**4+
    '. Given agreement, the mean counts in either batch are '+means.join(', ')+' for A, B and C.';
}
get('c').addEventListener('input',update);
update();
if (PUBLIC) {
  try {
    const theme = parent.document.documentElement.dataset.theme;
    if (theme) document.documentElement.dataset.theme = theme;
  } catch {
    // An embedded standalone figure can have a cross-origin parent.
  }
  document.getElementById('proof').href = '../../read/#proof-lem:agreement';
  if (new URLSearchParams(location.search).has('embed')) {
    document.body.classList.add('embed');
    new ResizeObserver(() => parent.postMessage(
      {plateHeight: document.body.offsetHeight}, location.origin
    )).observe(document.querySelector('main'));
  }
}
