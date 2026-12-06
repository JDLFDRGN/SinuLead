document.querySelector('.menu').addEventListener('click',function(){document.querySelector('nav').classList.toggle('open')});
(function(){
var reduced=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!reduced){
  var px=document.querySelectorAll('[data-parallax]');
  if(px.length){
    var ticking=false;
    window.addEventListener('scroll',function(){
      if(!ticking){
        requestAnimationFrame(function(){
          var y=window.scrollY;
          px.forEach(function(el){
            var s=parseFloat(el.dataset.parallax)||0.2;
            el.style.transform='translate3d(0,'+(y*s).toFixed(1)+'px,0)';
          });
          ticking=false;
        });
        ticking=true;
      }
    },{passive:true});
  }
}
var rev=document.querySelectorAll('.reveal');
if(!reduced&&rev.length&&'IntersectionObserver'in window){
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:0.12});
  rev.forEach(function(el){io.observe(el)});
}else{rev.forEach(function(el){el.classList.add('in')})}

var BOT_AVA='<span class="bot-ava"><img src="assets/logo-emblem-only.png" alt=""></span>';
function mountBot(chatId,inpId,demos,placeholder){
  var chat=document.getElementById(chatId),inp=document.getElementById(inpId);
  if(!chat||!inp)return;
  var idx=0;
  function showStatic(d){
    chat.innerHTML='<div class="bot-row user"><div class="bot-msg user">'+d.q+'</div>'+'</div><div class="bot-row bot">'+BOT_AVA+'<div class="bot-msg bot">'+d.reply+'<div class="bot-res"><b>'+d.title+'</b><span>'+d.sub+'</span></div></div></div>';
    inp.innerHTML='<span style="color:var(--muted)">'+placeholder+'</span>';
  }
  if(reduced){showStatic(demos[0]);return;}
  function runDemo(){
    var d=demos[idx%demos.length];idx++;
    chat.innerHTML='';
    var i=0;
    function typeChar(){
      if(i<=d.q.length){
        inp.innerHTML=d.q.slice(0,i)+'<span class="bot-caret"></span>';
        i++;setTimeout(typeChar,28);
      }else{
        inp.innerHTML='<span style="color:var(--muted)">'+placeholder+'</span>';
        chat.innerHTML='<div class="bot-row user"><div class="bot-msg user">'+d.q+'</div>'+'</div><div class="bot-row bot">'+BOT_AVA+'<div class="bot-msg bot" id="'+chatId+'-bt"><span class="bot-typing"><i></i><i></i><i></i></span></div></div>';
        setTimeout(function(){
          var bt=document.getElementById(chatId+'-bt');
          if(bt)bt.innerHTML=d.reply+'<div class="bot-res"><b>'+d.title+'</b><span>'+d.sub+'</span></div>';
          setTimeout(runDemo,2800);
        },850);
      }
    }
    typeChar();
  }
  runDemo();
}

mountBot('bot-chat','bot-type',[
  {q:'100 Construction leads in Austin, TX (Google Maps)',reply:'Done! Your lead list is ready:',title:'100 Verified Construction Leads · Austin, TX',sub:'Phones, websites & ratings · Sent to your email'},
  {q:'50 SaaS Founders & CEOs in London (LinkedIn)',reply:'Done! Your lead list is ready:',title:'50 SaaS Founders & CEOs · London, UK',sub:'Filtered by job title & industry · Ready for outreach'},
  {q:'100 Coffee shops in Toronto (Facebook Pages)',reply:'Done! Your lead list is ready:',title:'100 Specialty Coffee Shops · Toronto, CA',sub:'Emails, phone numbers & page links · Delivered'}
],'Ask SinuLead Chat...');

mountBot('svc-bot-chat','svc-bot-type',[
  {q:'Hi! How much for a dental cleaning this Saturday?',reply:'Hi! Teeth cleaning is $89. We have slots at 10 AM & 2 PM:',title:'Messenger Bot · Appointment Qualified',sub:'Booked for Sat 2:00 PM · Synced to clinic calendar'},
  {q:'Do you have 2BR apartments in Austin under $2,500?',reply:'Yes! Here are 3 available listings in Austin:',title:'Instagram DM Bot · Lead Captured',sub:'Sent brochure & scheduled viewing · Saved to CRM'},
  {q:'/pricing — Send me your bulk lead packages',reply:'Here are our current lead & automation packages:',title:'Telegram Bot · Instant Reply',sub:'Delivered pricing PDF & order link in 0.4s'}
],'Customer message...');
})();

