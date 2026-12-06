(function(){
  var saved=null;try{saved=localStorage.getItem('theme')}catch(e){}
  var dark=saved?saved==='dark':true;
  document.documentElement.setAttribute('data-theme',dark?'dark':'light');
  document.addEventListener('DOMContentLoaded',function(){
    var root=document.documentElement,tb=document.getElementById('theme');
    function sync(){var d=root.getAttribute('data-theme')==='dark';tb.textContent=d?'\u2600':'\u263E';tb.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')}
    sync();
    tb.addEventListener('click',function(){var n=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}sync()});
    var mb=document.getElementById('menu'),nav=document.getElementById('nav');
    
    document.getElementById('yr').textContent=new Date().getFullYear();
    var tabs=document.querySelectorAll('[data-tab]');
    tabs.forEach(function(t){t.addEventListener('click',function(){
      tabs.forEach(function(x){x.setAttribute('aria-selected',x===t)});
      document.querySelectorAll('.plans').forEach(function(p){p.classList.toggle('show',p.id===t.dataset.tab)});
    })});
    var cp=document.getElementById('copy');
    if(cp)cp.addEventListener('click',function(){var m='nexora.cyberlab@gmail.com';
      (navigator.clipboard?navigator.clipboard.writeText(m):Promise.reject()).then(function(){cp.textContent='Copied!'},function(){cp.textContent=m});
      setTimeout(function(){cp.textContent='Copy email'},2000)});
    var f=document.getElementById('form');
    if(f)f.addEventListener('submit',function(e){e.preventDefault();
      var b='Name: '+f.name.value+'\nEmail: '+f.email.value+'\nService: '+f.service.value+'\n\n'+f.msg.value;
      location.href='mailto:nexora.cyberlab@gmail.com?subject='+encodeURIComponent('Enquiry from '+f.name.value)+'&body='+encodeURIComponent(b)});
  });
})();
