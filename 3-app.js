(function(){
var C=window.CHAPTERS, KEY='dso_progress_v1';
var $=function(s,r){return (r||document).querySelector(s)};
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function save(p){try{localStorage.setItem(KEY,JSON.stringify(p))}catch(e){}}
var P=load();
function ch(id){return C.filter(function(c){return c.id===id})[0]}
function st(id){return P[id]||(P[id]={read:0,v1:0,v2:0,quick:null,big:null,lab:0,side:[]})}
var PASS=0.7;
function items(c){return 6+0} // placeholder
function steps(c){ // list of [key,done]
  var s=st(c.id);
  return [s.read,s.v1,s.quick!==null&&s.quick>=PASS,s.big!==null&&s.big>=PASS,s.lab,c.side.steps.every(function(_,i){return s.side[i]})];
}
function pct(c){var a=steps(c);return a.filter(Boolean).length/a.length}
function total(){return C.reduce(function(a,c){return a+pct(c)},0)/C.length}
function esc(s){return String(s).replace(/[&<>"]/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}

function nav(cur){
  var h='<a href="#/" class="'+(cur==='home'?'cur':'')+'">🏠 الرئيسية</a>';
  var wk=0;
  C.forEach(function(c){
    if(c.week!==wk){wk=c.week;h+='<div class="wk">الأسبوع '+wk+'</div>'}
    var p=pct(c);
    h+='<a href="#/c/'+c.id+'" class="'+(cur===c.id?'cur':'')+'"><span class="dot '+(p>=1?'d':p>0?'p':'')+'"></span>'+(C.indexOf(c)+1)+'. '+esc(c.title)+'</a>';
  });
  h+='<div class="wk">إضافي</div><a href="#/project" class="'+(cur==='project'?'cur':'')+'">🧩 مشروع الـ CV (Side Quests)</a><a href="#/about" class="'+(cur==='about'?'cur':'')+'">ℹ️ عن الكورس وحدوده</a>';
  $('#side').innerHTML=h;
  $('#topBar').style.width=Math.round(total()*100)+'%';
}

function home(){
  var h='<h1>اتعلّم DevSecOps من الصفر 🚀</h1>';
  h+='<div class="card"><p>الموقع ده مجاني بالكامل. بتبدأ من إنك متعرفش حاجة عن الكمبيوتر، ولحد مشروع حقيقي تحطه في الـ CV. كل فصل فيه: شرح بسيط، فيديو كامل مجاني من قنوات معروفة، كويز، وكويز كبير في الآخر، ومعمل (Lab) مجاني، و<b>Side Quest</b> بتبني بيه جزء من المشروع.</p>';
  h+='<p><span class="tag">المرحلة 1: أول 4 أسابيع (10 فصول)</span><span class="tag">تقدمك محفوظ على جهازك</span></p>';
  h+='<p>تقدمك الكلي: <b>'+Math.round(total()*100)+'%</b></p></div>';
  h+='<div class="warn"><b>صراحة:</b> الكورس ده بيدّيك أساس عملي ومشروع تعرضه. هو <b>مش بيضمن وظيفة</b>. التوظيف بيعتمد على السوق، التقديم، والمقابلات. المرحلة 1 بتغطي الأساسيات المطلوبة قبل أول تقديم، وفي مواضيع تانية (Python, Terraform, AWS, Jenkins...) لسه جاية.</div>';
  h+='<h2>الفصول</h2><div class="grid">';
  C.forEach(function(c,i){var p=pct(c);h+='<a class="chcard" href="#/c/'+c.id+'"><small>الأسبوع '+c.week+' · '+c.hours+' ساعة تقريبًا</small><b>'+(i+1)+'. '+esc(c.title)+'</b><small dir="ltr" style="text-align:right">'+esc(c.en)+'</small><div class="mini"><i style="width:'+Math.round(p*100)+'%"></i></div></a>'});
  h+='</div>';
  h+='<div class="card"><b>إزاي تذاكر؟</b><ol class="steps"><li>اقرا الشرح (5-10 دقايق).</li><li>اتفرج على الفيديو وطبّق معاه. شغّله 360p لو النت ضعيف.</li><li>حل الكويز السريع. مش هتتحاسب، بتتعلم من الأخطاء.</li><li>اعمل المعمل (Lab).</li><li>اعمل الـ Side Quest وارفعه على GitHub.</li><li>حل الكويز الكبير (محتاج 70% للنجاح، وتقدر تعيد).</li></ol></div>';
  h+='<div class="card"><button class="btn sec" id="exp">⬇️ احفظ تقدمك (ملف)</button> <label class="btn sec">⬆️ استرجاع تقدم<input type="file" id="imp" accept="application/json" hidden></label> <button class="btn sec" id="rst">🗑️ مسح التقدم</button><p class="exp">التقدم محفوظ في المتصفح (localStorage). لو مسحت بيانات المتصفح أو غيّرت الجهاز هيضيع، فاحفظ نسخة.</p></div>';
  return h;
}

function video(v,label){
  if(!v) return '';
  var id=v.id;
  return '<div class="card"><b>'+label+'</b><div>'+esc(v.title)+'</div><div class="exp">القناة: '+esc(v.channel)+'</div><div class="video" data-vid="'+id+'"><button class="btn" style="position:absolute;inset:0;margin:auto;width:70%;height:56px;max-height:70%" data-load="'+id+'">▶ شغّل الفيديو هنا</button></div><a href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener">افتح على YouTube ↗</a><p class="exp">'+(v.note||'')+'</p></div>';
}

function quiz(id,kind,title,qs){
  return '<div class="card" id="quiz-'+kind+'"><h2>'+title+'</h2><div class="exp">'+qs.length+' سؤال · محتاج 70% للنجاح · تقدر تعيد وبتتغير ترتيب الاختيارات.</div><div id="qbox-'+kind+'"></div></div>';
}
function runQuiz(c,kind){
  var qs=c[kind], box=$('#qbox-'+kind), idx=0, score=0, order=shuffle(qs.map(function(_,i){return i}));
  function show(){
    if(idx>=order.length){
      var ratio=score/qs.length, pass=ratio>=PASS;
      var s=st(c.id); if(s[kind]===null||ratio>s[kind]){s[kind]=ratio;save(P)}
      box.innerHTML='<p class="res">'+(pass?'✅ نجحت! ':'❌ لسه ')+score+' / '+qs.length+' ('+Math.round(ratio*100)+'%)</p><p>'+(pass?'برافو. كمّل للخطوة اللي بعدها.':'راجع الشرح والفيديو وجرب تاني. الإعادة جزء من التعلم.')+'</p><button class="btn" id="again-'+kind+'">🔁 أعد الكويز</button>';
      $('#again-'+kind).onclick=function(){runQuiz(c,kind)};
      nav(c.id);refreshChecklist(c);return;
    }
    var q=qs[order[idx]], opts=shuffle(q[1].map(function(t,i){return {t:t,ok:i===q[2]}}));
    var h='<div class="q"><div class="qt">سؤال '+(idx+1)+' من '+qs.length+':<br>'+q[0]+'</div>';
    opts.forEach(function(o,i){h+='<button class="opt" data-i="'+i+'">'+o.t+'</button>'});
    h+='<div class="exp" id="ex" hidden></div></div><div id="nx"></div>';
    box.innerHTML=h;
    var btns=box.querySelectorAll('.opt'),done=false;
    btns.forEach(function(b){b.onclick=function(){
      if(done)return;done=true;
      var o=opts[+b.dataset.i];
      btns.forEach(function(x,i){x.disabled=true;if(opts[i].ok)x.classList.add('right')});
      if(o.ok){score++}else{b.classList.add('wrong')}
      var ex=$('#ex');ex.hidden=false;ex.innerHTML=(o.ok?'✅ صح. ':'❌ غلط. ')+q[3];
      $('#nx').innerHTML='<button class="btn" id="nxt">'+(idx+1>=order.length?'شوف النتيجة':'السؤال اللي بعده')+'</button>';
      $('#nxt').onclick=function(){idx++;show()};
    }});
  }
  show();
}

function checklist(c){
  var s=st(c.id),h='<div class="card" id="cl"><b>تقدمك في الفصل</b>';
  var rows=[['read','قريت الشرح',s.read],['v1','اتفرجت على الفيديو',s.v1],['quick','عديت الكويز السريع',s.quick!==null&&s.quick>=PASS],['big','عديت الكويز الكبير',s.big!==null&&s.big>=PASS],['lab','خلّصت المعمل',s.lab],['side','خلّصت الـ Side Quest',c.side.steps.every(function(_,i){return s.side[i]})]];
  rows.forEach(function(r){h+='<div>'+(r[2]?'✅':'⬜')+' '+r[1]+'</div>'});
  return h+'</div>';
}
function refreshChecklist(c){var e=$('#cl');if(e)e.outerHTML=checklist(c)}

function chapter(id){
  var c=ch(id), i=C.indexOf(c), s=st(c.id);
  var h='<div><span class="tag">الأسبوع '+c.week+'</span><span class="tag">~'+c.hours+' ساعة</span></div><h1>'+(i+1)+'. '+esc(c.title)+'</h1><div class="exp" dir="ltr" style="text-align:right">'+esc(c.en)+'</div>';
  h+=checklist(c);
  h+='<h2>1) الشرح</h2><div class="card">';
  c.explain.forEach(function(p){h+='<p>'+p+'</p>'});
  h+='<label class="chk"><input type="checkbox" data-k="read" '+(s.read?'checked':'')+'><span>خلصت قراءة الشرح</span></label></div>';
  h+='<h2>2) الفيديو (كورس كامل مجاني)</h2>'+video(c.video,'الفيديو الأساسي');
  h+='<label class="chk"><input type="checkbox" data-k="v1" '+(s.v1?'checked':'')+'><span>اتفرجت على الفيديو الأساسي (أو الأجزاء المطلوبة)</span></label>';
  h+=video(c.video2,'فيديو إضافي (اختياري)');
  if(c.links){h+='<div class="card"><b>مصادر رسمية مجانية:</b><ul>';c.links.forEach(function(l){h+='<li><a href="'+l.u+'" target="_blank" rel="noopener">'+esc(l.t)+' ↗</a></li>'});h+='</ul></div>'}
  h+='<h2>3) كويز سريع</h2>'+quiz(c.id,'quick','كويز سريع بعد الفيديو',c.quick);
  h+='<h2>4) المعمل (Lab) المجاني</h2><div class="card"><b>'+esc(c.lab.title)+'</b><div class="exp">التكلفة: '+c.lab.cost+'</div><p><a class="btn" href="'+c.lab.url+'" target="_blank" rel="noopener">افتح المعمل ↗</a></p><ol class="steps">';
  c.lab.steps.forEach(function(x){h+='<li>'+x+'</li>'});
  h+='</ol><label class="chk"><input type="checkbox" data-k="lab" '+(s.lab?'checked':'')+'><span>خلّصت المعمل</span></label></div>';
  h+='<h2>5) 🧩 '+esc(c.side.title)+'</h2><div class="card"><div class="info">'+c.side.why+' (جزء من مشروع الـ CV النهائي، شوف <a href="#/project">صفحة المشروع</a>)</div>';
  c.side.steps.forEach(function(x,j){h+='<label class="chk"><input type="checkbox" data-side="'+j+'" '+(s.side[j]?'checked':'')+'><span>'+x+'</span></label>'});
  if(c.side.code){c.side.code.forEach(function(f){h+='<div class="fn">'+esc(f.file)+'</div><pre><code>'+esc(f.text)+'</code></pre>'})}
  if(c.side.note)h+='<div class="warn">'+c.side.note+'</div>';
  h+='<div><b>الناتج المطلوب:</b> '+c.side.deliver+'</div></div>';
  h+='<h2>6) الكويز الكبير</h2>'+quiz(c.id,'big','كويز الفصل الكبير',c.big);
  h+='<div class="nav2">'+(i>0?'<a class="btn sec" href="#/c/'+C[i-1].id+'">→ الفصل السابق</a>':'<span></span>')+(i<C.length-1?'<a class="btn" href="#/c/'+C[i+1].id+'">الفصل اللي بعده ←</a>':'<a class="btn" href="#/project">مشروع الـ CV ←</a>')+'</div>';
  return h;
}

function project(){
  var h='<h1>🧩 Side Quests ومشروع الـ CV</h1><div class="card"><p>الفكرة: بدل ما تتعلم أدوات منفصلة، بتبني <b>مشروع واحد</b> طول الكورس. كل فصل بيضيف قطعة، وفي الآخر عندك Repo على GitHub فيه تطبيق Node.js صغير، Dockerfile، Pipeline في GitHub Actions، ملفات Kubernetes، وفحوصات أمنية (Gitleaks, Trivy, CodeQL).</p><p>اسم الـ Repo المقترح: <code>secure-devsecops-pipeline</code></p></div>';
  h+='<h2>الخريطة</h2><div class="card"><ol class="steps">';
  C.forEach(function(c,i){var s=st(c.id),d=c.side.steps.every(function(_,j){return s.side[j]});h+='<li>'+(d?'✅ ':'⬜ ')+'<a href="#/c/'+c.id+'">'+esc(c.side.title)+'</a> <span class="exp">'+esc(c.side.deliver)+'</span></li>'});
  h+='</ol></div>';
  h+='<h2>الشكل النهائي للـ Repo</h2><pre><code>secure-devsecops-pipeline/\n├── app/\n│   ├── server.js\n│   ├── test.js\n│   ├── package.json\n│   └── Dockerfile\n├── k8s/\n│   ├── deployment.yaml\n│   └── service.yaml\n├── scripts/healthcheck.sh\n├── docs/ (linux-notes, network, threat-model, screenshots)\n├── .github/\n│   ├── workflows/ci.yml\n│   └── dependabot.yml\n├── docker-compose.yml\n├── SECURITY.md\n└── README.md</code></pre>';
  h+='<div class="warn">المشروع بيبين مهاراتك، لكنه مش بيضمن وظيفة. اكتب في الـ CV بس اللي عملته فعلًا وكن مستعد تشرحه في المقابلة.</div>';
  return h;
}

function about(){
  return '<h1>عن الكورس وحدوده</h1><div class="card"><p><b>إيه اللي موجود (المرحلة 1):</b> 10 فصول تغطي أول 4 أسابيع من خطة المواضيع الأساسية قبل التقديم: Linux, Bash, Networking, Git, YAML, DevOps, Docker, CI/CD, GitHub Actions, Kubernetes, مفاهيم DevSecOps, OWASP Top 10, Trivy, Gitleaks, SonarQube/CodeQL، ومشروع للـ CV.</p><p><b>اللي لسه مش موجود:</b> Python, Terraform, AWS, Jenkins, Helm, Ansible, Vault ومواضيع الأمان المتقدمة (المرحلة 2).</p></div><div class="warn"><b>حدود صريحة:</b><ul><li>الفيديوهات من قنوات معروفة (freeCodeCamp, TechWorld with Nana, Traversy Media). اتأكدنا إن كل فيديو موجود، لكن ما شاهدناهمش كاملين، فلو لقيت جزء قديم أو غير مناسب بلّغنا.</li><li>مفيش كورس فيديو كامل من قناة كبيرة لـ Trivy/Gitleaks/SonarQube، فاستخدمنا الوثائق الرسمية.</li><li>اللينكات المجانية للمعامل (Killercoda, Play with Docker, PortSwigger...) ممكن تتغير شروطها، وبعضها بيطلب حساب مجاني.</li><li>الأكواد في الـ Side Quests متكتبة كأمثلة، ومش متجربة على بيئتك. جرّبها وصلّح حسب الأخطاء. ده جزء من التعلم.</li><li>المعلومات الأمنية (زي ترتيب OWASP Top 10) ممكن تتحدث، راجع المصدر الرسمي.</li><li><b>الكورس ده مش بيضمن وظيفة.</b></li></ul></div>';
}

function render(){
  var hash=location.hash||'#/', m=hash.match(/^#\/c\/(c\d+)$/), app=$('#app'), cur='home';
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
  runQuiz(c,'quick');runQuiz(c,'big');
}
function bindHome(){
  $('#exp').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(P)],{type:'application/json'}));a.download='devsecops-progress.json';a.click()};
  $('#imp').onchange=function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{P=JSON.parse(r.result);save(P);render()}catch(x){alert('الملف مش سليم')}};r.readAsText(f)};
  $('#rst').onclick=function(){if(confirm('تمسح كل تقدمك؟')){P={};save(P);render()}};
}
$('#menuBtn').onclick=function(){$('#side').classList.toggle('open')};
window.addEventListener('hashchange',render);
render();
})();