/* Output preview (home): real sample exports with the same filters as the SinuLead app */
(function(){
  var win=document.getElementById('pv-panel');if(!win||!window.SL_SAMPLES)return;
  var $=function(id){return document.getElementById(id)};
  var esc=function(v){return String(v).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var na='<span class="na">&mdash;</span>';
  var tidy=function(v){return String(v==null?'':v).replace(/\s+/g,' ').trim()};
  var num=function(v){v=tidy(v);if(!/^\d+$/.test(v))return v||na;var n=+v;return n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+'M':n>=1000?(n/1000).toFixed(1).replace(/\.0$/,'')+'K':String(n)};
  var comma=function(v){v=tidy(v);return /^\d+$/.test(v)?(+v).toLocaleString('en-US'):(v||na)};
  var txt=function(v){v=tidy(v);return v?esc(v):na};
  var pill=function(c){return function(v){v=tidy(v);return v?'<span class="pill'+(c?' '+c:'')+'">'+esc(v)+'</span>':na}};
  var domain=function(u){return u.replace(/^https?:\/\/(www\.)?/,'').split(/[\/?#]/)[0]};
  var link=function(cls,label){return function(v){v=tidy(v);return v?'<a class="lk" href="'+esc(v)+'" target="_blank" rel="noopener"><i class="'+cls[0]+'">'+cls[1]+'</i>'+(label||'Open')+'</a>':na}};
  var star=function(v){v=tidy(v);return v?'<span class="star">&#9733;</span> '+esc(v):na};
  var statusKey=function(r){var s=tidy(r[5]);if(!s)return 'blank';if(/^Present/i.test(s))return 'present';if(/^Past/i.test(s))return 'past';return 'nodates'};
  var has=function(v){return tidy(v)!==''};

  // cols: [label, csvIndex, class, formatter]   (same order and names as the SinuLead tables)
  var S={
   maps:{title:'Collected businesses',ph:'Search name, category, address\u2026',cta:'Up to 100 leads per order, delivered by email.',
    cols:[['Business name',0,'nm',txt],['Rating',1,'',star],['Reviews',2,'mut',function(v){return comma(v)}],['Category',3,'',pill()],['Address',4,'mut wide',txt],['Phone',5,'',txt],['Website',6,'',function(v){v=tidy(v);return v?'<a class="lk" href="'+esc(v)+'" target="_blank" rel="noopener">'+esc(domain(v))+'</a>':na}],['Search',7,'mut',txt],['Maps link',8,'',link(['g','\u25CF'])]],
    filters:[{btn:'Contact',kind:'select',opts:[['both','Phone + website'],['phone','Phone only'],['site','Website only'],['none','Neither']],key:function(r){return r[5]&&r[6]?'both':r[5]?'phone':r[6]?'site':'none'}}]},
   fbp:{title:'Collected pages',ph:'Search name, category, address\u2026',cta:'Page lists and group members are both available.',
    cols:[['Page name',0,'nm',txt],['Category',1,'',txt],['Followers',2,'mut',num],['Following',3,'mut',num],['Rating',4,'',txt],['Reviews',5,'mut',txt],['Location',6,'mut wide',txt],['Search',7,'mut',txt],['Phone',8,'',txt],['Email',9,'',txt],['Page',10,'',link(['f','f'],'Open page')]],filters:[]},
   fbm:{title:'Collected members',ph:'Search name, bio, group\u2026',cta:'Pull members from any public or joined Facebook group.',
    cols:[['Name',0,'nm',txt],['Role',1,'',function(v){v=tidy(v)||'Member';return '<span class="pill'+(v==='Member'?'':' role')+'">'+esc(v)+'</span>'}],['Joined',2,'mut',txt],['Group',3,'mut',txt],['Followers',4,'mut',num],['Following',5,'mut',num],['Friends',6,'mut',num],['Bio',7,'mut wide',txt],['Profile',8,'',link(['f','f'],'Open profile')]],
    filters:[{btn:'Role',kind:'select',opts:[['Admin','Admins'],['Moderator','Moderators'],['Member','Members']],key:function(r){return r[1]||'Member'}},
             {btn:'Has',kind:'has',opts:[['friends','Has friends',function(r){return has(r[6])}],['foll','Has followers & following',function(r){return has(r[4])&&has(r[5])}]]}]},
   li:{title:'Collected links',ph:'Search name, company, position\u2026',cta:'Filtered by job title, industry, and location.',
    cols:[['Full name',0,'nm',txt],['Headline',1,'mut wide',txt],['Company',2,'mut wide',txt],['Position',3,'mut wide',txt],['Status',5,'',function(v){v=tidy(v);return v?'<span class="pill '+(/^Present/i.test(v)?'ok':/^Past/i.test(v)?'past':'')+'">'+esc(v)+'</span>':na}],['Address',6,'mut',txt],['Connections',7,'mut',txt],['Followers',8,'mut',comma],['About',9,'mut wide',txt],['Link',10,'',function(v){v=tidy(v);return v?'<a class="lk" href="'+esc(v)+'" target="_blank" rel="noopener"><i class="l">in</i>'+esc(v.replace('https://www.linkedin.com',''))+'</a>':na}]],
    filters:[{btn:'Status',kind:'select',opts:[['present','Present'],['past','Past'],['nodates','No dates'],['blank','(Blanks)']],key:statusKey}]}
  };
  var wrapDefault={};
  Object.keys(S).forEach(function(k){
    var d=S[k],raw=window.SL_SAMPLES[k];d.rows=raw.rows;d.file=raw.file;
    d.st={q:'',page:1,size:10,hidden:{},wrap:!!wrapDefault[k],sel:{},has:{}};
    d.filters.forEach(function(f,fi){if(f.kind==='select'){d.st.sel[fi]={};f.opts.forEach(function(o){d.st.sel[fi][o[0]]=true})}});
  });
  var cur='maps';

  function passes(d,r){
    var st=d.st,ok=true;
    d.filters.forEach(function(f,fi){
      if(f.kind==='select'){if(!st.sel[fi][f.key(r)])ok=false}
      else{var on=f.opts.filter(function(o){return st.has[o[0]]});if(on.length&&!on.some(function(o){return o[2](r)}))ok=false}
    });
    if(!ok)return false;
    if(!st.q)return true;
    var hay=r.map(tidy).join(' ').toLowerCase();
    return st.q.split(/\s+/).every(function(w){return hay.indexOf(w)>-1});
  }
  function view(d){return d.rows.filter(function(r){return passes(d,r)})}

  /* dropdown menu builder (same "(Select all)" + counts pattern as the app) */
  function mkItem(label,checked,count){
    var l=document.createElement('label');l.className='mi';
    var cb=document.createElement('input');cb.type='checkbox';cb.checked=checked;
    var t=document.createElement('span');t.className='mt';t.textContent=label;
    l.appendChild(cb);l.appendChild(t);
    var n=null;if(count!==undefined){n=document.createElement('span');n.className='mn';n.textContent=count;l.appendChild(n)}
    return {el:l,cb:cb,n:n};
  }
  function closeMenus(except){document.querySelectorAll('.pv-pop').forEach(function(p){if(p!==except){p.hidden=true;var b=p.previousElementSibling;if(b)b.setAttribute('aria-expanded','false')}})}
  function mkDropdown(label,fill){
    var wrap=document.createElement('div');wrap.className='pv-menu';
    var b=document.createElement('button');b.type='button';b.className='pv-btn';b.setAttribute('aria-haspopup','true');b.setAttribute('aria-expanded','false');b.innerHTML=label+' &#9662;';
    var p=document.createElement('div');p.className='pv-pop';p.hidden=true;
    wrap.appendChild(b);wrap.appendChild(p);fill(p);
    b.addEventListener('click',function(e){e.stopPropagation();var open=p.hidden;closeMenus(p);p.hidden=!open;b.setAttribute('aria-expanded',open)});
    p.addEventListener('click',function(e){e.stopPropagation()});
    return {wrap:wrap,btn:b,pop:p};
  }
  var counters=[];

  function buildToolbar(){
    var d=S[cur],box=$('pv-filters');box.innerHTML='';counters=[];
    d.filters.forEach(function(f,fi){
      var dd=mkDropdown(f.btn,function(p){
        if(f.kind==='select'){
          var all=mkItem('(Select all)',true);p.appendChild(all.el);
          var items=f.opts.map(function(o){var it=mkItem(o[1],d.st.sel[fi][o[0]],0);it.key=o[0];p.appendChild(it.el);
            it.cb.addEventListener('change',function(){d.st.sel[fi][o[0]]=it.cb.checked;sync();d.st.page=1;render()});return it});
          var sync=function(){var on=items.filter(function(i){return i.cb.checked}).length;all.cb.checked=on===items.length;all.cb.indeterminate=on>0&&on<items.length};
          all.cb.addEventListener('change',function(){items.forEach(function(i){i.cb.checked=all.cb.checked;d.st.sel[fi][i.key]=all.cb.checked});sync();d.st.page=1;render()});
          sync();counters.push({f:f,items:items});
        }else{
          f.opts.forEach(function(o){var it=mkItem(o[1],!!d.st.has[o[0]]);p.appendChild(it.el);
            it.cb.addEventListener('change',function(){d.st.has[o[0]]=it.cb.checked;d.st.page=1;render()})});
        }
      });
      dd.btn.dataset.fi=fi;box.appendChild(dd.wrap);
    });
    // columns menu
    var pop=$('pv-pop');pop.innerHTML='';
    var all=mkItem('(Select all)',true);pop.appendChild(all.el);
    var items=d.cols.map(function(c,ci){var it=mkItem(c[0],!d.st.hidden[ci]);pop.appendChild(it.el);
      it.cb.addEventListener('change',function(){d.st.hidden[ci]=!it.cb.checked;sync();render()});return it});
    var sync=function(){var on=items.filter(function(i){return i.cb.checked}).length;all.cb.checked=on===items.length;all.cb.indeterminate=on>0&&on<items.length};
    all.cb.addEventListener('change',function(){items.forEach(function(i,ci){i.cb.checked=all.cb.checked;d.st.hidden[ci]=!all.cb.checked});sync();render()});
    sync();pop.hidden=true;$('pv-cols').setAttribute('aria-expanded','false');
  }

  function render(){
    var d=S[cur],st=d.st,v=view(d),total=d.rows.length;
    var vis=d.cols.map(function(c,i){return {c:c,i:i}}).filter(function(x){return !st.hidden[x.i]});
    var pages=Math.max(1,Math.ceil(v.length/st.size));if(st.page>pages)st.page=pages;
    var start=(st.page-1)*st.size,slice=v.slice(start,start+st.size);
    $('pv-name').textContent=d.title;$('pv-count').textContent=total;
    $('pv-q').placeholder=d.ph;$('pv-cta-t').textContent=d.cta;
    $('pv-dl').href=d.file;
    $('pv-chips').innerHTML=d.cols.map(function(c){return '<span>'+c[0]+'</span>'}).join('');
    var t=$('pv-table');t.className='pv-t'+(st.wrap?' wrap':'');
    if(!slice.length){t.innerHTML='<tbody><tr><td class="pv-empty">No rows match your search or filter.</td></tr></tbody>'}
    else{
      var h='<thead><tr><th>#</th>'+vis.map(function(x){return '<th>'+x.c[0]+'</th>'}).join('')+'</tr></thead><tbody>';
      slice.forEach(function(r,ri){h+='<tr><td class="n">'+(start+ri+1)+'</td>'+vis.map(function(x){return '<td'+(x.c[2]?' class="'+x.c[2]+'"':'')+'>'+x.c[3](r[x.c[1]])+'</td>'}).join('')+'</tr>'});
      t.innerHTML=h+'</tbody>';
    }
    $('pv-show').textContent=v.length?'Showing '+(start+1)+'\u2013'+(start+slice.length)+' of '+v.length+(v.length<total?' (filtered from '+total+')':''):'';
    $('pv-num').textContent=st.page+' / '+pages;
    $('pv-prev').disabled=st.page<=1;$('pv-next').disabled=st.page>=pages;
    $('pv-size').value=st.size;$('pv-wrap').setAttribute('aria-pressed',st.wrap);
    // live counts beside each filter option, and highlight filters that are active
    counters.forEach(function(c){var counts={};d.rows.forEach(function(r){var k=c.f.key(r);counts[k]=(counts[k]||0)+1});c.items.forEach(function(it){it.n.textContent=counts[it.key]||0})});
    d.filters.forEach(function(f,fi){var b=$('pv-filters').querySelector('[data-fi="'+fi+'"]');if(!b)return;
      var on=f.kind==='select'?Object.keys(st.sel[fi]).some(function(k){return !st.sel[fi][k]}):f.opts.some(function(o){return st.has[o[0]]});
      b.classList.toggle('active',on)});
    $('pv-cols').classList.toggle('active',Object.keys(st.hidden).some(function(k){return st.hidden[k]}));
  }

  var tabs=[].slice.call(document.querySelectorAll('.pv-tab'));
  function pick(t){
    tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1});
    cur=t.dataset.src;win.setAttribute('aria-labelledby',t.id);$('pv-q').value=S[cur].st.q;closeMenus();buildToolbar();render();
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){pick(t)});
    t.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowRight'||e.key==='ArrowDown')n=tabs[(i+1)%tabs.length];
      if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=tabs[(i+tabs.length-1)%tabs.length];
      if(n){e.preventDefault();pick(n);n.focus()}
    });
  });
  $('pv-q').addEventListener('input',function(e){var d=S[cur];d.st.q=e.target.value.trim().toLowerCase();d.st.page=1;render()});
  $('pv-wrap').addEventListener('click',function(){var st=S[cur].st;st.wrap=!st.wrap;render()});
  $('pv-size').addEventListener('change',function(e){var st=S[cur].st;st.size=+e.target.value;st.page=1;render()});
  $('pv-prev').addEventListener('click',function(){S[cur].st.page--;render()});
  $('pv-next').addEventListener('click',function(){S[cur].st.page++;render()});
  $('pv-cols').addEventListener('click',function(e){e.stopPropagation();var p=$('pv-pop'),o=p.hidden;closeMenus(p);p.hidden=!o;e.currentTarget.setAttribute('aria-expanded',o)});
  $('pv-pop').addEventListener('click',function(e){e.stopPropagation()});
  document.addEventListener('click',function(){closeMenus()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenus()});
  $('pv-export').addEventListener('click',function(){
    var d=S[cur],v=view(d),vis=d.cols.filter(function(c,i){return !d.st.hidden[i]});
    var q=function(x){x=String(x==null?'':x);return /[",\r\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x};
    var csv='\ufeff'+[vis.map(function(c){return q(c[0])}).join(',')].concat(v.map(function(r){return vis.map(function(c){return q(r[c[1]])}).join(',')})).join('\r\n');
    var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='sinulead-sample-'+cur+'.csv';document.body.appendChild(a);a.click();a.remove();
  });
  buildToolbar();render();
})();

