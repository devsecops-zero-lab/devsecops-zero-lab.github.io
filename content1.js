// المحتوى: الفصول 1-5
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push(
{
 id:"c1", week:1, hours:"4-6", title:"الكمبيوتر والسيرفر وإيه هو DevOps", en:"Computers, Servers & What is DevOps",
 explain:[
  "<b>الكمبيوتر</b> فيه 4 حاجات أساسية: <b>CPU</b> (المخ اللي بينفذ الأوامر)، <b>RAM</b> (الذاكرة السريعة المؤقتة، بتتمسح لما الجهاز يقفل)، <b>Disk</b> (التخزين الدايم)، و<b>Network card</b> (الاتصال بالشبكة). فوقهم بيشتغل <b>Operating System</b> (نظام التشغيل) زي Windows أو Linux.",
  "<b>السيرفر (Server)</b> هو كمبيوتر عادي برضه، بس شغال 24 ساعة وبيرد على طلبات من كمبيوترات تانية. لما تفتح موقع، المتصفح (<b>Client</b>) بيبعت طلب (<b>Request</b>) والسيرفر بيرد (<b>Response</b>).",
  "<b>الـ Application</b> هو البرنامج اللي المطورين (Developers) بيكتبوه. الـ <b>Source Code</b> بيتحول لحاجة تشتغل على سيرفر. الشغل ده فيه خطوات: كتابة الكود، اختباره (<b>Test</b>)، بناؤه (<b>Build</b>)، ونشره (<b>Deploy</b>).",
  "<b>DevOps</b> مش أداة. هو أسلوب شغل بيجمع فريق الـ Development (بيكتب) والـ Operations (بيشغّل) عشان الكود يوصل للمستخدم بسرعة وبشكل ثابت. بنعمل كده بالأتمتة (<b>Automation</b>): بدل ما حد ينفذ الخطوات بإيده كل مرة، بنكتبها في سكريبت أو <b>Pipeline</b> بتشتغل لوحدها.",
  "<b>DevSecOps</b> = DevOps + <b>Security</b>. الفكرة إن الأمان ما يجيش في الآخر، لكن بنحطه في كل خطوة من الأول. ده اسمه <b>Shift Left</b> (ندفع الفحص الأمني لبداية الطريق). كل ما اكتشفت الثغرة بدري، تصليحها أرخص.",
  "<b>الـ Cloud</b> معناه إنك بتأجر كمبيوترات (سيرفرات) من شركة زي AWS أو Azure بدل ما تشتري جهاز. مش هنحتاجه في أول 4 أسابيع.",
  "<b>الخلاصة:</b> أي حاجة هنتعلمها بعد كده (Linux, Docker, Kubernetes, CI/CD) هي أدوات لخدمة الفكرة دي: نوصّل كود لسيرفر بسرعة، بأتمتة، وبأمان."
 ],
 video:{id:"4m9j6hlbf4g", title:"IT Fundamentals Course – Hardware, Cloud, DevOps, Networking, Security, Databases, DNS, Git, Linux", channel:"freeCodeCamp.org", note:"كورس طويل. للفصل ده كفاية أول ساعتين (المفاهيم). باقيه هتغطيه في الفصول الجاية. شغّله على 360p لو النت ضعيف."},
 video2:{id:"Wvf0mBNGjXY", title:"DevOps Prerequisites Course - Getting started with DevOps", channel:"freeCodeCamp.org", note:"اختياري: فيديو تاني بيشرح DevOps من الأول."},
 quick:[
  ["إيه الفرق بين RAM و Disk؟",["RAM بتخزن الملفات للأبد وDisk مؤقت","RAM سريعة ومؤقتة، وDisk تخزين دايم","هما نفس الحاجة","RAM للإنترنت وDisk للصوت"],1,"RAM بتتمسح لما الجهاز يقفل، والـ Disk بيحتفظ بالملفات."],
  ["السيرفر (Server) هو:",["نوع خاص من الفيروسات","كمبيوتر بيرد على طلبات كمبيوترات تانية","برنامج لتصميم المواقع","كابل شبكة"],1,"السيرفر كمبيوتر شغال باستمرار وبيخدم الـ Clients."],
  ["DevOps معناه أساسًا:",["برنامج لازم تشتريه","لغة برمجة","أسلوب شغل بيجمع الـ Dev والـ Ops وبيعتمد على الأتمتة","وظيفة مدير الشبكة بس"],2,"DevOps ثقافة وأسلوب شغل، والأدوات بتخدمه."],
  ["Shift Left في DevSecOps يعني:",["نأجّل الأمان لآخر المشروع","نحط الفحص الأمني من بداية الدورة","نشيل الأمان","نكتب الكود من الشمال لليمين"],1,"كل ما اكتشفت المشكلة بدري، تصليحها أرخص وأسهل."]
 ],
 big:[
  ["الـ Pipeline في DevOps هو:",["سلسلة خطوات أوتوماتيك (Build, Test, Deploy)","كابل إنترنت","نوع من قواعد البيانات","جزء من الـ CPU"],0,"الـ Pipeline بينفذ الخطوات تلقائيًا كل مرة الكود يتغير."],
  ["لما المتصفح يفتح موقع، المتصفح بيبقى:",["Server","Client","Compiler","Firewall"],1,"المتصفح هو الـ Client اللي بيبعت Request."],
  ["أي من دول مثال على Automation؟",["تنفيذ 10 أوامر بإيدك كل مرة","سكريبت بينفذ نفس الأوامر لوحده","كتابة الأوامر في ورقة","التأجيل لبكرة"],1,"الأتمتة تقلل الأخطاء البشرية وتوفر وقت."],
  ["أول خطوة منطقية لنشر تطبيق:",["Deploy من غير Test","كتابة الكود ثم Build وTest ثم Deploy","Deploy ثم كتابة الكود","شراء سيرفر ثاني"],1,"الترتيب الطبيعي: Code → Build → Test → Deploy."],
  ["الـ Operating System دوره:",["بيدير الهاردوير وبيشغل البرامج","بيصمم المواقع","بيخزن الباسوردات","بيعمل Backup بس"],0,"نظام التشغيل هو الوسيط بين البرامج والهاردوير."],
  ["ليه DevSecOps بيحط الأمان من البداية؟",["عشان يبطّأ الشغل","لأن تصليح الثغرة بعد النشر أغلى وأخطر","لأن الأمان مش مهم","عشان الـ Cloud بيطلب كده"],1,"اكتشاف مبكر = تكلفة أقل ومخاطر أقل."]
 ],
 lab:{title:"أول Terminal حقيقي في المتصفح (Killercoda Ubuntu Playground)", url:"https://killercoda.com/playgrounds/scenario/ubuntu", cost:"مجاني (محتاج حساب مجاني أو تسجيل بـ GitHub)",
  steps:["افتح اللينك واستنى الـ Terminal يشتغل.","اكتب <code>whoami</code> و <code>hostname</code> و <code>uname -a</code> وشوف الناتج.","اكتب <code>free -h</code> (الـ RAM) و <code>df -h</code> (الـ Disk) و <code>nproc</code> (عدد الـ CPU cores).","اكتب <code>curl -I https://example.com</code> وشوف الـ Response (إنت هنا Client بتكلم Server).","اكتب في ورقة: إيه اللي فهمته من كل ناتج؟"]},
 side:{title:"Side Quest 1: افتح مشروعك على GitHub", why:"ده بداية مشروع الـ CV بتاعك. هيكبر كل فصل.", steps:[
  "اعمل حساب GitHub مجاني لو ما عندكش، وفعّل 2FA.",
  "اعمل Repository جديد اسمه <code>secure-devsecops-pipeline</code> (Public) وحط فيه ملف README.md.",
  "في الـ README اكتب: اسم المشروع، وفقرتين بالإنجليزي: المشروع بيعمل إيه (تطبيق Node.js صغير بيتبني ويتفحص أمنيًا أوتوماتيك)، والخطة (Linux → Docker → CI/CD → Kubernetes → Security scans).",
  "اعمل أول Commit من واجهة GitHub (Add file → Create new file) وراجع تبويب Commits."
 ], deliver:"Repo عام على GitHub فيه README."}
},
{
 id:"c2", week:1, hours:"6-8", title:"Linux من الصفر", en:"Linux Fundamentals",
 explain:[
  "<b>Linux</b> نظام تشغيل، وأغلب السيرفرات في العالم شغالة عليه. عشان كده أي DevOps/DevSecOps لازم يبقى مرتاح فيه. مش هتستخدم واجهة رسومية على السيرفر، هتستخدم <b>Terminal</b> (سطر الأوامر).",
  "<b>الـ Distribution</b> (توزيعة) نسخة من Linux: Ubuntu و Debian و CentOS. ابدأ بـ <b>Ubuntu</b>. أسهل طريقة تجرب: <b>WSL2</b> على Windows، أو Virtual Machine، أو الـ Terminal في المتصفح (Killercoda).",
  "<b>الملفات والفولدرات:</b> كل حاجة تحت <code>/</code> (الـ root). مهم تعرف: <code>/home</code> (ملفات المستخدمين) و <code>/etc</code> (ملفات الإعدادات) و <code>/var/log</code> (اللوجات) و <code>/tmp</code>.",
  "<b>أهم الأوامر:</b> <code>pwd</code> (إنت فين) · <code>ls -la</code> (اعرض الملفات) · <code>cd</code> (انتقل) · <code>mkdir</code> · <code>touch</code> · <code>cp</code> · <code>mv</code> · <code>rm</code> (احذر، مفيش سلة محذوفات) · <code>cat</code> · <code>less</code> · <code>grep</code> (دور على نص) · <code>find</code> · <code>man</code> (دليل أي أمر).",
  "<b>الصلاحيات (Permissions):</b> كل ملف له owner و group و others، وكل واحد عنده <code>r</code> قراءة <code>w</code> كتابة <code>x</code> تنفيذ. <code>chmod 755 file</code> و <code>chown user file</code>. الأمر <code>sudo</code> بينفذ بصلاحيات الـ root (الأدمن). <b>مبدأ أمني:</b> أقل صلاحية تكفي (Least Privilege).",
  "<b>العمليات (Processes):</b> <code>ps aux</code> و <code>top</code> و <code>kill PID</code>. <b>الخدمات (Services):</b> <code>systemctl status nginx</code> و <code>start</code> و <code>stop</code>.",
  "<b>الحزم (Packages):</b> <code>sudo apt update</code> ثم <code>sudo apt install nginx</code>. <b>الأنابيب (Pipes):</b> <code>ls | grep txt</code> بتوصل ناتج أمر بمدخل أمر تاني.",
  "<b>المستخدمين:</b> <code>useradd</code> و <code>passwd</code> و <code>id</code>. شغّل التطبيقات بمستخدم عادي مش root، ده بيتكرر في Docker وKubernetes."
 ],
 video:{id:"sWbUDq4S6Y8", title:"Introduction to Linux – Full Course for Beginners", channel:"freeCodeCamp.org", note:"6 ساعات. مش لازم تخلصه كله مرة واحدة. قسّمه على يومين وطبق وإنت بتشوف."},
 video2:{id:"ZtqBQ68cfJc", title:"The 50 Most Popular Linux & Terminal Commands - Full Course for Beginners", channel:"freeCodeCamp.org", note:"اختياري: مراجعة سريعة للأوامر."},
 quick:[
  ["أمر بيعرض الفولدر اللي إنت فيه حاليًا:",["ls","pwd","cd","cat"],1,"pwd = print working directory."],
  ["الأمر اللي بيدور على كلمة جوه ملف:",["grep","mkdir","chmod","top"],0,"مثال: grep error app.log"],
  ["<code>chmod +x script.sh</code> بيعمل إيه؟",["بيمسح الملف","بيدي الملف صلاحية تنفيذ","بيغير اسمه","بينسخه"],1,"x = execute."],
  ["فين غالبًا بتلاقي ملفات الإعدادات في Linux؟",["/etc","/tmp","/dev/null","/boot/music"],0,"/etc للإعدادات و /var/log للوجات."]
 ],
 big:[
  ["الأمر الصح لتثبيت nginx على Ubuntu:",["sudo apt install nginx","install nginx","sudo run nginx","apt delete nginx"],0,"apt هو مدير الحزم في Ubuntu/Debian."],
  ["ls | grep txt معناها:",["اعرض الملفات اللي اسمها فيه txt","امسح ملفات txt","انسخ txt","اعرض الـ RAM"],0,"الـ pipe بيبعت ناتج ls لـ grep."],
  ["الصلاحية 755 معناها:",["Owner كامل، والباقي قراءة وتنفيذ","الكل كتابة فقط","محدش يقرا","Owner قراءة فقط"],0,"7=rwx, 5=r-x."],
  ["ليه نتجنب تشغيل التطبيقات بـ root؟",["عشان أبطأ","لأن اختراق التطبيق هيدي المهاجم صلاحيات كاملة","لأن Linux بيمنع","مفيش سبب"],1,"Least Privilege: أقل صلاحية تكفي."],
  ["الأمر لمتابعة آخر سطور ملف لوج لحظيًا:",["tail -f app.log","head app.log","rm app.log","ls app.log"],0,"tail -f بيتابع الملف وهو بيتكتب."],
  ["أمر بيوقف عملية رقمها 1234:",["kill 1234","stop 1234","cd 1234","grep 1234"],0,"kill PID."]
 ],
 lab:{title:"OverTheWire Bandit (ألعاب Linux للمبتدئين)", url:"https://overthewire.org/wargames/bandit/", cost:"مجاني، من غير حساب (بتدخل بـ SSH من أي Terminal)",
  steps:["اقرا صفحة Level 0 واتصل بـ SSH زي ما مكتوب (على Windows استخدم WSL أو PowerShell).","خلّص Level 0 لحد Level 10 على الأقل. كل Level بيدّيك باسورد اللي بعده.","استخدم <code>man</code> لما تعلق، وادوّر على الأوامر: cat, ls, find, grep, file, du.","اكتب في ملف ملاحظات: كل Level استخدمت فيه أمر إيه."]},
 side:{title:"Side Quest 2: Linux Cheat Sheet في الـ Repo", why:"توثيق مشروعك بيبين إنك فاهم، مش حافظ.", steps:[
  "في Repo المشروع اعمل فولدر <code>docs</code> وجواه ملف <code>linux-notes.md</code>.",
  "اكتب بالإنجليزي أهم 20 أمر استخدمتهم في Bandit، مع سطر لكل واحد: بيعمل إيه ومثال.",
  "اكتب قسم قصير \"Linux permissions\" بتشرح فيه chmod 755 وchmod 600 ومتى نستخدم كل واحد.",
  "اعمل Commit برسالة واضحة: <code>docs: add linux notes</code>."
 ], deliver:"ملف docs/linux-notes.md في الـ Repo."}
},
{
 id:"c3", week:1, hours:"4-5", title:"Bash Scripting والأتمتة", en:"Bash Scripting",
 explain:[
  "<b>Bash</b> هو الـ Shell اللي بتكتب فيه الأوامر. <b>الـ Script</b> ملف فيه أوامر بتتنفذ ورا بعض، وده أول شكل من أشكال الأتمتة (Automation).",
  "أول سطر في أي سكريبت: <code>#!/usr/bin/env bash</code> (اسمه <b>shebang</b>). بعدين <code>chmod +x script.sh</code> وشغّله بـ <code>./script.sh</code>.",
  "<b>المتغيرات (Variables):</b> <code>NAME=\"Youssif\"</code> (من غير مسافات حوالين =) وبتستخدمها بـ <code>echo \"Hi $NAME\"</code>. <b>Arguments:</b> <code>$1</code> أول معامل و <code>$#</code> عددهم.",
  "<b>الشروط:</b> <code>if [ -f file.txt ]; then echo yes; else echo no; fi</code>. <b>اللوب:</b> <code>for f in *.log; do echo $f; done</code>.",
  "<b>Exit codes:</b> أي أمر بيرجع رقم. <code>0</code> = نجح، أي رقم تاني = فشل. اتشيك عليه بـ <code>$?</code>. ده أساس إن الـ Pipeline تفشل لما خطوة تفشل.",
  "ضيف في أول السكريبت <code>set -euo pipefail</code>: بيوقف السكريبت عند أول خطأ أو متغير مش معرّف. ممارسة أمان وثبات مهمة.",
  "<b>أمان:</b> دايمًا حط المتغيرات بين \"علامتي تنصيص\" (<code>\"$var\"</code>)، ولا تحط باسوردات جوه السكريبت."
 ],
 video:{id:"tK9Oc6AEnR4", title:"Bash Scripting Tutorial for Beginners", channel:"freeCodeCamp.org (المدرّب: Herbertech)", note:"كورس قصير نسبيًا. اكتب الأمثلة بإيدك."},
 video2:{id:"mABpAI-pCw0", title:"Command Line Basics for Beginners - Full Course", channel:"freeCodeCamp.org", note:"اختياري لو لسه الـ Terminal غريب عليك."},
 quick:[
  ["أول سطر في Bash script بيبقى:",["#!/usr/bin/env bash","<bash>","//bash","import bash"],0,"ده الـ shebang."],
  ["Exit code بصفر معناه:",["فشل","نجاح","خطأ في الشبكة","السكريبت لسه شغال"],1,"0 = success."],
  ["أي سطر تعريف متغير صحيح في Bash؟",["NAME = \"a\"","NAME=\"a\"","$NAME=\"a\"","var NAME=\"a\""],1,"من غير مسافات حوالين علامة ="],
  ["<code>set -e</code> بتعمل إيه؟",["تخلي السكريبت يقف عند أول أمر يفشل","تمسح الملفات","تفتح الإنترنت","تغير الباسورد"],0,"عشان ما يكملش على غلط."]
 ],
 big:[
  ["الأمر لتشغيل script.sh بعد ما تدّيله صلاحية:",["./script.sh","run script.sh","open script.sh","cat script.sh"],0,"./ بتشغل الملف من الفولدر الحالي."],
  ["معنى <code>$1</code>:",["أول Argument اتبعت للسكريبت","رقم الخطأ","اسم السكريبت","عدد الملفات"],0,"$1 أول معامل."],
  ["الصح لكتابة شرط:",["if [ -f a.txt ]; then ... fi","if (a.txt) {}","when a.txt:","if a.txt then end"],0,"الشرط في Bash بينتهي بـ fi."],
  ["ليه نحط المتغير بين تنصيص \"$var\"؟",["عشان الشكل","عشان نتجنب مشاكل المسافات والحقن (Injection)","عشان أسرع","مفيش فرق"],1,"من غير تنصيص، المسافات والرموز ممكن تتفسر غلط."],
  ["أمر بيعرض عدد سطور ملف:",["wc -l file","ls -l file","cat -n","size file"],0,"wc -l."],
  ["ليه نتجنب كتابة باسورد داخل السكريبت؟",["لأنه بيبطّأ","لأن أي حد يشوف الكود (أو Git history) هيشوف الباسورد","لأن Bash مش بيقبل","مفيش مشكلة"],1,"الأسرار (Secrets) بتتحط في متغيرات بيئة أو Secret manager."]
 ],
 lab:{title:"Exercism Bash Track (تمارين مع تصحيح)", url:"https://exercism.org/tracks/bash", cost:"مجاني (حساب مجاني، ممكن تمارس من المتصفح)",
  steps:["اعمل حساب Exercism مجاني وادخل Bash track.","حل أول 5 تمارين: Hello World, Error Handling, Leap, Two Fer, Raindrops.","استخدم الـ online editor لو معندكش بيئة محلية.","لما تعلق، اقرا الـ hints قبل الحل المثالي."]},
 side:{title:"Side Quest 3: سكريبت Health Check", why:"سكريبتات صغيرة زي دي بتبان كويس في الـ CV.", steps:[
  "اعمل فولدر <code>scripts</code> وفيه ملف <code>healthcheck.sh</code>.",
  "السكريبت يستقبل URL كـ argument، ويعمل <code>curl -fsS -o /dev/null -w \"%{http_code}\" \"$1\"</code>، ويطبع OK لو الكود 200، وإلا يطبع FAIL ويخرج بـ <code>exit 1</code>.",
  "حط <code>set -euo pipefail</code> في أول السكريبت، وجرب: <code>./scripts/healthcheck.sh https://example.com</code>.",
  "ضيف في الـ README قسم Scripts بيشرح استخدامه، واعمل Commit."
 ], deliver:"scripts/healthcheck.sh شغال ومتوثق."}
},
{
 id:"c4", week:1, hours:"5-6", title:"أساسيات الشبكات", en:"Networking Basics",
 explain:[
  "<b>الشبكة (Network)</b> هي أجهزة متوصلة ببعض. كل جهاز له <b>IP Address</b> (عنوانه، زي <code>192.168.1.10</code>). الـ <b>DNS</b> زي دليل التليفونات: بيحوّل اسم موقع (<code>google.com</code>) لعنوان IP.",
  "<b>الـ Port</b> هو باب على الجهاز لخدمة معينة. IP هو عنوان العمارة والـ Port رقم الشقة. أشهرهم: <code>80</code> HTTP · <code>443</code> HTTPS · <code>22</code> SSH · <code>53</code> DNS · <code>3306</code> MySQL.",
  "<b>البروتوكولات:</b> <b>TCP</b> بيضمن توصيل البيانات بالترتيب (بيعمل Handshake)، و<b>UDP</b> أسرع بس من غير ضمان. <b>HTTP</b> للويب، و<b>HTTPS</b> هو HTTP مشفّر بـ TLS. <b>SSH</b> لدخول آمن على سيرفر.",
  "<b>الـ Request:</b> فيه Method (<code>GET</code> اقرا، <code>POST</code> ابعت) وURL وHeaders. <b>الـ Response:</b> فيه Status code: <code>200</code> تمام · <code>301</code> تحويل · <code>403</code> ممنوع · <code>404</code> مش موجود · <code>500</code> خطأ في السيرفر.",
  "<b>الـ Firewall</b> بيسمح أو بيمنع الاتصال حسب IP وPort. مبدأ أمني: اقفل كل الـ Ports إلا اللي محتاجها.",
  "<b>Subnet و CIDR:</b> <code>192.168.1.0/24</code> معناها شبكة فيها 256 عنوان (254 قابلين للاستخدام). مش لازم تتعمق دلوقتي، بس افهم الفكرة.",
  "<b>أدوات:</b> <code>ping</code> (هل الجهاز رد؟) · <code>curl</code> (ابعت HTTP request) · <code>dig</code> أو <code>nslookup</code> (DNS) · <code>ss -tulpn</code> (الـ Ports المفتوحة على جهازك) · <code>traceroute</code>.",
  "<b>الـ Localhost:</b> العنوان <code>127.0.0.1</code> هو جهازك نفسه. لما تشغل تطبيق على <code>localhost:3000</code> يبقى بيسمع على Port 3000. هتحتاج الفكرة دي جامد في Docker."
 ],
 video:{id:"qiQR5rTSshw", title:"Computer Networking Course - Network Engineering [CompTIA Network+ Exam Prep]", channel:"freeCodeCamp.org (المدرّب: Chris Greer)", note:"كورس طويل جدًا (حوالي 9 ساعات) ومعمق. للمبتدئ اتفرج على الأجزاء الأولى (IP, DNS, TCP/UDP, HTTP) وكمّل الباقي على راحتك. لو حسيت إنه ثقيل، الفيديو التاني أخف."},
 video2:null,
 quick:[
  ["الـ DNS وظيفته:",["يحوّل اسم الموقع لعنوان IP","يشفّر الباسورد","يسرّع الـ CPU","يمنع الفيروسات"],0,"DNS = دليل الأسماء."],
  ["Port 443 بيستخدم لـ:",["HTTPS","SSH","FTP","DNS"],0,"443 = HTTPS، 22 = SSH، 80 = HTTP."],
  ["Status code 404 معناه:",["نجاح","الصفحة مش موجودة","خطأ في السيرفر","ممنوع"],1,"404 Not Found."],
  ["العنوان 127.0.0.1 هو:",["جهازك نفسه (localhost)","سيرفر جوجل","الراوتر","DNS"],0,"localhost."]
 ],
 big:[
  ["الفرق بين TCP و UDP:",["TCP مضمون بالترتيب، UDP أسرع من غير ضمان","UDP أأمن دايمًا","هما نفس الحاجة","TCP للصوت فقط"],0,"TCP بيعمل handshake ويعيد الإرسال."],
  ["HTTPS مختلف عن HTTP لأنه:",["بيشفّر الاتصال بـ TLS","أسرع بسبب الـ cache","مجاني بس","بيشتغل على UDP"],0,"التشفير بيحمي من التجسس والتعديل."],
  ["الأمر اللي بيوريك الـ Ports اللي بتسمع على جهازك Linux:",["ss -tulpn","ls -p","cat ports","kill -p"],0,"ss بيعرض الـ sockets."],
  ["أفضل ممارسة للـ Firewall:",["نفتح كل الـ Ports","نفتح بس اللي محتاجينه","نقفل الـ Firewall","نفتح 22 للكل دايمًا"],1,"Least Privilege برضه ينطبق على الشبكة."],
  ["Status code 500 معناه:",["مشكلة عند الـ Client","مشكلة داخل السيرفر","تم التحويل","نجاح"],1,"5xx = أخطاء السيرفر، 4xx = أخطاء الـ Client."],
  ["الـ CIDR /24 بيدّي تقريبًا كام عنوان؟",["256","24","1024","65536"],0,"2^(32-24) = 256."],
  ["لو تطبيقك شغال على Port 3000 على جهازك، تفتحه بـ:",["http://localhost:3000","https://localhost:80","ftp://3000","ssh://localhost"],0,"localhost + الـ Port."]
 ],
 lab:{title:"مختبر محلي: افحص شبكتك بنفسك (بدون أي موقع)", url:"https://killercoda.com/playgrounds/scenario/ubuntu", cost:"مجاني (على جهازك أو Killercoda). الرابط دليل Nmap الرسمي",
  steps:["على Terminal Linux/WSL: <code>ping -c 4 8.8.8.8</code> و <code>dig google.com</code> وشوف الـ IP.","<code>curl -I https://example.com</code> وحدد الـ Status code والـ Headers.","<code>ss -tulpn</code> وشوف أي Ports مفتوحة عندك.","شغل سيرفر بسيط: <code>python3 -m http.server 8000</code> وبعدين من Terminal تاني <code>curl localhost:8000</code> و <code>ss -tulpn | grep 8000</code>.","(اختياري) ثبت nmap وجرب <code>nmap -sT localhost</code> على جهازك بس. <b>ما تفحصش أجهزة أو مواقع مش بتاعتك أبدًا.</b>"]},
 side:{title:"Side Quest 4: وثّق شبكة مشروعك", why:"بتبين إنك فاهم الـ Ports والـ Traffic في مشروعك.", steps:[
  "اعمل ملف <code>docs/network.md</code> في الـ Repo.",
  "اكتب جدول بالإنجليزي: Service | Port | Protocol | Purpose (التطبيق: 3000 TCP HTTP، الـ Health endpoint: نفس البورت).",
  "الصق ناتج <code>ss -tulpn</code> بعد ما تشغّل سيرفر بسيط، واكتب سطرين بتشرح فيهم إيه المفتوح وليه.",
  "اكتب قاعدة Firewall مقترحة (مثال: allow 22 من IP بتاعي بس، allow 443، deny باقي الـ inbound)."
 ], deliver:"ملف docs/network.md."}
},
{
 id:"c5", week:1, hours:"5-6", title:"Git و GitHub و YAML", en:"Git, GitHub & YAML",
 explain:[
  "<b>Git</b> أداة بتسجل تاريخ التغييرات في الكود (<b>Version Control</b>). تقدر ترجع لأي نسخة قديمة وتشتغل مع فريق من غير ما تدوسوا على بعض. <b>GitHub</b> موقع بيخزن الـ Repositories بتاعتك على النت وبيضيف التعاون والـ Actions.",
  "<b>المفاهيم:</b> <b>Repository</b> (مشروعك + تاريخه) · <b>Commit</b> (لقطة محفوظة برسالة) · <b>Branch</b> (خط شغل منفصل) · <b>Merge</b> (دمج) · <b>Remote</b> (النسخة على GitHub).",
  "<b>الأوامر الأساسية:</b> <code>git init</code> · <code>git status</code> · <code>git add .</code> · <code>git commit -m \"msg\"</code> · <code>git log --oneline</code> · <code>git branch</code> · <code>git switch -c feature-x</code> · <code>git push</code> · <code>git pull</code> · <code>git clone URL</code>.",
  "<b>Pull Request (PR):</b> طلب تدمج فيه الـ Branch بتاعك في الـ main بعد ما حد يراجعه. ده قلب التعاون، وكمان مكان الـ CI بيشتغل.",
  "<b>.gitignore:</b> ملف بتقول فيه لـ Git يتجاهل إيه (مثلاً <code>node_modules/</code> و <code>.env</code>). <b>أمان:</b> ما تعملش Commit لباسوردات أو API keys أبدًا. حتى لو مسحتها بعدين، بتفضل في التاريخ!",
  "<b>YAML:</b> صيغة ملفات إعدادات بتستخدمها GitHub Actions وDocker Compose وKubernetes. بتعتمد على <b>المسافات (Indentation)</b>، مش Tab. مثال: <code>name: CI</code> ثم قايمة <code>- item</code>. غلطة مسافة واحدة بتكسر الملف.",
  "<b>Commit messages:</b> اكتب رسائل واضحة بالإنجليزي: <code>feat: add health endpoint</code>. ده بيفرق في الـ CV."
 ],
 video:{id:"SWYqp7iY_Tc", title:"Git & GitHub Crash Course For Beginners", channel:"Traversy Media", note:"كورس قصير ومباشر. اتفرج وطبق بالتوازي."},
 video2:null,
 quick:[
  ["Commit هو:",["لقطة محفوظة من التغييرات برسالة","نسخة من الإنترنت","اسم المستخدم","نوع من الفيروسات"],0,"كل Commit نقطة تقدر ترجع لها."],
  ["الأمر اللي بيرفع التغييرات على GitHub:",["git push","git add","git init","git status"],0,"push بيبعت Commits للـ Remote."],
  ["ملف .gitignore وظيفته:",["يخلي Git يتجاهل ملفات معينة","يحذف الـ Repo","يشفّر الكود","يزود السرعة"],0,"زي node_modules و .env."],
  ["في YAML الـ Indentation بيتعمل بـ:",["Tab","مسافات (Spaces)","شرطات","نقاط"],1,"استخدم مسافات، عادة 2."]
 ],
 big:[
  ["Branch بنستخدمه عشان:",["نشتغل على ميزة من غير ما نكسر الـ main","نمسح الكود","نقفل الـ Repo","نعمل Backup للباسورد"],0,"عزل التغييرات."],
  ["Pull Request بيتعمل لـ:",["نطلب دمج الـ Branch بعد مراجعة","نحمّل الكود","نحذف Branch","نغيّر الباسورد"],0,"PR = مراجعة + دمج."],
  ["حطيت API key بالغلط في Commit ورفعته. الصح تعمل إيه؟",["مجرد تمسحه في Commit جديد وخلاص","تعتبر المفتاح مكشوف وتلغيه/تغيّره فورًا","تعمل Repo جديد بنفس الاسم","تستنى"],1,"التاريخ بيحتفظ بالمفتاح. لازم تلغيه (Revoke) وتعمل واحد جديد."],
  ["الأمر لإنشاء Branch جديد والانتقال ليه:",["git switch -c feature","git new feature","git make feature","git add feature"],0,"أو git checkout -b."],
  ["الأمر اللي بينزل Repo من GitHub لأول مرة:",["git clone URL","git pull URL","git get URL","git copy"],0,"clone."],
  ["YAML ده فيه غلط إيه؟ <code>steps:⏎ - run: ls⏎  - run: pwd</code> (المسافات مش متساوية)",["مفيش غلط","الـ Indentation غير متسق ويكسر الملف","لازم Tab","لازم ;"],1,"الـ YAML حساس للمسافات."],
  ["إيه فايدة رسالة Commit واضحة؟",["بتسهل فهم تاريخ المشروع ومراجعته","بتزود سرعة الكود","مفيش فايدة","بتشفّر الكود"],0,"التاريخ المقروء جزء من الاحترافية."]
 ],
 lab:{title:"Learn Git Branching (لعبة تفاعلية) + GitHub Skills", url:"https://learngitbranching.js.org/", cost:"مجاني، من غير حساب. وكمان https://skills.github.com لتمارين رسمية من GitHub (محتاج حساب GitHub)",
  steps:["افتح اللينك وخلّص الـ Main sequence: Introduction Sequence كامل (4 مستويات) على الأقل.","كمل Ramping Up (Detach HEAD, Relative refs).","روح <b>skills.github.com</b> وجرب الكورس \"Introduction to GitHub\" (بياخد 30 دقيقة تقريبًا).","جرب على جهازك: اعمل فولدر، <code>git init</code>، Commit، Branch، Merge."]},
 side:{title:"Side Quest 5: اشتغل بـ Branches و Pull Request", why:"بتبين إنك بتشتغل بطريقة الفرق مش بس بتدفع على main.", steps:[
  "على جهازك: <code>git clone</code> للـ Repo بتاعك.",
  "اعمل ملف <code>.gitignore</code> فيه على الأقل: <code>node_modules/</code> و <code>.env</code>.",
  "اعمل Branch اسمه <code>docs/readme-structure</code>، عدّل الـ README (ضيف أقسام: Overview, Setup, Scripts, Roadmap) واعمل Commit وPush.",
  "افتح Pull Request على GitHub، اكتب وصف، وادمجه (Merge).",
  "من Settings → Branches اعمل Branch protection rule على main (مثلاً: Require a pull request before merging)."
 ], deliver:"PR مدموج واحد على الأقل + .gitignore."}
}
);
