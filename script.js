const button=document.querySelector('.menu');
const nav=document.querySelector('.header nav');

if(button&&nav){
  const closeMenu=()=>{
    nav.classList.remove('open');
    button.setAttribute('aria-expanded','false');
  };

  button.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    button.setAttribute('aria-expanded',String(open));
  });

  nav.querySelectorAll('a').forEach(link=>{
    link.addEventListener('click',closeMenu);
  });

  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&nav.classList.contains('open')){
      closeMenu();
      button.focus();
    }
  });

  document.addEventListener('click',event=>{
    if(nav.classList.contains('open')&&!nav.contains(event.target)&&!button.contains(event.target)){
      closeMenu();
    }
  });
}
