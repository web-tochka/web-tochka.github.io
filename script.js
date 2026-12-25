  (function(){
    var scr=0, base=49, per=49, cap=499;
    var totalEl=document.getElementById('total');
    var noteEl=document.getElementById('total-note');
    var scEl=document.getElementById('scr-count');
    var buildField=document.getElementById('build-field');
    function calc(){
      var mods=document.querySelectorAll('[data-mod]:checked');
      var sum=base+scr*per+mods.length*per;
      if(sum>cap) sum=cap;
      totalEl.textContent=sum+' ₽';
      noteEl.textContent=(sum>=cap)?'Достигнут потолок сборки':'Без домена и хостинга';
      var names=['Базовый сайт (49 ₽)'];
      if(scr>0) names.push('Доп. экраны: '+scr+' × 49 ₽');
      mods.forEach(function(m){names.push(m.parentElement.textContent.trim()+' (49 ₽)');});
      buildField.value=names.join('; ')+'. Итого: '+sum+' ₽';
    }
    document.querySelectorAll('[data-act]').forEach(function(b){
      b.addEventListener('click',function(){
        var a=b.getAttribute('data-act');
        if(a==='scr+' && scr<3) scr++;
        if(a==='scr-' && scr>0) scr--;
        scEl.textContent=scr; calc();
      });
    });
    document
.querySelectorAll('[data-mod]').forEach(function(c){c.addEventListener('change',calc);});
    calc();
    var form=document.getElementById('order-form');
    form.addEventListener('submit',function(e){
      e.preventDefault();
      document.getElementById('o-note').textContent='Заявка принята. Отвечу в течение дня — предоплата не нужна.';
      form.reset(); calc();
    });
  })();