/* Messenger chatbot mock (home): animated conversation that loops while on screen */
(function(){
  var root=document.querySelector('.cb'),
      reduced=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!root||reduced)return;                      // static markup stays as the fallback
  var body=root.querySelector('.cb-body'),
      inp=root.querySelector('.cb-txt'),
      send=root.querySelector('.cb-in i'),
      status=root.querySelector('.cb-id small'),
      AVA=root.querySelector('.cb-ava.sm').outerHTML,
      STATIC=body.innerHTML,
      IDLE=status.textContent,
      PH=inp.textContent,
      run=0;                                     // bumping this cancels the running scene

  var MSG={
    hello:'Hey there! 👋 Welcome to SinuLead. We’ll pull your first batch of local business leads <b>100% free</b> so you can test the quality yourself.<br><br>What do you need leads for right now?',
    qr:['🏢 Find new clients','📦 Find suppliers','❓ How it works'],
    pick:'Find new clients',
    ask:'Great! Which business type and city? For example, “hotels in Manila”.',
    typed:'Hotels in Manila',
    done:'Got it ✅ Your free sample is being prepared and will arrive by email shortly.',
    chip:'Lead captured · saved to CRM'
  };

  function wait(ms,t){return new Promise(function(ok,stop){setTimeout(function(){t===run?ok():stop()},ms)})}
  function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
  function setStatus(on){status.textContent=on?'Typing…':IDLE;status.classList.toggle('typing',!!on)}

  function typingRow(){
    var row=el('div','cb-row cb-pop',AVA),b=el('div','cb-b bot cb-typing','<i></i><i></i><i></i>');
    row.appendChild(b);body.appendChild(row);setStatus(true);return b;
  }
  /* bot: show typing dots, then swap them for the message; returns the bubble */
  async function botSay(t,html,ms){
    var b=typingRow();await wait(ms||950,t);
    b.className='cb-b bot cb-pop';b.innerHTML=html;setStatus(false);return b;
  }
  async function userSay(t,text){body.appendChild(el('div','cb-b usr cb-pop',text));await wait(250,t)}
  async function typeInput(t,text){
    inp.classList.add('on');
    for(var i=1;i<=text.length;i++){
      inp.innerHTML=text.slice(0,i)+'<span class="cb-caret"></span>';
      await wait(55+Math.random()*50,t);
    }
    await wait(450,t);
    send.classList.add('fire');await wait(220,t);
    inp.classList.remove('on');inp.textContent=PH;
    setTimeout(function(){send.classList.remove('fire')},400);
  }

  /* reserve the final height up front so the card never jumps while messages arrive */
  function reserve(){
    body.style.minHeight='';body.innerHTML=STATIC;
    var q=body.querySelector('.cb-qr');if(q)q.style.display='none';   // buttons are gone by the final state
    body.style.minHeight=body.offsetHeight+'px';body.innerHTML='';
  }
  function reset(){body.classList.remove('out');reserve();inp.classList.remove('on');inp.textContent=PH;setStatus(false)}

  async function scene(t){
    reset();await wait(700,t);

    var b=await botSay(t,MSG.hello,1100);
    var qr=el('div','cb-qr');
    MSG.qr.forEach(function(s){qr.appendChild(el('span','pre',s))});
    b.appendChild(qr);qr.style.maxHeight=qr.scrollHeight+'px';
    var spans=[].slice.call(qr.children);
    for(var i=0;i<spans.length;i++){await wait(140,t);spans[i].classList.remove('pre')}

    await wait(1300,t);spans[0].classList.add('tap');          // customer taps a quick reply
    await wait(420,t);qr.classList.add('gone');                // Messenger drops the buttons after a tap
    await wait(260,t);await userSay(t,MSG.pick);

    await botSay(t,MSG.ask,1000);
    await wait(700,t);await typeInput(t,MSG.typed);await userSay(t,MSG.typed);

    await botSay(t,MSG.done,1300);
    await wait(350,t);body.appendChild(el('div','cb-chip cb-pop',MSG.chip));

    await wait(4200,t);body.classList.add('out');await wait(550,t);   // hold, fade, loop
  }

  async function loop(t){
    try{while(t===run)await scene(t)}catch(e){/* cancelled: scene replays from the top next time */}
  }
  function play(){var t=++run;loop(t)}
  function stop(){run++;setStatus(false)}

  reserve();                                                    // start from an empty chat, ready to play
  if('IntersectionObserver'in window){
    new IntersectionObserver(function(es){es[0].isIntersecting&&!document.hidden?play():stop()},{threshold:.35}).observe(root);
    document.addEventListener('visibilitychange',function(){document.hidden?stop():(root.getBoundingClientRect().top<innerHeight&&root.getBoundingClientRect().bottom>0&&play())});
  }else play();
})();

