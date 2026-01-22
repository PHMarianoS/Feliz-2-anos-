document.querySelectorAll('textarea').forEach(t=>{
const k=t.dataset.save;
t.value=localStorage.getItem(k)||'';
t.addEventListener('input',()=>localStorage.setItem(k,t.value));
});