const serviceData = {
            'llc': {
                title: 'LLC & Business Formation',
                desc: 'Professional business registration for Amazon sellers.',
                features: ['US LLC Formation (Texas, Wyoming)', 'UK LTD Registration', 'UAE Freezone Business Setup'],
                benefits: ['Tax Protection', 'Verified Business Identity', 'Global Bank Access']
            },
            'management': {
                title: 'Full Account Management',
                desc: 'End-to-end handling of your Amazon store.',
                features: ['Daily Ops Monitoring', 'Inventory Management', 'PPC Optimization'],
                benefits: ['Passive Income', 'Expert Decisions', 'Health Security']
            },
            'mentorship': {
                title: '1-on-1 Mentorship',
                desc: 'Personalized training to make you an Amazon expert.',
                features: ['Live Zoom Sessions', 'Real-case Analysis', 'Lifetime Community Access'],
                benefits: ['Avoid Mistakes', 'Direct Feedback', 'Accelerated Learning']
            },
            'hunting': {
                title: 'Product Hunting',
                desc: 'Finding high-demand, low-competition products.',
                features: ['Helium10 & Jungle Scout', 'Competitor Research', 'Profit Calculation'],
                benefits: ['High Success Rate', 'Reduced Risk', 'Scalable Ideas']
            },
            'approval': {
                title: 'Brand Approval',
                desc: 'Unlock restricted brands and categories.',
                features: ['Soft/Hard Approvals', 'Invoice Verification', 'Wholesale Distributor Links'],
                benefits: ['Access Top Brands', 'High Velocity', 'Market Authority']
            },
            'pl': {
                title: 'Private Label',
                desc: 'Create and launch your own brand.',
                features: ['Sourcing', 'EBC/A+ Content', 'Launch & Rank Strategy'],
                benefits: ['Asset Valuation', 'Zero Competition', 'Brand Control']
            },
            'reinstate': {
                title: 'Account Reinstate',
                desc: 'Recovering suspended Amazon accounts.',
                features: ['Appeal Writing', 'Plan of Action (POA)', 'Document Verification'],
                benefits: ['Quick Recovery', 'Expert Guidance', 'Account Safety']
            },
            'creation': {
                title: 'Account Creation',
                desc: 'Professional Amazon seller account setup.',
                features: ['Identity Verification', 'Marketplace Selection', 'Billing Setup'],
                benefits: ['Error-free Setup', 'Fast Approval', 'Global Expansion']
            }
        };

        
const $=id=>document.getElementById(id);
const menu=$('menu'), service=$('service');
$('open').onclick=()=>menu.showModal();
$('close').onclick=()=>menu.close();
menu.querySelectorAll('nav a').forEach(a=>a.onclick=()=>menu.close());
function openModal(id){
  const d=serviceData[id], list=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
  $('body').innerHTML=`<h2>${d.title}</h2><p>${d.desc}</p><h4>Scope of Work</h4>${list(d.features)}<h4>Key Benefits</h4>${list(d.benefits)}`;
  service.showModal();
}
$('shut').onclick=()=>service.close();
service.onclick=e=>{if(e.target===service)service.close()};

function calc(){
  const n=id=>Math.max(0,+$(id).value||0);
  const p=n('price'), profit=p*(1-(n('ref')+n('ads'))/100)-n('cost')-n('ship')-n('fba');
  $('profit').textContent=new Intl.NumberFormat('en',{style:'currency',currency:$('market').value}).format(profit);
  $('margin').textContent=p?(profit/p*100).toFixed(1)+'% margin':'';
}
$('calculator').oninput=calc; calc();

