// Arabic quiz banks, chapters 6-8
window.ARQ = window.ARQ || {};
Object.assign(window.ARQ, {
c6:{
 quick:[
  ["إيه الفرق بين الـ image والـ container؟",["همه نفس الحاجة","الـ image قالب والـ container نسخة شغالة منه","الـ container قالب والـ image هو الشغال","الاتنين virtual machines"],1,"Image واحدة ممكن تشغّل منها containers كتير."],
  ["الـ <code>-p 8080:80</code> معناها إيه؟",["بورت 80 على الجهاز لبورت 8080 في الـ container","بورت 8080 على الجهاز لبورت 80 في الـ container","البورتين مقفولين","استخدم 8080 CPU"],1,"الصيغة هي host:container."],
  ["أنهي instruction بتحدد اللي بيشتغل لما الـ container يبدأ؟",["RUN","CMD","COPY","FROM"],1,"الـ RUN بتتنفذ وقت الـ build. والـ CMD وقت التشغيل."],
  ["ليه نستخدم volume؟",["عشان نصغّر الـ image","عشان نحتفظ بالبيانات بعد ما الـ container يتمسح","عشان نسرّع الـ CPU","عشان نخبي اللوجات"],1,"الـ filesystem بتاع الـ container مؤقت."],
  ["الأمر <code>docker compose up -d</code> بيعمل إيه؟",["بيمسح containers","بيشغّل كل الـ services اللي في ملف Compose في الخلفية","بيبني VM","بيرفع على Docker Hub"],1,"بيقرا docker-compose.yml وبيشغّل التطبيق كله."]
 ],
 big:[
  ["ليه ننسخ <code>package.json</code> ونشغّل <code>npm install</code> قبل نسخ الكود؟",["شكله أحلى","Docker بيعمل cache للـ layers فالـ dependencies متتنزلش تاني لما الكود بس يتغير","Node بتطلب كده","بيكبّر الـ image"],1,"ترتيب الـ layers بيتحكم في استخدام الـ cache وسرعة الـ build."],
  ["الـ container مختلف عن الـ virtual machine إزاي؟",["الـ containers بتشارك kernel الجهاز وأخف","الـ containers فيها kernel خاص بيها","الـ VMs دايمًا أصغر","مفيش فرق"],0,"عشان كده الـ containers بتبدأ في ثواني."],
  ["إيه فايدة ملف <code>.dockerignore</code>؟",["يبعّد ملفات زي node_modules و .git و .env عن الـ build context","يتجاهل أخطاء Docker","يخبي الـ Dockerfile","يسرّع الشبكة"],0,"بيخلي الـ images صغيرة وبيمنع الـ secrets إنها تدخل فيها."],
  ["ليه نتجنب <code>USER root</code> في الـ image النهائي؟",["لو التطبيق اتخترق هيبقى معاه صلاحيات admin جوه الـ container","الـ root أبطأ","Docker بتمنعه","مفيش سبب"],0,"شغّل بـ user مش root عشان تحدّ الضرر."],
  ["أنهي أمر بيفتح shell جوه container شغال اسمه web؟",["docker exec -it web sh","docker run web","docker build web","docker stop web"],0,"الـ exec بيشغّل أمر جوه container موجود."],
  ["عندك service اسمها <code>app</code> و <code>db</code> في Compose. الـ app توصل للـ database إزاي؟",["باستخدام اسم الـ service ‏<code>db</code> كـ hostname","بـ localhost دايمًا","مينفعش","باسم الـ image"],0,"Compose بيعمل شبكة فيها الـ services بتلاقي بعض بالاسم."],
  ["ليه <code>FROM node:latest</code> اختيار وحش للـ production؟",["النسخة ممكن تتغير من تحتك وتبوظ أو تضعف الـ builds، فثبّت النسخة","مش مسموح","صغيرة قوي","مفيهاش Linux"],0,"استخدم tag محدد زي <code>node:20-alpine</code> عشان builds ثابتة."],
  ["حطيت API key في الـ Dockerfile بـ <code>ENV API_KEY=...</code>. إيه المشكلة؟",["السر بيتخزن في الـ image وتاريخها لأي حد ياخدها","ولا حاجة","Docker هتشفّره","بيشتغل على Windows بس"],0,"مرّر الـ secrets وقت التشغيل أو استخدم secret manager، ومتدمجهاش في الـ image."],
  ["الأمر <code>docker logs web</code> بيعرض إيه؟",["مخرجات الـ container (stdout و stderr)","الـ Dockerfile","حرارة الـ CPU","قايمة الـ registry"],0,"اللوجات أول خطوة في الـ debugging."],
  ["الـ container بيقفل على طول بعد ما يبدأ. أحسن أول خطوة؟",["تقرا <code>docker logs</code> وتتأكد من الـ CMD","تعيد تثبيت Docker","تمسح كل الـ images","تعمل reboot"],0,"الـ container بيقف لما العملية الرئيسية بتخلص أو بتقع. واللوجات بتقول ليه."],
  ["الـ <code>EXPOSE 3000</code> لوحدها بتعمل إيه؟",["بتوثّق البورت بس مبتنشرهوش على الجهاز","بتفتح البورت على الإنترنت","بتثبّت firewall","بتشغّل التطبيق"],0,"لسه محتاج <code>-p</code> أو <code>ports:</code> في Compose عشان تنشره."],
  ["أنهي ممارسة بتحسّن أمان الـ containers؟",["base image صغيرة وuser مش root وإصدارات متثبتة وفحص للـ images","استخدام root و latest","نسخ .env جوه الـ image","إيقاف التحديثات"],0,"دي أساسيات الـ hardening المعروفة."],
  ["إيه اللي بيحصل للبيانات المكتوبة جوه container من غير volume لما الـ container يتمسح؟",["بتضيع","بتتحفظ على Docker Hub","بتروح الـ RAM","بتتحول لـ volume أوتوماتيك"],0,"استخدم volumes أو bind mounts للبيانات الدايمة."]
 ]
},
c7:{
 quick:[
  ["الـ CI معناها إيه؟",["Code Insurance","Continuous Integration: build واختبار أوتوماتيك مع كل تغيير","Cloud Infrastructure","Container Image"],1,"التغييرات الصغيرة بتتدمج وتتفحص طول الوقت."],
  ["ملفات الـ workflow بتاعة GitHub Actions بتتحط فين؟",[".github/workflows/","/etc/actions/","app/workflows/","docs/"],0,"كل workflow هو ملف YAML في الفولدر ده."],
  ["إيه هو الـ runner؟",["شخص بيختبر","الـ virtual machine اللي بتنفذ الـ job","نوع Docker image","branch في Git"],1,"الـ <code>runs-on: ubuntu-latest</code> بتختار الـ runner."],
  ["الـ deployment token نخزنه فين؟",["في ملف الـ YAML","في GitHub Secrets","في الـ README","في issue عامة"],1,"الـ Secrets مشفّرة ومتخفية في اللوجات."],
  ["إزاي تخلي job B تستنى job A؟",["<code>needs: A</code> في job B","order: 1","after: A","دايمًا بيستنوا"],0,"من غير <code>needs</code> الـ jobs بتشتغل بالتوازي."]
 ],
 big:[
  ["أنهي event بيشغّل workflow لما حد يفتح pull request؟",["pull_request","push بس","schedule بس","مفيش"],0,"<code>on: pull_request</code> هو الـ trigger المعتاد لفحوصات الـ PR."],
  ["ليه الـ workflow محتاج <code>actions/checkout</code>؟",["الـ runner بيبدأ فاضي فلازم يجيب الكود","عشان يعيد تشغيل GitHub","عشان يكبّر اللوجات","اختياري في كل job"],0,"من غيره مفيش ملفات تبنيها أو تختبرها."],
  ["إيه فايدة <code>permissions: contents: read</code>؟",["بتحدّ اللي الـ GITHUB_TOKEN يقدر يعمله (least privilege)","بتخلي الـ repo خاص","بتسرّع الـ build","بتعطّل Actions"],0,"لو الـ pipeline اتساء استخدامه، الضرر بيقل."],
  ["الـ CI بيفشل بـ <code>npm ci</code> ويقول مفيش lockfile. الحل؟",["اعمل commit لـ <code>package-lock.json</code> (شغّل <code>npm install</code> مرة)","امسح الـ workflow","غيّر نظام التشغيل","استخدم sudo"],0,"الـ <code>npm ci</code> بيثبّت بالظبط اللي في الـ lockfile."],
  ["ليه نشغّل الفحوصات السريعة (lint, unit tests) قبل البطيئة؟",["Fail fast: المطوّر ياخد feedback أسرع","هي أهم","GitHub بتطلب كده","الـ jobs البطيئة ممنوعة"],0,"الـ feedback السريع هو هدف الـ CI."],
  ["إيه هو الـ artifact في GitHub Actions؟",["ملف ناتج من job ممكن تحفظه أو تمرره لـ job تانية","commit","runner","branch"],0,"استخدم الـ artifacts لتمرير نتايج الـ build أو حفظ تقارير الاختبار."],
  ["الـ matrix strategy بتعمل إيه؟",["بتشغّل نفس الـ job بقيم مختلفة، مثلًا Node 18 و20 و22","بترسم جدول","بتشفّر الـ secrets","بتمسح الـ runs القديمة"],0,"بتختبر نسخ كتير من غير ما تنسخ الـ job."],
  ["هل آمن تطبع secret في اللوج بـ <code>echo ${{ secrets.TOKEN }}</code>؟",["لأ. الإخفاء مش مضمون واللوجات ممكن غيرك يقراها","أيوه، دايمًا بتتخفى","أيوه لو قصير","يوم الأحد بس"],0,"متعملش echo للـ secrets. اعتبر اللوجات مقروءة."],
  ["إيه الفرق بين Continuous Delivery و Continuous Deployment؟",["الـ Delivery بيخلي كل تغيير جاهز للإطلاق، والـ Deployment بيطلقه أوتوماتيك","متطابقين","الـ Delivery أبطأ","الـ Deployment من غير اختبارات"],0,"الفرق هو هل إنسان بيدوس زرار الإطلاق ولا لأ."],
  ["الـ pipeline بينجح على الـ branch بتاعك وبيفشل على main. أحسن أول خطوة؟",["قارن لوجات وبيئة الـ run الاتنين","عطّل الـ pipeline","force push","تجاهله"],0,"الاختلاف في الـ triggers أو الـ secrets أو الـ branches أو الـ caches هو السبب المعتاد."],
  ["ليه نثبّت الـ actions بتاعة أطراف تانية بحرص؟",["بتشغّل كود في الـ pipeline فلو action اتخترقت يبقى خطر supply-chain","بتكلّف فلوس","بطيئة","مينفعش تتحدث"],0,"استخدم actions موثوقة وحدّثها بقصد، وبـ commit SHA لو محتاج أمان عالي."],
  ["أنهي badge يستاهل يتحط في الـ README؟",["CI status badge بيوضح هل الـ pipeline ناجح","badge للطقس","password","ولا واحد"],0,"بيقول للزوار إن المشروع بيتبني ويتختبر أوتوماتيك."],
  ["الاختبارات بتاعتك flaky (مرة تنجح ومرة تفشل). أنسب طريقة تفكير؟",["دوّر على السبب وصلّحه لأن إعادة التشغيل بتخبي مشكلة حقيقية","أعد التشغيل لحد ما يبقى أخضر","امسح الاختبارات","اقفل الـ CI"],0,"الاختبارات الـ flaky بتهدّ الثقة في الـ pipeline."]
 ]
},
c8:{
 quick:[
  ["إيه هو الـ Pod؟",["أصغر وحدة قابلة للنشر: container أو أكتر بيشاركوا الشبكة والتخزين","سيرفر فيزيائي","Docker registry","نوع من الـ Services"],0,"الـ Pods هي الوحدة اللي Kubernetes بتجدولها."],
  ["الـ Deployment بيعمل إيه؟",["بيدير نسخ (replicas) من الـ Pods وبيعيد تشغيلها وبيعمل rollouts للتحديثات","بيخزّن secrets","بيعمل DNS","بيبني images"],0,"بيحافظ على العدد المطلوب من الـ Pods شغال."],
  ["الـ Service بتستخدم في إيه؟",["عنوان ثابت بيوزّع الترافيك على مجموعة Pods","عمل compile للكود","تشفير الأقراص","تشغيل الاختبارات"],0,"الـ Pods بتيجي وتروح. والـ Service بتفضل."],
  ["أنهي أمر بيوريك ليه الـ Pod مش بيبدأ؟",["kubectl describe pod NAME","kubectl hello","docker compose","ls -la"],0,"بص على قسم الـ Events في الآخر."],
  ["يعني إيه desired state؟",["إنت بتعلن عايز إيه وKubernetes بتشتغل عشان توصله","لازم تشغّل الـ containers بإيدك","مسموح container واحد بس","Kubernetes بتتجاهل الـ YAML"],0,"ده الـ declarative model."]
 ],
 big:[
  ["الأمر <code>kubectl apply -f deployment.yaml</code> بيعمل إيه؟",["بيعمل أو بيحدّث الـ resources لتطابق الملف","بيمسح الـ cluster","بيبني Docker image","بيفتح shell"],0,"هو declarative: بيطابق الحالة مع الـ YAML."],
  ["الـ Service بتختار الـ Pods بـ:",["Labels و selectors","لون الـ Pod","اختيار عشوائي","عمر الـ Pod"],0,"لو الـ labels والـ selector مش متطابقين، الـ Service مفيهاش endpoints."],
  ["الـ Pod ظاهر عليه <code>CrashLoopBackOff</code>. تبص على إيه الأول؟",["<code>kubectl logs NAME --previous</code> و <code>kubectl describe pod NAME</code>","تعيد تثبيت Kubernetes","تمسح الـ cluster","تعمل ping لـ Google"],0,"التطبيق بيقع. واللوجات غالبًا بتوريك الـ error."],
  ["إيه دور الـ readiness probe؟",["بتقول لـ Kubernetes إمتى الـ Pod يقدر يستقبل ترافيك","بتعيد تشغيل الـ node","بتبني الـ image","بتمسح Pods قديمة"],0,"الـ Pods اللي مش جاهزة بتتشال من endpoints الـ Service."],
  ["الـ <code>replicas: 3</code> معناها إيه؟",["شغّل 3 Pods متطابقة","استخدم 3 CPUs","استنى 3 ثواني","اعمل 3 backups"],0,"الـ Deployment بيحافظ على 3 Pods شغالة."],
  ["ليه <code>kubectl delete pod web-abc</code> مبيسيبكش من غير Pods؟",["الـ Deployment بيلاحظ وبيعمل بديل","Kubernetes بتتجاهل المسح","الـ Pods مينفعش تتمسح","الـ node بيعمل restart"],0,"الـ controller بيرجّع العدد المطلوب من الـ replicas."],
  ["هل الـ Kubernetes Secrets مشفّرة افتراضيًا؟",["لأ، دي base64-encoded بس، فقيّد الوصول وفكّر في encryption at rest","أيوه، وبقوة","هي ملفات عادية في الـ image","هي عامة"],0,"الـ base64 ترميز مش أمان."],
  ["الـ resource <b>limits</b> بتعمل إيه؟",["بتحدد أقصى CPU وذاكرة الـ container ممكن يستخدمها","بتزوّد السرعة","بتضيف replicas","بتخبي اللوجات"],0,"بتمنع container واحد من إنه ياكل موارد الباقي."],
  ["النسخة الجديدة فيها bug. ترجع للنسخة اللي قبلها إزاي؟",["<code>kubectl rollout undo deployment/NAME</code>","تمسح الـ cluster","تعيد تثبيت Docker","تستنى"],0,"الـ Deployments بتحتفظ بتاريخ الـ revisions."],
  ["أنهي نوع Service بيفتح بورت على كل node (مفيد في الـ lab)؟",["NodePort","ClusterIP","ExternalName بس","ولا واحد"],0,"الـ ClusterIP داخلي بس. والـ NodePort بيفتح بورت على كل node."],
  ["شايف <code>ImagePullBackOff</code>. أرجح سبب؟",["اسم الـ image أو الـ tag غلط، أو الـ credentials ناقصة","الـ CPU سخن","الـ YAML فيه مسافات كتير","الـ cluster مليان replicas"],0,"راجع مرجع الـ image وصلاحية الوصول للـ registry."],
  ["الـ Namespace بتستخدم في إيه؟",["فصل الـ resources (مثلًا حسب الفريق أو البيئة)","تخزين images","تشفير الترافيك","تشغيل الاختبارات"],0,"اعتبرها فولدرات جوه الـ cluster."],
  ["ليه نحط <code>runAsNonRoot: true</code>؟",["بيمنع الـ containers من التشغيل كـ root فبيحدّ ضرر الاختراق","بيسرّع الـ pods","بيضيف replicas","YAML بتطلبه"],0,"خطوة hardening أساسية."]
 ]
}
});
