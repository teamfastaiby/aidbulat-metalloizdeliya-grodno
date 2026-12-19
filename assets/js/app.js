(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* меню на телефоне */
  var bg=$('.bg'), nav=$('.nav');
  if(bg&&nav){
    bg.addEventListener('click',function(){
      var open=nav.classList.toggle('mopen');
      bg.setAttribute('aria-expanded',open?'true':'false');
    });
    $$('.nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('mopen');bg.setAttribute('aria-expanded','false');});});
  }

  /* появление блоков */
  var rv=$$('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){
      en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    rv.forEach(function(el){io.observe(el);});
  }else{rv.forEach(function(el){el.classList.add('in');});}

  /* FAQ */
  $$('.faq__i').forEach(function(it){
    var q=$('.faq__q',it), a=$('.faq__a',it);
    if(!q||!a) return;
    q.addEventListener('click',function(){
      var open=it.classList.toggle('on');
      a.style.maxHeight=open?(a.scrollHeight+8)+'px':'0px';
      q.setAttribute('aria-expanded',open?'true':'false');
    });
  });

  /* фильтр каталога */
  var filt=$('.filt');
  if(filt){
    var cards=$$('.card[data-cat]');
    $$('button',filt).forEach(function(b){
      b.addEventListener('click',function(){
        $$('button',filt).forEach(function(x){x.classList.remove('on');});
        b.classList.add('on');
        var k=b.getAttribute('data-f');
        cards.forEach(function(c){
          var show=(k==='all'||c.getAttribute('data-cat')===k);
          c.style.display=show?'':'none';
        });
      });
    });
  }

  /* сборка заявки */
  var pick=$('#pick');
  if(pick){
    var out=$('#pickRes'), cnt=$('#pickCnt'), copyBtn=$('#pickCopy');
    function list(){return $$('input:checked',pick).map(function(i){return i.value;});}
    function render(){
      var v=list();
      cnt.textContent=v.length?v.length:'0';
      out.innerHTML=v.length
        ? '<b>Вы выбрали:</b><br>'+v.map(function(x,i){return (i+1)+'. '+x;}).join('<br>')+'<br><span style="color:#9B968F">Размеры, конфигурацию и стоимость обсудим по телефону.</span>'
        : 'Отметьте, что нужно изготовить. Список можно продиктовать по телефону или скопировать и отправить.';
    }
    $$('input',pick).forEach(function(i){i.addEventListener('change',render);});
    render();
    if(copyBtn){
      copyBtn.addEventListener('click',function(){
        var v=list();
        if(!v.length){out.innerHTML='Сначала отметьте изделия в списке.';return;}
        var txt='Заявка — ООО АИДБУЛАТ, металлоизделия: '+v.join(', ')+'.';
        var done=function(){copyBtn.textContent='Скопировано';setTimeout(function(){copyBtn.textContent='Скопировать список';},1800);};
        if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,function(){fallback(txt,done);});}
        else{fallback(txt,done);}
      });
    }
    function fallback(txt,cb){
      var t=document.createElement('textarea');t.value=txt;document.body.appendChild(t);t.select();
      try{document.execCommand('copy');cb();}catch(e){}
      document.body.removeChild(t);
    }
  }
})();
