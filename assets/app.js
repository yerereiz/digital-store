const menu=document.querySelector('.menu');const nav=document.querySelector('header nav');if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});}document.querySelectorAll('#year').forEach(e=>e.textContent=new Date().getFullYear());
const grid=document.getElementById('product-grid');
if(grid && typeof STORE!=='undefined'){
 const search=document.getElementById('search'), category=document.getElementById('category'), empty=document.getElementById('empty');
 const requested=new URLSearchParams(location.search).get('category');
 if(['Template','E-book','Desain'].includes(requested))category.value=requested;
 const rupiah=n=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
 function render(){
  const query=search.value.trim().toLocaleLowerCase('id');
  const filtered=STORE.products.filter(p=>(category.value==='Semua'||p.category===category.value)&&(p.name+' '+p.description).toLocaleLowerCase('id').includes(query));
  grid.replaceChildren();empty.hidden=filtered.length!==0;
  filtered.forEach(p=>{
   const card=document.createElement('article');card.className='product-card';
   const art=document.createElement('div');art.className='product-art '+(p.tone||'violet');
   const fallback=document.createElement('span');fallback.textContent=p.icon||'✦';fallback.className='fallback-icon';art.append(fallback);
   if(p.image && typeof p.image==='string'){
    const photo=document.createElement('img');photo.className='product-photo';photo.alt='Gambar '+p.name;photo.loading='lazy';
    photo.addEventListener('load',()=>{fallback.hidden=true;});
    photo.addEventListener('error',()=>{photo.remove();fallback.hidden=false;});
    photo.src=p.image;art.append(photo);
   }
   const body=document.createElement('div');body.className='product-body';
   const tag=document.createElement('span');tag.className='tag';tag.textContent=p.category;
   const title=document.createElement('h3');title.textContent=p.name;
   const desc=document.createElement('p');desc.textContent=p.description;
   const price=document.createElement('strong');price.className='price';price.textContent=rupiah(p.price);
   const links=document.createElement('div');links.className='shop-links';
   (Array.isArray(p.cta)?p.cta:[]).forEach(button=>{
    if(!button || !String(button.text||'').trim())return;
    const a=document.createElement('a');a.textContent=String(button.text).trim();
    const raw=String(button.url||'').trim();
    // Terima https://domain, http://domain, atau domain/path tanpa protokol.
    // Hanya link web yang diizinkan; javascript:, data:, dan protokol lain ditolak.
    let target='';
    if(raw){
     const candidate=/^https?:\/\//i.test(raw)?raw:(!/^[a-z][a-z0-9+.-]*:/i.test(raw)?'https://'+raw:'');
     try{
      const parsed=new URL(candidate);
      if(['https:','http:'].includes(parsed.protocol) && parsed.hostname.includes('.') && !parsed.username && !parsed.password && !/\s/.test(raw)) target=parsed.href;
     }catch(_e){}
    }
    if(target){a.href=target;a.target='_blank';a.rel='noopener noreferrer';a.classList.add('enabled');}
    else{a.className='disabled';a.title=raw?'URL tidak valid. Gunakan https://domain.com/path':'Link pembelian belum diatur';a.setAttribute('aria-disabled','true');a.tabIndex=-1;}
    links.append(a);
   });
   body.append(tag,title,desc,price,links);card.append(art,body);grid.append(card);
  });
 }
 search.addEventListener('input',render);category.addEventListener('change',render);render();
}
if(typeof STORE!=='undefined'){const emailLink=document.getElementById('email-link');if(emailLink){emailLink.textContent=STORE.email;emailLink.href='mailto:'+STORE.email;}const wa=document.getElementById('wa-link');if(wa){if(/^\d{9,15}$/.test(STORE.whatsapp)){wa.href='https://wa.me/'+STORE.whatsapp;wa.textContent='Chat via WhatsApp';wa.target='_blank';wa.rel='noopener noreferrer';}else{wa.removeAttribute('href');wa.textContent='Nomor belum dikonfigurasi';}}const form=document.getElementById('contact-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const name=document.getElementById('name').value.trim(),email=document.getElementById('email').value.trim(),message=document.getElementById('message').value.trim();if(!name||!message)return;const subject=encodeURIComponent('Pertanyaan dari '+name);const body=encodeURIComponent('Nama: '+name+'\nEmail: '+email+'\n\n'+message);location.href='mailto:'+STORE.email+'?subject='+subject+'&body='+body;});}
