// Phase 2 loader: each chapter holds both languages. Registers base (Arabic), EN override and DEEP sections.
window.EN=window.EN||{};window.DEEP=window.DEEP||{en:{},ar:{}};window.CHAPTERS=window.CHAPTERS||[];
window.P2WEEKS={en:{5:['Code, web and data','Python, web and REST APIs, SQL'],6:['Cloud and delivery tools','AWS basics, Helm, Jenkins'],7:['Infrastructure as Code','Terraform and Ansible'],8:['Security foundations','Cryptography, TLS, authentication, web app security'],9:['Advanced DevSecOps','SAST and SCA, secrets and policy, Kubernetes and cloud security'],10:['Operate and get hired','Monitoring, incident response, compliance, interviews and portfolio']},
ar:{5:['كود وويب وبيانات','Python والويب و REST APIs و SQL'],6:['Cloud وأدوات التسليم','أساسيات AWS و Helm و Jenkins'],7:['Infrastructure as Code','Terraform و Ansible'],8:['أساسيات الأمان','Cryptography و TLS و Authentication وأمان تطبيقات الويب'],9:['DevSecOps المتقدم','SAST و SCA والـ secrets والـ policies وأمان Kubernetes والـ cloud'],10:['التشغيل والتوظيف','Monitoring و Incident response و Compliance والمقابلات والـ portfolio']}};
window.addP2=function(m){
  var a=m.ar,e=m.en;
  window.CHAPTERS.push({id:m.id,week:m.week,hours:m.hours,title:a.title,en:e.title,explain:a.explain,video:Object.assign({},m.video,{note:a.videoNote}),video2:m.video2?Object.assign({},m.video2,{note:a.video2Note}):null,quick:a.quick,big:a.big,lab:{title:a.lab.title,url:m.lab.url,cost:a.lab.cost,steps:a.lab.steps},side:{title:a.side.title,why:a.side.why,steps:a.side.steps,code:m.side.code,note:a.side.note,deliver:a.side.deliver}});
  window.EN[m.id]={title:e.title,explain:e.explain,quick:e.quick,big:e.big,video:{channel:m.video.channel,note:e.videoNote,title:m.video.title},lab:{url:m.lab.url,title:e.lab.title,cost:e.lab.cost,steps:e.lab.steps},side:{title:e.side.title,why:e.side.why,steps:e.side.steps,deliver:e.side.deliver,note:e.side.note}};
  if(m.video2)window.EN[m.id].video2={note:e.video2Note,title:m.video2.title};
  window.DEEP.en[m.id]=e.deep;window.DEEP.ar[m.id]=a.deep;
};