/* Mini AI-personalized send panel (home, card 02): leads go Queued -> AI writing -> Sent, then loops */
(function(){
  var root=document.querySelector('.mini'),
      reduced=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!root||reduced)return;                      // static markup (all sent) stays as the fallback
  var rows=[].slice.call(root.querySelectorAll('.mini-r')),
      list=root.querySelector('.mini-rows'),
      cnt=root.querySelector('.mini-c b'),
      bar=root.querySelector('.mini-bar u'),
      TEXT=rows.map(function(r){return r.querySelector('.mini-m').textContent}),
      total=rows.length,run=0;

  function wait(ms,t){return new Promise(function(ok,stop){setTimeout(function(){t===run?ok():stop()},ms)})}
  function part(r,c){return r.querySelector(c)}
  function setRow(r,state,label){r.className='mini-r '+state;part(r,'.mini-s').textContent=label}
  function progress(n){cnt.textContent=n;bar.style.width=(n/total*100)+'%'}
  function reset(){
    list.classList.remove('out');progress(0);
    rows.forEach(function(r){setRow(r,'q','Queued');var m=part(r,'.mini-m');m.className='mini-m sk';m.textContent=''});
  }
  async function scene(t){
    reset();await wait(900,t);
    for(var i=0;i<total;i++){
      var r=rows[i],m=part(r,'.mini-m');
      setRow(r,'w','Writing');await wait(650,t);              // AI "thinking" (shimmer)
      m.className='mini-m typing';
      for(var c=1;c<=TEXT[i].length;c++){m.textContent=TEXT[i].slice(0,c);await wait(14+Math.random()*14,t)}
      m.className='mini-m';await wait(260,t);
      setRow(r,'d pop','Sent');progress(i+1);await wait(450,t);
    }
    await wait(3200,t);list.classList.add('out');await wait(500,t);   // hold, fade, loop
  }
  async function loop(t){try{while(t===run)await scene(t)}catch(e){/* cancelled */}}
  function play(){var t=++run;loop(t)}
  function stop(){run++}

  reset();                                                       // start from the queued state, ready to play
  if('IntersectionObserver'in window){
    new IntersectionObserver(function(es){es[0].isIntersecting&&!document.hidden?play():stop()},{threshold:.6}).observe(root);
    document.addEventListener('visibilitychange',function(){var b=root.getBoundingClientRect();document.hidden?stop():(b.top<innerHeight&&b.bottom>0&&play())});
  }else play();
})();

