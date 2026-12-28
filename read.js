const root=document.documentElement;
let size=21;
for(const b of document.querySelectorAll('button')) b.onclick=()=>{
 switch(b.id){
 case 'theme':
 root.dataset.tone=({night:'paper',paper:'sepia',sepia:'night'})[root.dataset.tone||'paper'];break;
 case 'space':root.style.setProperty('--leading',root.style.getPropertyValue('--leading')==='2'?'1.76':'2');break;
 default:size=Math.min(30,Math.max(16,size+(b.id==='larger'?2:-2)));root.style.setProperty('--size',size+'px');
 }
};
const search=document.querySelector('input');
if(search) search.oninput=()=>{
 let shown=0;
 for(const a of document.querySelectorAll('.entry')){
 a.hidden=!(a.textContent+' '+a.dataset.text).toLowerCase().includes(search.value.trim().toLowerCase());
 if(!a.hidden)shown++;
 }
 document.querySelector('output').textContent=shown?'':'No matches.';
};
