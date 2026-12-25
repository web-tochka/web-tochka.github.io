    let baseTitle='Маникюр + выравнивание + гель-лак', basePrice=2200, timeSlot='Завтра • 11:00';
    document.querySelectorAll('#baseChoices .choice').forEach(el=>el.addEventListener('click',()=>{
      document.querySelectorAll('#baseChoices .choice').forEach(x=>x.classList.remove('selected'));
      el.classList.add('selected'); baseTitle=el.dataset.title; basePrice=+el.dataset.price;
      document.getElementById('s1Price').textContent=basePrice.toLocaleString('ru-RU')+' ₽';
    }));
    document.querySelectorAll('#extraChoices .choice').forEach(el=>el.addEventListener('click',()=>el.classList.toggle('selected')));
    document.querySelectorAll('#timeChips .t-chip').forEach(el=>el.addEventListener('click',()=>{
      document.querySelectorAll('#timeChips .t-chip').forEach(x=>x.classList.remove('selected'));
      el.classList.add('selected'); timeSlot=el.textContent; updateSummary();
    }));
    function updateSummary(){
      let total=basePrice, extras=[];
      document.querySelectorAll('#extraChoices .choice.selected').forEach(x=>{total+=+x.dataset.price;extras.push(x.dataset.title);});
      document.getElementById('summaryText').innerHTML=`<b>Ваш визит:</b> ${baseTitle}${extras.length?' + '+extras.join(', '):''}<br><b>Время:</b> ${timeSlot} • <b>Итого: ${total.toLocaleString('ru-RU')} ₽</b>`;
    }
    function goStep(n){
      document.querySelectorAll('.step-pane').forEach(p=>p.classList.remove('active'));
      document.getElementById('step'+n).classList.add('active');
      [1,2,3].forEach(i=>document.getElementById('dot'+i).classList.toggle('active',i<=n));
      if(n===3) updateSummary();
    }
    document.getElementById('nailForm').addEventListener('submit',e=>{e.preventDefault();document.getElementById('okNail').style.display='block';e.target.reset();});