const paths={'Private label':['Validate demand and margin','Sample with suppliers','Check trademark and compliance','Build brand and listing','Ship to FBA and launch with PPC'],
'Wholesale':['Set up the business and seller account','Filter products and check restrictions','Contact brands and distributors','Place a small test order','Reorder winners and pitch exclusivity'],
'Learn first':['Study fees and business models','Practise product analysis','Choose one model','Review your plan with a mentor']};
Object.keys(paths).forEach(k=>$('path').add(new Option(k)));
function roadmap(){
  const k=$('path').value, s=$('started').checked&&k!=='Learn first'?paths[k].slice(1):paths[k];
  $('steps').innerHTML=s.map(x=>'<li>'+x+'</li>').join('');
}
$('path').onchange=$('started').onchange=roadmap; roadmap();

Object.values(serviceData).forEach(s=>$('need').add(new Option(s.title)));
$('enquiry').onsubmit=e=>{e.preventDefault();
  const t=`Hello ScaleZone, I'm ${$('name').value}. I'm interested in ${$('need').value}.`;
  window.open('https://wa.me/923319837613?text='+encodeURIComponent(t),'_blank');
};

// Scroll par content ubharta hai
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{threshold:.15});
document.querySelectorAll('.stage,.reveal,#about h2,.circle-item,.s-card,figure,#proof h3,#contact form').forEach(el=>{if(!el.matches('.stage'))el.classList.add('reveal');io.observe(el)});

// Case studies: lagatar chalti screenshots + zoom
const zoom=$('zoom');
document.querySelectorAll('.track').forEach(t=>t.innerHTML+=t.innerHTML);
$('proof').onclick=e=>{const b=e.target.closest('.shot');if(!b)return;zoom.querySelector('img').src=b.firstElementChild.src;zoom.showModal()};
zoom.onclick=()=>zoom.close();

