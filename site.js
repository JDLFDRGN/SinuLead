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

var USER_AVA='<span class="bot-ava"><svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>';
var BOT_AVA='<span class="bot-ava"><img src="assets/logo-emblem-only.png" alt=""></span>';
function mountBot(chatId,inpId,demos,placeholder){
  var chat=document.getElementById(chatId),inp=document.getElementById(inpId);
  if(!chat||!inp)return;
  var idx=0;
  function showStatic(d){
    chat.innerHTML='<div class="bot-row user"><div class="bot-msg user">'+d.q+'</div>'+USER_AVA+'</div><div class="bot-row bot">'+BOT_AVA+'<div class="bot-msg bot">'+d.reply+'<div class="bot-res"><b>'+d.title+'</b><span>'+d.sub+'</span></div></div></div>';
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
        chat.innerHTML='<div class="bot-row user"><div class="bot-msg user">'+d.q+'</div>'+USER_AVA+'</div><div class="bot-row bot">'+BOT_AVA+'<div class="bot-msg bot" id="'+chatId+'-bt"><span class="bot-typing"><i></i><i></i><i></i></span></div></div>';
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
