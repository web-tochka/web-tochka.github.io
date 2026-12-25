    let mult=1, base=1500, carName='Легковой (12V)', issueName='Сел аккумулятор (Прикурить)';
    function updAuto(){
      const res=Math.round((base*mult)/100)*100;
      document.getElementById('autoPrice').textContent=res.toLocaleString('ru-RU')+' ₽';
    }
    document.querySelectorAll('#carTabs .seg').forEach(t=>t.addEventListener('click',()=>{
      document.querySelectorAll('#carTabs .seg').forEach(x=>x.classList.remove('active'));
      t.classList.add('active'); mult=+t.dataset.mult; carName=t.textContent; updAuto();
    }));
    document.querySelectorAll('#issueGrid .issue').forEach(el=>el.addEventListener('click',()=>{
      document.querySelectorAll('#issueGrid .issue').forEach(x=>x.classList.remove('active'));
      el.classList.add('active'); base=+el.dataset.base; issueName=el.querySelector('strong').textContent; updAuto();
    }));
    function fillAutoOrder(){
      document.getElementById('autoTask').value=`Транспорт: ${carName} | Задача: ${issueName} | Расчёт: ${document.getElementById('autoPrice').textContent} | Адрес: `;
      document.getElementById('order').scrollIntoView({behavior:'smooth'});
    }
    document.getElementById('autoForm').addEventListener('submit',e=>{e.preventDefault();document.getElementById('okAuto').style.display='block';e.target.reset();});
