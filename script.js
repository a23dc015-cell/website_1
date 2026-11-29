const screens=[...document.querySelectorAll('.screen')];let people=3,drinks=0,foods=0,format='Instagram投稿';
function show(id,step){screens.forEach(s=>s.classList.toggle('active',s.id===id));const p=document.querySelectorAll('.progress-step');p.forEach((el,i)=>{el.classList.toggle('current',i===step-1);el.querySelector('span').textContent=i<step-1?'✓':i+1;});}
document.querySelectorAll('[data-people]').forEach(b=>b.addEventListener('click',()=>{people=+b.dataset.people;document.querySelectorAll('[data-people]').forEach(x=>x.classList.toggle('selected',x===b));}));
document.getElementById('peopleNext').onclick=()=>show('menuScreen',2);
document.getElementById('viewMenu').onclick=()=>show('menuOnlyScreen',2);
document.getElementById('photoGuide').onclick=()=>show('orderScreen',3);
document.querySelectorAll('.pills').forEach(g=>g.querySelectorAll('button').forEach(b=>b.onclick=()=>{g.querySelectorAll('button').forEach(x=>x.classList.remove('chosen'));b.classList.add('chosen');if(g.dataset.kind==='drinks')drinks=+b.dataset.value;else foods=+b.dataset.value;}));
document.querySelectorAll('.format').forEach(b=>b.onclick=()=>{document.querySelectorAll('.format').forEach(x=>x.classList.remove('chosen'));b.classList.add('chosen');format=b.dataset.format;});
document.getElementById('toConfirm').onclick=()=>{document.getElementById('summary').innerHTML=`来店人数：${people}人<br>ドリンク：${drinks?drinks+'個':'なし'}<br>フード：${foods?foods+'個':'なし'}<br>写真サイズ：${format}`;show('confirmScreen',4);};
document.getElementById('showIdeas').onclick=()=>{document.getElementById('resultSummary').textContent=`${people}人・ドリンク${drinks}個・フード${foods}個・${format}に合わせた構図例`;show('resultScreen',4);};
document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>show(b.dataset.back,b.dataset.back==='peopleScreen'?1:b.dataset.back==='menuScreen'?2:3));
document.getElementById('restart').onclick=()=>{people=3;drinks=0;foods=0;format='Instagram投稿';show('peopleScreen',1);};