/* Home page motion: scroll-in reveals (staggered within each batch) and the hero number count-up */
(function(){
  var root=document.documentElement;
  var B=document.body.classList,pg=B.contains('hiw'),sv=B.contains('sv');
  if(!root.classList.contains('js-anim')||!(pg||sv||B.contains('home')))return;
  var c=document.querySelectorAll('.hero-meta b[data-count]');
  c.forEach(function(el){
    var end=+el.dataset.count,t0=null;
    el.textContent='0';
    function tick(t){
      if(t0===null)t0=t;
      var k=Math.min(1,(t-t0)/1300),e=1-Math.pow(1-k,3);
      el.textContent=Math.round(end*e);
      if(k<1)requestAnimationFrame(tick);
    }
    setTimeout(function(){requestAnimationFrame(tick)},1150);
  });
  if(!('IntersectionObserver'in window))return;
  var items=document.querySelectorAll(sv?'.cta-band h2,.cta-band p,.cta-band .cta':pg?'.faq details,.sec .s-title,.cta-band h2,.cta-band p,.cta-band .cta':'.s-title,.s-sub,.split-head .tl-link,.pv-tabs,.pv-fields,.pv-win,.pv-cta,.bx,.cmp-row,.cta-band h2,.cta-band p,.cta-band .cta-ticks,.cta-band .cta');
  var io=new IntersectionObserver(function(es){
    var n=0;
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      var el=e.target;io.unobserve(el);
      el.style.transitionDelay=(n++*90)+'ms';
      el.classList.add('in');
      setTimeout(function(){el.classList.remove('rv','in');el.style.transitionDelay=''},1500+n*90);   // hand hover styles back to the original rules
    });
  },{threshold:.15,rootMargin:'0px 0px -5% 0px'});
  items.forEach(function(el){el.classList.add('rv');io.observe(el)});
})();