// 3D scroll story: har step ki apni animation
(function(){
  if(!window.THREE)return;
  const T=THREE, cv=$('scene'); let r;
  try{r=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true})}catch(e){return}
  const scene=new T.Scene(), cam=new T.PerspectiveCamera(45,1,.1,100); cam.position.z=6.5;
  const sun=new T.DirectionalLight(0xffffff,.8); sun.position.set(4,5,5); scene.add(sun,new T.AmbientLight(0xffffff,.6));
  const O=0xff9900, I=0xf5f1e8, B=0x35557c, K=0xb89a70, D=0x16304f;
  const std=c=>new T.MeshStandardMaterial({color:c,roughness:.4,metalness:.2});
  const mesh=(g,c,x=0,y=0,z=0)=>{const m=new T.Mesh(g,std(c));m.position.set(x,y,z);return m};
  const box=(w,h,d,c,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),c,x,y,z);
  const cyl=(a,b,h,c,x,y,z)=>mesh(new T.CylinderGeometry(a,b,h,32),c,x,y,z);
  const ball=(n,c,x,y,z)=>mesh(new T.SphereGeometry(n,24,18),c,x,y,z);
  const ring=(n,w,c,x,y,z)=>mesh(new T.TorusGeometry(n,w,10,64),c,x,y,z);
  const G=(...c)=>{const g=new T.Group();if(c.length)g.add(...c);return g};
  const each=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const bottle=()=>G(cyl(.35,.35,.9,I),cyl(.18,.18,.2,D,0,.55));
  // har scene ke gird: ghoomta platform + udte hue parcels
  const scenes=[], add=(g,update)=>{
    const floor=G(ring(2.3,.015,O),ring(1.75,.01,B)); floor.rotation.x=Math.PI/2.15; floor.position.y=-1.75;
    const bits=each(14,i=>{
      const m=i%3?ball(.05+(i%2)*.03,i%2?O:I):box(.2,.2,.2,i%2?K:O);
      m.userData={x:(i%2?1:-1)*(2+(i*7%5)*.2),y:(i*5%9)*.45-1.6}; return m});
    const root=G(g,floor,...bits); root.visible=false; scene.add(root);
    scenes.push({g:root,update,floor,bits});
  };

  // 0 Idea: bulb
  const rays=G(...each(8,i=>{const a=i*Math.PI/4,m=box(.08,.45,.08,O,Math.sin(a)*1.5,Math.cos(a)*1.5+.3);m.rotation.z=-a;return m}));
  add(G(ball(.9,O,0,.3),cyl(.45,.38,.6,I,0,-.75),cyl(.25,.25,.2,D,0,-1.15),rays),
    t=>rays.scale.setScalar(1+Math.sin(t*3)*.05));

  // 1 Research: chart + magnifying glass
  const bars=each(5,i=>box(.45,1,.45,i===3?O:B,i*.65-1.3,0));
  const glass=G(ring(.65,.09,I),box(.14,.9,.14,I,.65,-.7)); glass.children[1].rotation.z=.75;
  add(G(...bars,glass),t=>{
    bars.forEach((b,i)=>{const h=[.8,1.3,1,2.3,1.5][i];b.scale.y=h;b.position.y=h/2-1.3});
    glass.position.set(Math.sin(t)*1.4,.4+Math.cos(t*2)*.2,.8)});

  // 2 Sourcing: suppliers compare, aik select
  const crates=each(3,i=>G(box(.9,.9,.9,K),box(.2,.92,.92,i===1?O:I))), pick=ring(.85,.05,O);
  crates.forEach((c,i)=>c.position.x=(i-1)*1.7);
  add(G(...crates,pick),t=>{const n=Math.floor(t)%3;pick.position.set((n-1)*1.7,0,.6);
    crates.forEach((c,i)=>{c.position.y=i===n?.25:0;c.rotation.y=i===n?t:.4})});

  // 3 Manufacturing: conveyor + press + gears
  const line=each(4,bottle), press=G(box(.8,.3,.8,O),cyl(.1,.1,1.2,I,0,.7));
  const gears=[-1.3,1.3].map(x=>G(ring(.35,.12,O),...each(4,i=>{const m=box(1,.14,.14,O);m.rotation.z=i*Math.PI/4;return m})));
  gears.forEach((g,i)=>g.position.set(i?1.6:-1.6,1.5,0));
  add(G(box(4.6,.25,1,D,0,-1.1),...line,press,...gears),t=>{
    line.forEach((b,i)=>b.position.set((t*.7+i*1.15)%4.6-2.3,-.52,0));
    press.position.y=.7-Math.abs(Math.sin(t*1.9))*.5;
    gears.forEach((g,i)=>g.rotation.z=i?-t:t)});

  // 4 Branding: label bottle par lagta hai
  const label=G(cyl(.76,.76,.9,O),ring(.2,.05,I,0,0,.77)), pack=G(cyl(.72,.72,2,I),cyl(.38,.38,.4,D,0,1.2),label);
  add(pack,t=>{const k=Math.min(1,(t%3)/1.5);label.position.y=-.1+(1-k)*2.5;label.scale.setScalar(1+(1-k)*.4);pack.rotation.y=Math.sin(t)*.35});

  // 5 FBA shipment: truck product ko warehouse le jata hai
  const roof=mesh(new T.ConeGeometry(1.35,.7,4),O,1.5,.85); roof.rotation.y=Math.PI/4;
  const wheels=[-.55,.15,.75].map(x=>{const w=cyl(.2,.2,.8,I,x,-.4);w.rotation.x=Math.PI/2;return w});
  const truck=G(box(1.1,.8,.7,K,-.3,.1),box(.15,.82,.72,O,-.3,.1),box(.55,.55,.7,O,.65,-.05),...wheels);
  const parcel=box(.4,.4,.4,K);
  add(G(box(1.8,1.5,1,B,1.5,-.25),box(.7,.9,.05,D,1.2,-.55,.52),roof,box(5,.08,1.2,D,0,-1.12),truck,parcel),t=>{
    const k=(t%4)/4, drive=Math.min(1,k/.65);
    truck.position.set(-2+drive*2.1,-.5,.8); wheels.forEach(w=>w.rotation.y=-drive*12);
    const u=Math.max(0,(k-.65)/.35);
    parcel.visible=u>0&&u<.95; parcel.position.set(-.2+u*1.4,-.4+Math.sin(u*Math.PI)*.8-u*.4,.8)});

  // 6 Launch: rocket
  const flame=mesh(new T.ConeGeometry(.3,.9,24),O,0,-1.25); flame.rotation.x=Math.PI;
  const rocket=G(cyl(.45,.45,1.5,I),mesh(new T.ConeGeometry(.45,.8,32),O,0,1.15),ball(.18,D,0,.2,.42),box(1.5,.45,.1,O,0,-.65),flame);
  add(G(rocket,box(2.4,.15,1,D,0,-2)),t=>{const k=(t%3.5)/3.5;rocket.position.y=-.6+k*k*2.8;flame.scale.y=1+Math.sin(t*30)*.25});

  // 7 Advertising: megaphone se signal
  const horn=mesh(new T.ConeGeometry(.8,1.6,32),O,-1.2,0); horn.rotation.z=-Math.PI/2*-1;
  const waves=each(3,()=>ring(.5,.04,I));
  add(G(horn,box(.25,.8,.25,I,-1.4,-.7),...waves),t=>waves.forEach((w,i)=>{
    const k=(t*.6+i/3)%1; w.position.x=-.2+k*2.2; w.rotation.y=Math.PI/2.6; w.scale.setScalar(.5+k*2)}));

  // 8 Global expansion: globe ke gird parcels
  const earth=new T.Mesh(new T.SphereGeometry(1.4,24,18),new T.MeshBasicMaterial({color:B,wireframe:true}));
  const orbit=each(4,()=>box(.3,.25,.3,O)), halo=ring(2,.012,I);
  halo.rotation.x=Math.PI/2.3;
  add(G(ball(1.32,D),earth,halo,...orbit),t=>{earth.rotation.y=t*.25;
    orbit.forEach((p,i)=>{const a=t*.7+i*Math.PI/2;p.position.set(Math.cos(a)*2,-Math.sin(a)*.52,Math.sin(a)*1.9)})});

  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slots=[...document.querySelectorAll('.anim')];
  let W=0,H=0;
  (function draw(ms){
    requestAnimationFrame(draw);
    if(cv.clientWidth!==W||cv.clientHeight!==H){
      W=cv.clientWidth;H=cv.clientHeight;
      r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.setSize(W,H,false);
      cam.aspect=W/H;cam.updateProjectionMatrix();
    }
    const unit=H/(2*6.5*Math.tan(Math.PI/8)), now=(ms||0)/1000;
    scenes.forEach((s,n)=>{
      const slot=slots[n], b=slot.getBoundingClientRect(), head=slot.parentElement.querySelector('h1,h2').getBoundingClientRect();
      // heading screen par aate hi animation shuru se chalti hai
      const seen=head.top<H*.92&&b.bottom>0;
      if(!seen)s.start=null; else if(s.start==null)s.start=now;
      s.g.visible=seen&&b.top<H;
      if(!s.g.visible)return;
      // heading ke neeche se ubhar kar aati hai
      const k=still?1:Math.min(1,(now-s.start)/.8), e=1-Math.pow(1-k,3);
      s.g.position.set((b.left+b.width/2-W/2)/unit,(H/2-b.top-b.height/2)/unit-(1-e)*1.5,0);
      s.g.scale.setScalar(Math.min(b.width/unit/5,b.height/unit/4.4)*(.3+.7*e));
      const t=still?2:now-s.start, spread=Math.max(1,b.width/unit/s.g.scale.x/5.6);
      s.update(t);
      s.floor.children.forEach((c,i)=>c.scale.setScalar(1+Math.sin(t*2+i*2)*.04));
      s.bits.forEach((m,i)=>{
        m.position.set(m.userData.x*spread,m.userData.y+Math.sin(t*1.4+i)*.25,-.5);
        m.rotation.set(t*.6+i,t*.8,0); m.scale.setScalar(Math.max(0,Math.min(1,t*2-i*.08)))});
    });
    r.render(scene,cam);
  })();
})();
