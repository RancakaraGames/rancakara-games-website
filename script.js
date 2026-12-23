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

/* Keep the visitor's theme choice across pages and visits. */
const themeToggle=document.querySelector('.theme-toggle');
const root=document.documentElement;
const themeMeta=document.querySelector('meta[name="theme-color"]');

const applyTheme=theme=>{
  const selected=theme==='light'?'light':'dark';
  root.dataset.theme=selected;
  if(themeMeta) themeMeta.setAttribute('content',selected==='light'?'#f3f1ed':'#090909');
  if(themeToggle){
    const lightMode=selected==='light';
    themeToggle.setAttribute('aria-pressed',String(lightMode));
    themeToggle.setAttribute('aria-label',lightMode?'Switch to dark mode':'Switch to light mode');
    themeToggle.innerHTML=lightMode
      ? '<span class="theme-toggle-icon" aria-hidden="true">☾</span><span>DARK MODE</span>'
      : '<span class="theme-toggle-icon" aria-hidden="true">☼</span><span>LIGHT MODE</span>';
  }
};

let savedTheme='dark';
try{savedTheme=localStorage.getItem('rancakara-theme')||'dark';}catch(error){}
applyTheme(savedTheme);

if(themeToggle){
  themeToggle.addEventListener('click',()=>{
    const nextTheme=root.dataset.theme==='light'?'dark':'light';
    applyTheme(nextTheme);
    try{localStorage.setItem('rancakara-theme',nextTheme);}catch(error){}
  });
}
