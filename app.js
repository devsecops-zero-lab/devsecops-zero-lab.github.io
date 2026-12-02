(function(){
var C=window.CHAPTERS, KEY='dso_progress_v1', LKEY='dso_lang';
var $=function(s,r){return (r||document).querySelector(s)};
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function save(p){try{localStorage.setItem(KEY,JSON.stringify(p))}catch(e){}}
var P=load(), PASS=0.7;
var lang='en';
try{var q=(location.search.match(/[?&]lang=(ar|en)/)||[])[1];lang=q||localStorage.getItem(LKEY)||'en';if(lang!=='ar')lang='en';if(q)localStorage.setItem(LKEY,lang)}catch(e){}
function T(){return window.UI[lang]}
var WEEKS={en:{1:['Foundations','Computers, Linux, Bash, networking, Git and YAML'],2:['Ship it','Docker, Compose, CI/CD and GitHub Actions'],3:['Orchestrate and secure','Kubernetes, DevSecOps concepts and OWASP Top 10'],4:['Scan and show','Trivy, Gitleaks, SonarQube/CodeQL and your CV project']},
 ar:{1:['الأساسيات','الكمبيوتر، Linux، Bash، الشبكات، Git وYAML'],2:['الشحن والنشر','Docker وCompose وCI/CD وGitHub Actions'],3:['التنسيق والأمان','Kubernetes ومفاهيم DevSecOps وOWASP Top 10'],4:['الفحص والعرض','Trivy وGitleaks وSonarQube/CodeQL ومشروع الـ CV']}};
if(window.P2WEEKS){Object.assign(WEEKS.en,P2WEEKS.en);Object.assign(WEEKS.ar,P2WEEKS.ar)}

function ch(id){return C.filter(function(c){return c.id===id})[0]}
function st(id){var s=P[id]||(P[id]={});if(s.read===undefined){s.read=0;s.v1=0;s.quick=null;s.big=null;s.lab=0;s.side=[]}if(!s.side)s.side=[];return s}
function sideDone(c){var s=st(c.id);return c.side.steps.every(function(_,i){return s.side[i]})}
function flags(c){var s=st(c.id);return [s.read,s.v1,s.quick!==null&&s.quick>=PASS,s.big!==null&&s.big>=PASS,s.lab,sideDone(c)]}
function pct(c){var a=flags(c);return a.filter(Boolean).length/a.length}
function total(){return C.reduce(function(a,c){return a+pct(c)},0)/C.length}
function esc(s){return String(s).replace(/[&<>"]/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}

// language-aware view of a chapter
function V(c){
  var o={},k;for(k in c)o[k]=c[k];
  var e=lang==='en'&&window.EN&&window.EN[c.id];
  if(e){
    o.title=e.title;o.explain=e.explain;o.quick=e.quick;o.big=e.big;o.subtitle='';
    o.video=Object.assign({},c.video,e.video||{});
    if(c.video2)o.video2=Object.assign({},c.video2,e.video2||{});
    o.lab={url:e.lab.url||c.lab.url,title:e.lab.title,cost:e.lab.cost,steps:e.lab.steps};
    o.side={title:e.side.title,why:e.side.why,steps:e.side.steps,deliver:e.side.deliver,note:e.side.note,code:c.side.code&&c.side.code.map(function(f,i){return {file:(e.side.codeLabels&&e.side.codeLabels[i])||f.file,text:f.text}})};
    if(e.links)o.links=e.links;
  }else{o.subtitle=c.en;var a=window.ARQ&&window.ARQ[c.id];if(a){o.quick=a.quick;o.big=a.big}
    var ax=window.ARX&&window.ARX[c.id];if(ax)o.explain=ax}
  o.deep=(window.DEEP&&window.DEEP[lang]&&window.DEEP[lang][c.id])||{};
  return o;
}
function setLang(l){lang=l;try{localStorage.setItem(LKEY,l)}catch(e){}applyLang();render()}
function applyLang(){
  var t=T(),h=document.documentElement;h.lang=t.htmlLang;h.dir=t.dir;document.title=t.docTitle;
  var m=$('meta[name=description]');if(m)m.setAttribute('content',t.docDesc);
  $('#brand').textContent=t.siteTitle;$('#menuBtn').setAttribute('aria-label',t.menu);
  var b=$('#langBtn');b.textContent=t.langBtn;b.setAttribute('aria-label',t.langAria);b.setAttribute('lang',lang==='en'?'ar':'en');
  $('#foot').textContent=t.footer;
}

function nav(cur){
  var t=T(),h='<a href="#/" class="'+(cur==='home'?'cur':'')+'"><span class="ico">🏠</span>'+t.home+'</a>',wk=0;
  C.forEach(function(c,i){
    if(c.week!==wk){wk=c.week;h+='<div class="wk">'+t.week+' '+wk+' · '+WEEKS[lang][wk][0]+'</div>'}
    var p=pct(c),v=V(c);
    h+='<a href="#/c/'+c.id+'" class="'+(cur===c.id?'cur':'')+'"><span class="dot '+(p>=1?'d':p>0?'p':'')+'"></span><span>'+(i+1)+'. '+esc(v.title)+'</span></a>';
  });
  h+='<div class="wk">'+t.extra+'</div><a href="#/project" class="'+(cur==='project'?'cur':'')+'"><span class="ico">🧩</span>'+t.projectNav+'</a><a href="#/about" class="'+(cur==='about'?'cur':'')+'"><span class="ico">ℹ️</span>'+t.aboutNav+'</a>';
  $('#side').innerHTML=h;
  $('#topBar').style.width=Math.round(total()*100)+'%';
}

function nQuestions(){return C.reduce(function(a,c){var v=V(c);return a+v.quick.length+v.big.length},0)}
function firstOpen(){for(var i=0;i<C.length;i++){if(pct(C[i])<1)return C[i]}return null}

function home(){
  var t=T(),h='<section class="hero"><div class="kicker">'+t.heroKicker+'</div><h1>'+t.heroTitle+'</h1><p class="lead">'+t.heroSub+'</p>';
  var f=firstOpen(),started=C.some(function(c){return pct(c)>0});
  if(f){h+='<p><a class="btn big" href="#/c/'+f.id+'">'+(started?t.cont:t.start)+(lang==='ar'?' ←':' →')+'</a></p>'+(started?'<div class="exp">'+t.contWhere+esc(V(f).title)+'</div>':'')}
  h+='<div class="stats"><div><b>'+C.length+'</b><span>'+t.statChapters+'</span></div><div><b>'+C.reduce(function(m,c){return Math.max(m,c.week)},0)+'</b><span>'+t.statWeeks+'</span></div><div><b>'+nQuestions()+'</b><span>'+t.statQuestions+'</span></div><div><b>$0</b><span>'+t.statFree+'</span></div></div></section>';
  h+='<div class="card"><div class="row"><b>'+t.overall+'</b><b class="big-n">'+Math.round(total()*100)+'%</b></div><div class="bar"><i style="width:'+Math.round(total()*100)+'%"></i></div><p><span class="tag">'+t.tagPhase+'</span><span class="tag">'+t.tagSaved+'</span></p></div>';
  h+='<div class="warn"><b>'+t.honestTitle+'</b> '+t.honest+'</div>';
  h+='<h2>'+t.pathH+'</h2>';
  var wk=0;
  C.forEach(function(c,i){
    if(c.week!==wk){if(wk)h+='</div>';wk=c.week;h+='<div class="weekhead"><span class="wn">'+t.week+' '+wk+'</span><b>'+WEEKS[lang][wk][0]+'</b><small>'+WEEKS[lang][wk][1]+'</small></div><div class="grid">'}
    var p=pct(c),v=V(c);
    h+='<a class="chcard" href="#/c/'+c.id+'"><span class="num '+(p>=1?'done':'')+'">'+(p>=1?'✓':(i+1))+'</span><span class="ct"><b>'+esc(v.title)+'</b><small>~'+c.hours+' '+(lang==='en'?'h':'س')+' · '+Math.round(p*100)+'%</small><span class="mini"><i style="width:'+Math.round(p*100)+'%"></i></span></span></a>';
  });
  h+='</div>';
  h+='<h2>'+t.howTitle+'</h2><div class="card"><ol class="steps">';t.how.forEach(function(x){h+='<li>'+x+'</li>'});h+='</ol></div>';
  h+='<div class="card tools"><button class="btn sec" id="exp">'+t.exportBtn+'</button> <label class="btn sec">'+t.importBtn+'<input type="file" id="imp" accept="application/json" hidden></label> <button class="btn sec" id="rst">'+t.resetBtn+'</button></div>';
  return h;
}

function video(v,label){
  var t=T();if(!v)return '';
  return '<div class="card vid"><div class="vlabel">'+label+'</div><b>'+esc(v.title)+'</b><div class="exp">'+t.channel+': '+esc(v.channel)+'</div>'+(v.note?'<p class="note">'+v.note+'</p>':'')+'<div class="video" data-vid="'+v.id+'"><button class="btn playbtn" data-load="'+v.id+'">'+t.playHere+'</button></div><p class="vlinks"><a href="https://www.youtube.com/watch?v='+v.id+'" target="_blank" rel="noopener">'+t.openYT+'</a> <span class="exp">'+t.lowData+'</span></p></div>';
}

function quiz(kind,qs){var t=T();return '<div class="card" id="quiz-'+kind+'"><div class="exp">'+t.quizMeta(qs.length)+'</div><div id="qbox-'+kind+'"></div></div>'}
function runQuiz(c,kind){
  var t=T(),qs=V(c)[kind],box=$('#qbox-'+kind),idx=0,score=0,wrong=[],order=shuffle(qs.map(function(_,i){return i}));
  function show(){
    if(idx>=order.length){
      var ratio=score/qs.length,pass=ratio>=PASS,s=st(c.id);
      if(s[kind]===null||ratio>s[kind]){s[kind]=ratio;save(P)}
      var h='<p class="res '+(pass?'okc':'badc')+'">'+(pass?t.passed:t.notYet)+score+' / '+qs.length+' ('+Math.round(ratio*100)+'%)</p><p>'+(pass?t.passMsg:t.failMsg)+'</p>';
      if(wrong.length){h+='<h3>'+t.missed+'</h3>';wrong.forEach(function(q){h+='<div class="rev"><div>'+q[0]+'</div><div class="exp"><b>'+t.yourAnswer+'</b>'+q[1][q[2]]+'</div><div class="exp">'+q[3]+'</div></div>'})}
      h+='<button class="btn" id="again-'+kind+'">'+t.again+'</button>';
      box.innerHTML=h;
      $('#again-'+kind).onclick=function(){runQuiz(c,kind)};
      nav(c.id);refreshChecklist(c);return;
    }
    var q=qs[order[idx]],opts=shuffle(q[1].map(function(x,i){return {t:x,ok:i===q[2]}}));
    var pb='<div class="qprog"><i style="width:'+Math.round(idx/order.length*100)+'%"></i></div>';
    var h=pb+'<div class="q"><div class="qt"><span class="qn">'+t.qOf(idx,qs.length)+'</span><br>'+q[0]+'</div>';
    opts.forEach(function(o,i){h+='<button class="opt" data-i="'+i+'">'+o.t+'</button>'});
    h+='<div class="exp fb" id="ex" hidden></div></div><div id="nx"></div>';
    box.innerHTML=h;
    var btns=box.querySelectorAll('.opt'),done=false;
    btns.forEach(function(b){b.onclick=function(){
      if(done)return;done=true;
      var o=opts[+b.dataset.i];
      btns.forEach(function(x,i){x.disabled=true;if(opts[i].ok)x.classList.add('right')});
      if(o.ok){score++}else{b.classList.add('wrong');wrong.push(q)}
      var ex=$('#ex');ex.hidden=false;ex.className='exp fb '+(o.ok?'fbok':'fbbad');ex.innerHTML='<b>'+(o.ok?t.correct:t.wrong)+'</b>'+q[3];
      $('#nx').innerHTML='<button class="btn" id="nxt">'+(idx+1>=order.length?t.seeResult:t.nextQ)+'</button>';
      $('#nxt').onclick=function(){idx++;show()};
    }});
  }
  show();
}

function checklist(c){
  var t=T(),f=flags(c),k=['read','v1','quick','big','lab','side'],h='<div class="card" id="cl"><b>'+t.yourProgress+'</b><div class="cl">';
  k.forEach(function(x,i){h+='<div class="'+(f[i]?'on':'')+'"><span>'+(f[i]?'✔':'☐')+'</span> '+t.ck[x]+'</div>'});
  return h+'</div></div>';
}
function refreshChecklist(c){var e=$('#cl');if(e)e.outerHTML=checklist(c)}

function sec(n,title,inner){return '<section class="sec" id="sec'+n+'"><h2><span class="sn">'+n+'</span>'+title+'</h2>'+inner+'</section>'}
function chapter(id){
  var t=T(),c0=ch(id),c=V(c0),d=c.deep,i=C.indexOf(c0),s=st(c.id),n=0,rail=[];
  function S(title,inner){n++;rail.push([n,title]);return sec(n,title,inner)}
  var h='<div class="chead"><span class="tag">'+t.week+' '+c.week+'</span><span class="tag">~'+c.hours+' '+(lang==='en'?'h':'س')+'</span></div><h1>'+(i+1)+'. '+esc(c.title)+'</h1>'+(c.subtitle?'<div class="exp ltr">'+esc(c.subtitle)+'</div>':'');
  h+=checklist(c);
  if(d.goals&&d.goals.length){h+='<div class="card goals"><b>'+t.secGoals+':</b><ul>';d.goals.forEach(function(g){h+='<li>'+g+'</li>'});h+='</ul></div>'}
  var L='';
  if(d.analogy)L+='<div class="callout analogy"><b>💡 '+t.analogyH+'</b><p>'+d.analogy+'</p></div>';
  L+='<div class="card prose">';
  c.explain.forEach(function(p){if(p.indexOf('## ')===0)L+='<h3>'+p.slice(3)+'</h3>';else L+='<p>'+p+'</p>'});
  L+='</div>';
  if(d.walk&&d.walk.length){L+='<h3 class="sub">'+t.walkH+'</h3><div class="card"><ol class="steps walk">';d.walk.forEach(function(x){L+='<li>'+x+'</li>'});L+='</ol></div>'}
  if(d.why)L+='<div class="callout why"><b>🎯 '+t.whyH+'</b><p>'+d.why+'</p></div>';
  if(d.mistakes&&d.mistakes.length){L+='<div class="callout mist"><b>⚠️ '+t.mistakesH+'</b><ul>';d.mistakes.forEach(function(x){L+='<li>'+x+'</li>'});L+='</ul></div>'}
  if(d.real)L+='<div class="callout real"><b>🏢 '+t.realH+'</b><p>'+d.real+'</p></div>';
  L+='<label class="chk"><input type="checkbox" data-k="read" '+(s.read?'checked':'')+'><span>'+t.doneRead+'</span></label>';
  h+=S(t.secLearn,L);
  var Vd=video(c.video,t.vidMain)+'<label class="chk"><input type="checkbox" data-k="v1" '+(s.v1?'checked':'')+'><span>'+t.doneVideo+'</span></label>'+video(c.video2,t.vidOpt);
  if(c.links){Vd+='<div class="card"><b>'+t.officialH+':</b><ul>';c.links.forEach(function(l){Vd+='<li><a href="'+l.u+'" target="_blank" rel="noopener">'+esc(l.t)+' ↗</a></li>'});Vd+='</ul></div>'}
  h+=S(t.secVideo,Vd);
  h+=S(t.secQuick,quiz('quick',c.quick));
  var Lb='<div class="card"><b>'+esc(c.lab.title)+'</b><div class="exp">'+t.cost+': '+c.lab.cost+'</div><p><a class="btn" href="'+c.lab.url+'" target="_blank" rel="noopener">'+t.openLab+'</a></p><ol class="steps">';
  c.lab.steps.forEach(function(x){Lb+='<li>'+x+'</li>'});
  Lb+='</ol><div class="exp">'+t.labTip+'</div><label class="chk"><input type="checkbox" data-k="lab" '+(s.lab?'checked':'')+'><span>'+t.doneLab+'</span></label></div>';
  h+=S(t.secLab,Lb);
  var Sd='<div class="card"><b>🧩 '+esc(c.side.title)+'</b><div class="info">'+c.side.why+' ('+t.sideCV+' <a href="#/project">'+t.projectPage+'</a>)</div>';
  c.side.steps.forEach(function(x,j){Sd+='<label class="chk"><input type="checkbox" data-side="'+j+'" '+(s.side[j]?'checked':'')+'><span>'+x+'</span></label>'});
  if(c.side.code){c.side.code.forEach(function(f){Sd+='<div class="fn">'+esc(f.file)+'</div><pre><code>'+esc(f.text)+'</code></pre>'})}
  if(c.side.note)Sd+='<div class="warn">'+c.side.note+'</div>';
  Sd+='<div class="deliv"><b>'+t.deliverable+'</b> '+c.side.deliver+'</div></div>';
  h+=S(t.secSide,Sd);
  h+=S(t.secBig,quiz('big',c.big));
  var rh='<nav class="rail" aria-label="'+esc(t.onPage)+'"><div class="rail-t">'+esc(t.onPage)+'</div>';
  rail.forEach(function(r){rh+='<a data-t="sec'+r[0]+'">'+r[1]+'</a>'});
  h=rh+'</nav>'+h;
  h+='<div class="nav2">'+(i>0?'<a class="btn sec" href="#/c/'+C[i-1].id+'">'+t.prev+'</a>':'<span></span>')+(i<C.length-1?'<a class="btn" href="#/c/'+C[i+1].id+'">'+t.next+'</a>':'<a class="btn" href="#/project">'+t.toProject+'</a>')+'</div>';
  return h;
}

function project(){
  var t=T(),h='<h1>'+t.projH+'</h1><div class="card"><p>'+t.projIntro+'</p><p>'+t.projName+'<code>secure-devsecops-pipeline</code></p></div>';
  h+='<h2>'+t.projMap+'</h2><div class="card"><ol class="steps">';
  C.forEach(function(c){var v=V(c);h+='<li>'+(sideDone(c)?'✔ ':'☐ ')+'<a href="#/c/'+c.id+'">'+esc(v.side.title)+'</a> <span class="exp">'+v.side.deliver+'</span></li>'});
  h+='</ol></div>';
  h+='<h2>'+t.projFinal+'</h2><pre><code>secure-devsecops-pipeline/\n├── app/\n│   ├── server.js\n│   ├── test.js\n│   ├── package.json\n│   └── Dockerfile\n├── k8s/\n│   ├── deployment.yaml\n│   └── service.yaml\n├── scripts/healthcheck.sh\n├── docs/ (linux-notes, network, threat-model, screenshots)\n├── .github/\n│   ├── workflows/ci.yml\n│   └── dependabot.yml\n├── docker-compose.yml\n├── SECURITY.md\n└── README.md</code></pre>';
  h+='<div class="warn">'+t.projWarn+'</div>';
  return h;
}
function about(){var t=T();return '<h1>'+t.aboutH+'</h1>'+t.aboutHtml}

function render(){
  var hash=location.hash||'#/',m=hash.match(/^#\/c\/(c\d+)$/),app=$('#app'),cur='home';
  if(m&&ch(m[1])){cur=m[1];app.innerHTML=chapter(m[1]);bindChapter(ch(m[1]))}
  else if(hash==='#/project'){cur='project';app.innerHTML=project()}
  else if(hash==='#/about'){cur='about';app.innerHTML=about()}
  else{app.innerHTML=home();bindHome()}
  nav(cur);$('#side').classList.remove('open');window.scrollTo(0,0);
}
function bindChapter(c){
  var s=st(c.id);
  document.querySelectorAll('#app input[type=checkbox]').forEach(function(b){b.onchange=function(){
    if(b.dataset.k){s[b.dataset.k]=b.checked?1:0}else{s.side[+b.dataset.side]=b.checked}
    save(P);nav(c.id);refreshChecklist(c)}});
  document.querySelectorAll('[data-load]').forEach(function(b){b.onclick=function(){
    var id=b.dataset.load,box=b.parentNode;
    box.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'" title="YouTube video" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>'}});
  document.querySelectorAll('.rail a').forEach(function(a){a.onclick=function(){var el=document.getElementById(a.dataset.t);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}});
  runQuiz(c,'quick');runQuiz(c,'big');
}
function bindHome(){
  var t=T();
  $('#exp').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(P)],{type:'application/json'}));a.download='devsecops-progress.json';a.click()};
  $('#imp').onchange=function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{P=JSON.parse(r.result);save(P);render()}catch(x){alert(t.badFile)}};r.readAsText(f)};
  $('#rst').onclick=function(){if(confirm(t.resetConfirm)){P={};save(P);render()}};
}
$('#menuBtn').onclick=function(){$('#side').classList.toggle('open')};
$('#langBtn').onclick=function(){setLang(lang==='en'?'ar':'en')};
window.addEventListener('hashchange',render);
window.DSO={setLang:setLang,lang:function(){return lang},V:V};
applyLang();render();
})();
