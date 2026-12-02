// أقسام الشرح الأعمق (عربي مصري)
window.DEEP = window.DEEP || {};
window.DEEP.ar = {
c1:{
 goals:["تسمّي الأجزاء الأربعة الأساسية في الكمبيوتر وتقول كل واحد بيعمل إيه","تشرح يعني إيه Server و Client وإيه اللي بيحصل لما تفتح موقع","تشرح الطريق من الـ Source Code لحد تطبيق شغال","تشرح بكلامك يعني إيه DevOps و DevSecOps"],
 analogy:"تخيّل <b>مطعم</b>. <b>المطبخ</b> هو الـ Server: مفتوح على طول وبيطبخ أي طلب. <b>الزبون</b> هو الـ Client والـ <b>ويتر</b> بيودّي الطلب ويرجّع الرد. الـ <b>Dev</b> بيكتب الوصفات والـ <b>Ops</b> بيشغّل المطبخ. الـ <b>DevOps</b> إن الاتنين يتفقوا على طريقة واحدة ثابتة ومتكررة، والـ <b>DevSecOps</b> بيضيف مفتش سلامة الأكل في كل خطوة مش بس على الباب.",
 walk:["تكتب <code>example.com</code> في المتصفح (الـ Client).","الـ DNS بيحوّل الاسم لعنوان IP.","المتصفح بيفتح اتصال مع الـ IP على بورت 443 ويبعت HTTP Request.","نظام تشغيل السيرفر بيدّي الطلب لبرنامج الويب (Process).","البرنامج بيجهّز الرد، ممكن يسأل قاعدة بيانات، ويبعته.","المتصفح بيرسم الصفحة. الرحلة دي كلها غالبًا أقل من ثانية."],
 why:"كل أداة هتتعلمها بعد كده (Linux, Docker, Kubernetes, Pipelines) هي طريقة أحسن لخطوة من دول. لو فاهم الصورة الكبيرة، كل أداة جديدة ليها مكان. لو لأ، الأدوات هتبان أوامر عشوائية.",
 mistakes:["تفتكر إن DevOps أداة أو اسم وظيفة بدل ما هو أسلوب شغل.","تفتكر إن الـ Cloud سحر. هو كمبيوترات بتتأجّر وليها API.","تأجّل الأمان لآخر المشروع. هو أرخص ما يكون في البداية.","تحفظ الكلمات من غير ما تقدر تشرحها. جرّب تشرح كل فكرة بجملة واحدة بصوت عالي."],
 real:"فريق صغير بينشر بنسخ الملفات على السيرفر بإيده كل جمعة. جمعة واحد نسي خطوة والموقع وقع 3 ساعات. بعد ما انتقلوا لـ Pipeline أوتوماتيك، كل تغيير بيتبني ويتختبر ويتنشر بنفس الطريقة في 5 دقايق، واختبار فاشل بيوقف النسخة الوحشة قبل ما المستخدم يشوفها."
},
c2:{
 goals:["تتنقل في الملفات وتدير الفولدرات من الـ Terminal","تقرا صلاحيات زي <code>-rwxr-xr--</code> وتغيّرها بـ <code>chmod</code>","تربط الأوامر بالـ Pipes وتدوّر بـ grep و find","تفحص الـ Processes والـ Services واللوج لما حاجة تفشل"],
 analogy:"Linux زي <b>مبنى مكاتب</b> له قواعد صارمة. الفولدرات أوض، الملفات ورق، وكل شخص معاه كارت (User). الـ <b>Permissions</b> هي قواعد الكارت: مين يقرا الورقة، مين يعدلها، مين يدخل الأوضة. الـ <code>sudo</code> هو المفتاح الرئيسي: قوي، فاستخدمه لما تحتاجه بس.",
 walk:["افتح الـ Terminal واكتب <code>pwd</code> تشوف إنت فين.","اكتب <code>ls -la</code> تشوف كل الملفات وصلاحياتها.","اعمل فولدر وملف: <code>mkdir demo &amp;&amp; cd demo &amp;&amp; echo hello &gt; a.txt</code>.","دوّر: <code>grep hello a.txt</code>. واربط: <code>cat a.txt | wc -c</code>.","غيّر الصلاحيات: <code>chmod 600 a.txt</code> وبعدها <code>ls -l</code> تتأكد.","شوف النظام: <code>ps aux | head</code> و <code>df -h</code>."],
 why:"السيرفرات والـ Containers والـ CI runners وعُقد Kubernetes كلها Linux. وقت المشكلة مفيش واجهة رسومية. لو سريع وهادي في الـ Terminal، هتبقى مفيد من أول يوم.",
 mistakes:["تشغّل كل حاجة بـ <code>sudo</code> فأي غلطة يبقى ضررها أقصى.","تستخدم <code>chmod 777</code> \"تصلّح\" خطأ صلاحيات. ده بيفتح الملف للكل ويخبّي المشكلة الحقيقية.","تشغّل <code>rm -rf</code> على مسار ما راجعتوش. مفيش سلة مهملات.","ما تقراش رسالة الخطأ. أخطاء Linux غالبًا واضحة (\"Permission denied\", \"No such file\")."],
 real:"خدمة ويب وقفت بعد Deployment. المهندس دخل بـ SSH، شغّل <code>systemctl status app</code>، شاف إنها فشلت، قرا <code>journalctl -u app -n 50</code>، لقى \"Permission denied: /var/app/config\"، صلّح ملكية الملف بـ <code>chown</code>، عمل Restart، والخدمة رجعت في أقل من 5 دقايق."
},
c3:{
 goals:["تكتب Bash script بيها Arguments وConditions وLoops","تستخدم الـ Exit codes صح عشان الأتمتة تتصرف مع الفشل","تخلّي السكريبتات أأمن بالـ Quotes و <code>set -euo pipefail</code>","تكتب سكريبت Health Check صغير تحطه في الـ CV"],
 analogy:"السكريبت زي <b>كارت وصفة</b>. بدل ما تفتكر الخطوات كل مرة، بتكتبها مرة وأي حد (أو أي جهاز) ينفذها بنفس الطريقة. والـ <b>Exit code</b> نتيجة الفرن: <code>0</code> يعني \"تمام\" وأي رقم تاني يعني \"في مشكلة\".",
 walk:["اعمل <code>hello.sh</code> وأول سطر <code>#!/usr/bin/env bash</code>.","ضيف <code>set -euo pipefail</code> و <code>name=\"${1:-world}\"</code>.","ضيف <code>echo \"Hello, $name\"</code>.","شغّل <code>chmod +x hello.sh</code> وبعدين <code>./hello.sh Sara</code>.","اكتب <code>echo $?</code> تشوف الـ Exit code (0).","غيّر آخر السكريبت لـ <code>exit 1</code> وشغّله تاني وشوف <code>$?</code>."],
 why:"الـ Pipelines وDockerfiles وإعداد السيرفرات مليانة أوامر Shell. سكريبت صغير وأمين بيبقى الصمغ بين الأدوات، والـ Exit codes هي اللي بتعرّف الـ CI إن الخطوة نجحت.",
 mistakes:["تنسى الـ Quotes حوالين المتغيرات، فيبوظ مع أسماء الملفات اللي فيها مسافات.","مسافات حوالين <code>=</code> في <code>NAME = \"x\"</code>. ده خطأ في bash.","ما تتشيكش على الـ Exit codes فالسكريبت يكمل بعد الفشل.","تكتب <code>rm -rf \"$DIR/\"</code> من غير ما تتأكد إن DIR متحدد."],
 real:"سكريبت Deployment بينتهي بـ Health Check: <code>curl -fsS https://app.example.com/health</code>. لو الرد مش 200 السكريبت بيخرج بـ 1، الـ Pipeline بتحمرّ، والنسخة بترجع تلقائي بدل ما تفضل تقدّم أخطاء."
},
c4:{
 goals:["تشرح الـ IP والـ Ports والـ DNS والفرق بين TCP و UDP","تقرا HTTP status code وتعرف مين اللي فشل","تستخدم ping و dig و curl و ss تحدد مكان مشكلة الشبكة","تكتب سياسة Firewall بسيطة"],
 analogy:"الإنترنت زي <b>البريد</b>. الـ <b>IP</b> هو العمارة، والـ <b>Port</b> رقم الشقة، والـ <b>DNS</b> دليل التليفونات اللي بيحوّل الاسم لعنوان، والـ <b>TCP</b> خطاب مسجّل بتوقيع والـ <b>UDP</b> كارت بوستال. والـ <b>Firewall</b> البواب اللي بيقرر مين يروح أنهي شقة.",
 walk:["<code>dig example.com</code>: الاسم بيتحوّل لـ IP؟","<code>ping IP</code>: الجهاز واصل أصلًا؟","<code>nc -zv IP 443</code>: البورت مفتوح؟","<code>curl -v https://example.com</code>: الـ HTTP بيقول إيه؟","اقرا الـ Status code: 4xx يعني الطلب غلط، 5xx يعني السيرفر فشل.","على السيرفر: <code>ss -tulpn</code> تتأكد إن البرنامج سامع على العنوان والبورت الصح."],
 why:"\"مش قادر أتصل\" هي أشهر مشكلة في DevOps. ترتيب ثابت للفحص (DNS، الوصول، البورت، التطبيق) بيحوّل ساعات تخمين لدقايق.",
 mistakes:["تلوم التطبيق والمشكلة في الـ DNS أو الـ Firewall.","تربط الخدمة على <code>127.0.0.1</code> وتتعجب ليه حد تاني مش قادر يوصلها.","تفتح بورت للإنترنت كله (<code>0.0.0.0/0</code>) \"للتجربة\" وتنسى تقفله.","تفحص شبكات أو مواقع مش بتاعتك. ده ممكن يبقى مخالف للقانون."],
 real:"بعد إصدار جديد المستخدمين شافوا أخطاء 502. مهندس الـ On-call شيّك على الـ Load balancer، لقى النسخ بتفشل في الـ Health checks، شغّل <code>curl localhost:3000/health</code> على واحدة، اكتشف إن التطبيق وقع لأن اسم قاعدة البيانات مابقاش بيتحل (تغيير DNS)، صلّح السجل، والأخطاء وقفت."
},
c5:{
 goals:["تعمل Commits وBranches وPull Requests","تحل Merge conflict بسيط","تبعد الأسرار والملفات الزيادة عن الـ Repo بـ <code>.gitignore</code>","تقرا وتكتب YAML بسيط من غير أخطاء Indentation"],
 analogy:"Git زي <b>سيستم حفظ في اللعبة مع آلة زمن</b> وبيسمح بالشغل الجماعي. كل Commit نقطة حفظ. الـ <b>Branch</b> كون موازي تجرّب فيه من غير ما تلمس القصة الأساسية. والـ <b>Pull Request</b> إنك تقول للفريق: \"راجعوا قبل ما أدمج الكون ده في الأساسي.\"",
 walk:["<code>git switch -c fix/typo</code> بيعمل Branch.","عدّل ملف، وبعدين <code>git status</code> و <code>git diff</code> تشوف التغيير.","<code>git add README.md</code> و <code>git commit -m \"docs: fix typo\"</code>.","<code>git push -u origin fix/typo</code> يبعت الـ Branch لـ GitHub.","افتح Pull Request، استنى الـ Checks واطلب Review.","ادمجه، وبعدين <code>git switch main &amp;&amp; git pull</code> تحدّث نسختك."],
 why:"كل فريق بيستخدم Git، وكل Pipeline بتبدأ من حدث Git (Push أو Pull Request). وتاريخ نضيف وحماية الـ Branch دي كمان ضوابط أمنية.",
 mistakes:["تعمل Commit لـ <code>.env</code> أو باسوردات أو <code>node_modules</code>.","Commit ضخم واحد اسمه \"update\" محدش يقدر يراجعه.","الشغل مباشرة على <code>main</code>.","تخلط Tabs ومسافات في YAML أو تبوّظ محاذاة القايمة."],
 real:"مطوّر فتح Pull Request. GitHub شغّل Tests وفحص أسرار أوتوماتيك. زميل راجع وطلب تعديل. بعد الموافقة اتدمج الـ Branch، والـ Deployment pipeline بدأت من الـ Merge commit. محدش عمل Push مباشر على main."
},
c6:{
 goals:["تشرح Image وContainer وRegistry والفرق بين الـ Container والـ VM","تكتب Dockerfile بترتيب Layers صح ومستخدم غير root","تشغّل وتفحص وتصلّح أعطال الـ Containers","تشغّل تطبيق من أكتر من Container بـ Docker Compose"],
 analogy:"<b>حاوية الشحن</b>: ما يفرقش إيه جواها ولا أنهي سفينة أو عربية بتشيلها. الصندوق قياسي. الـ <b>Image</b> تصميم الصندوق المغلق، والـ <b>Container</b> صندوق واحد شغال، والـ <b>Registry</b> المخزن اللي بيتحفظ فيه التصميمات.",
 walk:["اكتب <code>Dockerfile</code>: Base image، انسخ ملفات الـ Dependencies، ثبّت، انسخ الكود، حدد المستخدم، حدد أمر التشغيل.","ابنِه: <code>docker build -t myapp .</code>.","شغّله: <code>docker run -d -p 3000:3000 --name myapp myapp</code>.","اتأكد: <code>docker ps</code> و <code>curl localhost:3000/health</code>.","لو في مشكلة: <code>docker logs myapp</code> و <code>docker exec -it myapp sh</code>.","اوصف التطبيق وقاعدة بيانات في <code>docker-compose.yml</code> وشغّل الاتنين بـ <code>docker compose up -d</code>."],
 why:"الـ Containers بتخلّي \"شغال على جهازي\" تعني \"شغال في كل مكان\". وهي الوحدة اللي الـ CI بيبنيها والـ Scanners بتفحصها وKubernetes بيشغّلها.",
 mistakes:["تشغّل كـ root وتستخدم Tag اسمه <code>latest</code>.","تحط أسرار جوه الـ Image بـ <code>ENV</code> أو <code>COPY .env</code>.","تنسخ الكود كله قبل تثبيت الـ Dependencies فالـ Cache ما بيفيدش.","تحفظ بيانات مهمة في ملفات الـ Container من غير Volume."],
 real:"تطبيق محتاج Node 20 ومكتبة نظام معينة. بدل ورقة إعداد من 3 صفحات، المطورين الجداد بيشغلوا <code>docker compose up</code> ويبقى عندهم البيئة كلها في دقيقتين. ونفس الـ Image اللي نجحت في الـ CI هي اللي بتشتغل في الـ Production."
},
c7:{
 goals:["تشرح CI وContinuous Delivery وContinuous Deployment","تقرا وتكتب Workflow في GitHub Actions فيه Jobs وSteps","تخزّن الأسرار بأمان وتحدد صلاحيات الـ Token","تصلّح Pipeline فاشلة بقراءة اللوج"],
 analogy:"<b>خط تجميع في مصنع فيه مفتشين جودة</b>. كل منتج (تغيير كود) بيمشي في نفس الخط: Build، Test، Package. المفتشين (الاختبارات والـ Scanners) بيفحصوا أوتوماتيك في كل محطة. لو واحد رفض، الخط بيقف ويقولك فين بالظبط بدل ما يشحن منتج معيب.",
 walk:["تعمل Push لـ Branch وتفتح Pull Request.","GitHub بيشوف حدث <code>pull_request</code> ويبدأ الـ Workflow.","Runner جديد بيشتغل، و <code>actions/checkout</code> بيجيب الكود.","الـ Steps بتتنفذ بالترتيب: تثبيت، Test، Build للـ Docker image.","لو أي Step خرجت بكود مش صفر، الـ Job بتفشل والـ PR بتظهر عليها علامة حمرا.","تقرا اللوج من أول خطأ، تصلّح، تعمل Push والـ Workflow بتشتغل تاني."],
 why:"الـ CI هو شبكة الأمان اللي بتخلّي الفرق تغيّر الكود بسرعة. وهو المكان الطبيعي تركّب فيه الـ Security scanners: كل تغيير بيعدّي على نفس البوابة.",
 mistakes:["تحط أسرار في الـ YAML أو تطبعها في اللوج.","تدّي الـ Workflow صلاحيات واسعة افتراضيًا.","Pipeline بطيئة ومش مستقرة الناس بتتعلم تتجاهلها أو تعيد تشغيلها لحد ما تخضر.","تنسى إن كل Job بتبدأ نضيفة، فالملفات مش موجودة إلا لو عملت Checkout أو مررتها كـ Artifacts."],
 real:"شركة بتنشر 30 مرة في اليوم. كل Pull Request بتشغّل Tests في 4 دقايق. Bug كان هيوصل للمستخدمين فشّل Test، المطور صلّحه في نفس العصر، والدمج بيحصل بس لما الـ Pipeline تبقى خضرا."
},
c8:{
 goals:["تشرح Kubernetes بيعمل إيه وإزاي الـ Cluster متنظم","تكتب Deployment وService وتطبّقهم بـ kubectl","تشخّص ImagePullBackOff و CrashLoopBackOff و Pending","تشرح Rolling updates وProbes وResource limits"],
 analogy:"Kubernetes زي <b>برج مراقبة المطار</b>. إنت ما بتقودش كل طيارة بإيدك. بتقول \"عايز 3 طيارات على الخط ده\" والبرج يفضل يوزّع ويبدّل ويحوّل لحد ما الواقع يطابق الخطة. لو طيارة عطلت، واحدة تانية تاخد مكانها.",
 walk:["تكتب <code>deployment.yaml</code>: 2 Replicas من الـ Image بتاعتك مع Labels.","<code>kubectl apply -f k8s/</code> بيبعتها للـ API server.","الـ Scheduler بيحط الـ Pods على Nodes والـ kubelet بيشغّل الـ Containers.","الـ Service بتلاقي الـ Pods بالـ Label وتدّيك عنوان ثابت واحد.","امسح Pod: الـ Deployment controller يلاحظ ويعمل واحد جديد.","غيّر الـ Tag وطبّق: Kubernetes بيبدّل الـ Pods تدريجيًا (Rolling update). لو سيئة: <code>kubectl rollout undo</code>."],
 why:"Kubernetes هو أشهر منصة لتشغيل الـ Containers على نطاق واسع، ومعظم وظايف DevSecOps بتذكره. وإعدادات الأمان فيه (RBAC, non-root, Network policies, Secrets) جزء كبير من DevSecOps الحقيقي.",
 mistakes:["الـ Selector في الـ Service ما بيطابقش Labels الـ Pods فمفيش Endpoints.","استخدام Images بـ <code>latest</code> من غير Resource limits.","اعتبار الـ Secrets مشفّرة. هي مجرد base64 افتراضيًا.","ما تقراش Events بتاعة <code>kubectl describe</code> لما Pod تفشل."],
 real:"الزيارات اتضاعفت أثناء عروض. الفريق غيّر الـ Replicas من 3 لـ 10 (أو سيب الـ Autoscaling يعمل كده)، Kubernetes شغّل Pods جديدة على Nodes فاضية، الـ Service وزّعت الحمل، ولما العروض خلصت رجعت لعدد أقل. وخلال الأسبوع اتنشر إصدار جديد من غير توقف."
},
c9:{
 goals:["تشرح SAST وDAST وSCA وSecret scanning وContainer scanning ومتى كل واحد بيفيد","تشرح فئات OWASP Top 10 (إصدار 2025) بكلام بسيط","تفهم Injection وBroken Access Control بأمثلة بسيطة","تشرح CVE وCVSS وSBOM وLeast privilege وDefense in depth"],
 analogy:"تأمين بيت. <b>Least privilege</b>: كل شخص ياخد المفاتيح اللي محتاجها بس. <b>Defense in depth</b>: سور وقفل وإنذار وكاميرا، فلو واحد فشل مش النهاية. الـ <b>SAST</b> فحص مخطط المبنى لنقاط الضعف، والـ <b>DAST</b> تجربة الأبواب والشبابيك في البيت الجاهز، والـ <b>SCA</b> فحص جودة الطوب اللي اشتريته، والـ <b>Secret scanning</b> تتأكد إنك ما سيبتش مفتاح تحت الدواسة.",
 walk:["اختار ميزة، مثلًا صفحة Login.","اسأل \"إيه اللي ممكن يغلط؟\" بـ STRIDE: حد ينتحل شخصية؟ يغيّر بيانات؟ ينكر فعل؟ يقرا أسرار؟ يعطّل الخدمة؟ ياخد صلاحيات أدمن؟","اربط التهديدات بالفئات (Injection، Authentication Failures، Broken Access Control مثلًا).","اختار الضوابط: Parameterized queries، Rate limiting، فحص صلاحيات على السيرفر، Logging.","اختار الاختبارات: SAST على الكود، SCA على الـ Dependencies، DAST على التطبيق الشغال.","أتمت الفحوصات في الـ Pipeline عشان تشتغل مع كل تغيير."],
 why:"المعرفة الأمنية هي اللي بتفرّق DevSecOps عن DevOps. أصحاب الشغل عايزين حد يقدر يشرح الخطر ويختار ضابط مناسب ويأتمته.",
 mistakes:["تعتبر نتيجة الـ Scanner هي الخطر الحقيقي. الخطورة محتاجة سياق.","تحفظ قايمة OWASP بالأرقام بس. افهم الأفكار.","تختبر الأمان في آخر المشروع بس.","تتدرب على مواقع حقيقية من غير إذن."],
 real:"Scanner بلّغ عن ثغرة Critical في مكتبة. الفريق راجع الـ SBOM ولقى إن الدالة المصابة مستخدمة في Endpoint عام، فرقّوا المكتبة في نفس اليوم والـ Pipeline أكدت اختفاء الـ CVE. وفي حالة تانية، ثغرة High في كود اختبار مش مستخدم اتوثّقت واتجدولت ومش اتعاملت كطوارئ."
},
c10:{
 goals:["تضيف Gitleaks وTrivy وCodeQL لـ Pipeline في GitHub Actions","تفرز نتائج الـ Scanners بدل ما تتجاهلها أو تصدقها بعينين مقفولة","تكتب README احترافي ونقاط CV صادقة للمشروع","تجهّز إجابات لأسئلة مقابلات DevSecOps للمبتدئين"],
 analogy:"<b>أمن المطار</b> فيه كذا نقطة تفتيش لأن كل واحدة بتمسك حاجة مختلفة: الهوية، الشنط، كاشف المعادن. الـ Pipeline بتاعتك فيها نفس الطبقات: Gitleaks (أسرار)، Trivy (Images وDependencies)، CodeQL (كود). المسافر اللي بيفشل في نقطة بيتوقف قبل الصعود مش بعد الإقلاع.",
 walk:["مطوّر يفتح Pull Request.","Job الـ <b>Gitleaks</b> تفحص الأسرار. سر حقيقي بيفشّل الـ Job.","الـ Tests بتشتغل ويتبني الـ Docker image.","الـ <b>Trivy</b> بيفحص الـ Image لثغرات HIGH وCRITICAL ويفشل لو لقى حاجة ليها إصلاح.","الـ <b>CodeQL</b> بيحلل الكود بحثًا عن أنماط ضعف شائعة.","بس لو كل الفحوصات خضرا الـ PR تتدمج. النتائج بتتفرز وتتصلّح أو بتتوثّق لو المخاطرة مقبولة."],
 why:"ده المشروع اللي بيثبت إنك تقدر تجمع كل حاجة: كود وContainers وPipelines وأمان. أي حد يفتح الـ Repo يشوف Pipeline خضرا وواحدة فشلت بـ Scanner ويفهم مهاراتك في دقيقتين.",
 mistakes:["توقف الـ Scanners عشان الـ Build يخضر.","تعتبر كل النتائج بنفس الأولوية.","README من غير شرح فمحدش يفهم عملت إيه.","تكتب في الـ CV مهارات ما استخدمتهاش في المشروع."],
 real:"في المقابلة يسألوك \"احكيلي عن مشروع\". تفتح الـ Repo: \"الـ Pipeline دي بتمنع الدمج لو Gitleaks لقى سر أو Trivy لقى ثغرة HIGH ليها إصلاح. ده الـ Run اللي زرعت فيه مفتاح وهمي وفشل. وده اللي غيّرته في الـ Base image.\" الحكاية دي أقنع من قايمة أدوات."
}
};