/* How it works motion: each step reveals as it arrives, and the timeline line fills as you scroll */
(function(){
  var steps=[].slice.call(document.querySelectorAll('.hiw .steps .step')),wrap=document.querySelector('.hiw .steps');
  if(!wrap||!document.documentElement.classList.contains('js-anim'))return;
  if(!('IntersectionObserver'in window)){steps.forEach(function(s){s.classList.add('in')});return}
  if(window.scrollY<60){wrap.classList.add('boot');setTimeout(function(){wrap.classList.remove('boot')},3200)}   // first step waits for the headline
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -4% 0px'});
  steps.forEach(function(s){io.observe(s)});
  var tick=false;
  function fill(){tick=false;var r=wrap.getBoundingClientRect(),p=(innerHeight*.5-r.top-30)/(r.height-60);wrap.style.setProperty('--p',Math.max(0,Math.min(1,p)).toFixed(3))}
  function req(){if(!tick){tick=true;requestAnimationFrame(fill)}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);fill();
})();

/* Services motion: each service block reveals as it scrolls into view */
(function(){
  var zz=[].slice.call(document.querySelectorAll('.sv .zz'));
  if(!zz.length||!document.documentElement.classList.contains('js-anim'))return;
  if(!('IntersectionObserver'in window)){zz.forEach(function(z){z.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.18,rootMargin:'0px 0px -6% 0px'});
  zz.forEach(function(z){io.observe(z)});
})();
