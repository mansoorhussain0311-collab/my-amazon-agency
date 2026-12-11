// Mentorship: choose a package -> invoice -> WhatsApp
(function(){
  const cards=[...document.querySelectorAll('.cards>[data-plan]')];
  if(!cards.length)return;
  const box=document.createElement('div');
  cards[0].parentElement.id='plans';
  cards[0].parentElement.after(box);
  document.querySelector('#app .btn').href='#plans';
  const pkr=n=>'PKR '+Number(n).toLocaleString('en-US');
  const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');

  function choose(card){
    cards.forEach(c=>c.classList.toggle('picked',c===card));
    const {plan,fee,reg}=card.dataset;
    box.innerHTML=`<h3>${plan}: ${pkr(fee)}</h3><form id="buy">
      <label>Full name<input name="name" required></label>
      <label>WhatsApp number<input name="phone" type="tel" required></label>
      <label>Email<input name="email" type="email" required></label>
      <button class="btn">Create invoice</button></form><div id="out"></div>`;
    box.querySelector('form').onsubmit=e=>{e.preventDefault();make(Object.fromEntries(new FormData(e.target)),plan,+fee,+reg||+fee)};
    box.scrollIntoView({behavior:'smooth'});
  }

  function make(u,plan,fee,reg){
    const now=new Date(), no='SZ-INV-'+now.getTime().toString(36).toUpperCase();
    const date=now.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
    const rows=[['Regular fee',pkr(reg)],['Discount',pkr(reg-fee)],['Total payable',pkr(fee)]];
    const text=['*SCALEZONE INVOICE*','Invoice: '+no,'Date: '+date,'','Name: '+u.name,'WhatsApp: '+u.phone,'Email: '+u.email,'','Program: '+plan,...rows.map(r=>r.join(': ')),'Status: Unpaid'].join('\n');
    const out=document.getElementById('out');
    out.innerHTML=`<div id="invoice"><h2>SCALEZONE</h2><p>Invoice <b>${no}</b><br>${date}</p>
      <p><b>Bill to:</b> ${esc(u.name)}<br>${esc(u.phone)}<br>${esc(u.email)}</p>
      <table><tr><th>Program</th><td>${plan}</td></tr>${rows.map(([a,b])=>`<tr><th>${a}</th><td>${b}</td></tr>`).join('')}<tr><th>Status</th><td>Unpaid</td></tr></table>
      <p>scalezonellc.com | WhatsApp +92 331 9837613</p></div>
      <a class="btn" target="_blank" rel="noopener" href="https://wa.me/923319837613?text=${encodeURIComponent(text)}">Send on WhatsApp</a>
      <button class="btn" type="button" id="print">Print / Save PDF</button>`;
    document.getElementById('print').onclick=()=>window.print();
    out.scrollIntoView({behavior:'smooth'});
  }

  cards.forEach(c=>{
    c.tabIndex=0;c.setAttribute('role','button');
    c.insertAdjacentHTML('beforeend','<span class="pick">Select this plan</span>');
    c.onclick=()=>choose(c);
    c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(c)}};
  });
})();
