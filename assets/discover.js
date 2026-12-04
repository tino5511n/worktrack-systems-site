(() => {
  'use strict';
  const dialog=document.querySelector('.screenshot-dialog');
  if(dialog && typeof dialog.showModal==='function') {
    document.querySelectorAll('[data-lightbox]').forEach(link=>link.addEventListener('click',event=>{
      event.preventDefault();const image=dialog.querySelector('img');image.src=link.href;image.alt=link.querySelector('img').alt;dialog.showModal();
    }));
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  }
  const rail=document.querySelector('.screenshot-rail');
  const controls=document.querySelector('.screenshot-controls');
  if(!rail||!controls)return;
  controls.hidden=false;
  const buttons=[...controls.querySelectorAll('button')];
  const cards=[...rail.querySelectorAll('.screen-card')];
  buttons.forEach((button,index)=>button.addEventListener('click',()=>{
    const left=cards[index].getBoundingClientRect().left-rail.getBoundingClientRect().left+rail.scrollLeft;
    rail.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  }));
})();
