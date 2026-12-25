    const pts=document.getElementById('ptsRange'), aut=document.getElementById('autRange'), tabs=document.querySelectorAll('.w-tab');
    let mult=1, wallName='Газобетон';
    function calc(){
      const p=+pts.value, a=+aut.value;
      document.getElementById('ptsVal').textContent=p+' шт.';
      document.getElementById('autVal').textContent=a+' модулей';
      const sum=Math.round((p*650*mult)+(a*600));
      document.getElementById('finalPrice').textContent=sum.toLocaleString('ru-RU')+' ₽';
      document.getElementById('calcBreakdown').textContent=`${p} точек + ${a} модулей • ${wallName}`;
    }
    pts.addEventListener('input',calc); aut.addEventListener('input',calc);
    tabs.forEach(t=>t.addEventListener('click',()=>{tabs.forEach(x=>x.classList.remove('active'));t.classList.add('active');mult=+t.dataset.mult;wallName=t.textContent.split(' (')[0];calc();}));
    function sendCalcToOrder(){ document.getElementById('orderText').value='Расчёт с сайта: '+document.getElementById('finalPrice').textContent+' ('+document.getElementById('calcBreakdown').textContent+')'; document.getElementById('order').scrollIntoView({behavior:'smooth'}); }
    document.getElementById('orderForm').addEventListener('submit',e=>{e.preventDefault();document.getElementById('okMsg').style.display='block';e.target.reset();});
    calc();
