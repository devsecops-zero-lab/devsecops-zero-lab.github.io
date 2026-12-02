window.CHAPTERS.push(
{
 id:"c6", week:2, hours:"8-10", title:"Docker و Docker Compose", en:"Docker & Containers",
 explain:[
  "المشكلة: \"على جهازي شغال!\" وعلى السيرفر لأ. السبب إن البيئات مختلفة (إصدار Node، مكتبات، نظام تشغيل). <b>Docker</b> بيحل ده: بيحط التطبيق وكل اللي محتاجه في صندوق واحد اسمه <b>Container</b>، بيشتغل بنفس الشكل في أي مكان.",
  "<b>Image</b> هو القالب (للقراءة فقط، زي ISO). <b>Container</b> هو نسخة شغالة من الـ Image. تقدر تشغل 10 containers من نفس الـ Image. <b>Registry</b> مكان بتخزن فيه الـ Images (أشهره <b>Docker Hub</b>).",
  "<b>الفرق عن الـ Virtual Machine:</b> الـ VM بتشغل نظام تشغيل كامل، أما الـ Container بيشارك kernel الجهاز فهو أخف وأسرع (ثواني مش دقايق).",
  "<b>أوامر أساسية:</b> <code>docker run -d -p 8080:80 nginx</code> (شغّل nginx، وافتح بورت 8080 عندك على 80 جوه) · <code>docker ps</code> · <code>docker logs ID</code> · <code>docker exec -it ID sh</code> · <code>docker stop ID</code> · <code>docker images</code> · <code>docker build -t myapp .</code>.",
  "<b>Dockerfile:</b> ملف نصي بيقول إزاي نبني الـ Image: <code>FROM</code> (الأساس) · <code>WORKDIR</code> · <code>COPY</code> · <code>RUN</code> (وقت البناء) · <code>EXPOSE</code> · <code>CMD</code> (الأمر وقت التشغيل). كل سطر بيعمل Layer، والـ Docker بيعمل Cache للـ Layers.",
  "<b>Volumes:</b> الـ Container بيتمسح كل اللي جواه لما ينمسح. عشان تحتفظ بالبيانات استخدم Volume: <code>-v mydata:/var/lib/data</code>. <b>Networks:</b> الـ Containers بتتكلم مع بعض بالاسم لو على نفس الشبكة.",
  "<b>Docker Compose:</b> ملف <code>docker-compose.yml</code> بتعرّف فيه أكتر من Container (مثلاً تطبيق + قاعدة بيانات) وتشغلهم كلهم بأمر واحد: <code>docker compose up -d</code>.",
  "<b>أمان Docker (مقدمة):</b> استخدم Image صغيرة (alpine)، شغّل بمستخدم غير root (<code>USER node</code>)، ما تحطش أسرار جوه الـ Image، وما تستخدمش tag <code>latest</code> في الإنتاج. هنفحص الـ Images بـ Trivy في الفصل 10."
 ],
 video:{id:"3c-iBn73dDE", title:"Docker Tutorial for Beginners [FULL COURSE in 3 Hours]", channel:"TechWorld with Nana", note:"أحسن شرح مرئي. ثبّت Docker (أو استخدم Docker Playground على Killercoda) وطبق معاه. شغّله 360p لو النت ضعيف."},
 video2:{id:"fqMOX6JJhGo", title:"Docker Tutorial for Beginners - A Full DevOps Course on How to Run Applications in Containers", channel:"freeCodeCamp.org", note:"اختياري: كورس تاني فيه تطبيق عملي."},
 quick:[
  ["الفرق بين Image و Container:",["Image قالب، Container نسخة شغالة منه","هما نفس الحاجة","Container قالب، Image نسخة شغالة","Image بيشتغل على الـ GPU"],0,"Image للقراءة، وContainer بيتشغل منه."],
  ["الأمر لبناء Image من Dockerfile:",["docker build -t myapp .","docker make myapp","docker create .","docker start myapp"],0,"النقطة معناها فولدر Dockerfile الحالي."],
  ["<code>-p 8080:80</code> معناها:",["بورت 8080 على جهازي بيوصل لبورت 80 جوه الـ Container","بورت 80 على جهازي لـ 8080 جوه","الباسورد 8080","عدد الـ CPUs"],0,"host:container."],
  ["ليه نستخدم Volume؟",["عشان البيانات تفضل بعد ما الـ Container يتمسح","عشان نسرّع الشبكة","عشان نشفّر","عشان نغير الـ Image"],0,"الـ Container مؤقت بطبيعته."]
 ],
 big:[
  ["الفرق بين Container و VM:",["Container أخف لأنه بيشارك kernel الجهاز","VM أخف","مفيش فرق","Container بيحتاج نظام تشغيل كامل"],0,"الـ Container بيبدأ في ثواني."],
  ["Dockerfile instruction بيحدد الصورة الأساسية:",["FROM","RUN","CMD","COPY"],0,"مثال: FROM node:20-alpine"],
  ["أيهما بيتنفذ وقت تشغيل الـ Container؟",["CMD","RUN","FROM","COPY"],0,"RUN بيتنفذ وقت البناء، CMD وقت التشغيل."],
  ["ليه نكتب COPY package*.json ثم RUN npm install قبل COPY . . ؟",["للاستفادة من الـ Layer Cache وتسريع البناء","لأنه إجباري","عشان الأمان فقط","مفيش سبب"],0,"لو الكود اتغير بس، مش هتعيد تثبيت الـ dependencies."],
  ["ممارسة أمان صحيحة في Dockerfile:",["USER node (مستخدم غير root)","تشغيل كـ root دايمًا","وضع الباسوردات في ENV","استخدام latest"],0,"أقل صلاحية ممكنة."],
  ["أمر لتشغيل ملف Compose في الخلفية:",["docker compose up -d","docker run compose","docker compose build only","docker up"],0,"-d = detached."],
  ["لو عايز تدخل جوه Container شغال لتجربة أوامر:",["docker exec -it ID sh","docker enter ID","docker open ID","docker ssh ID"],0,"exec بينفذ أمر جوه Container شغال."],
  ["أين بنخزن الـ Images عادة ونشاركها؟",["Registry زي Docker Hub","في Git","في /etc","في الـ RAM"],0,"Docker Hub أو GHCR أو ECR."]
 ],
 lab:{title:"Docker Playground على Killercoda (Docker في المتصفح)", url:"https://killercoda.com/peakscale/course/playgrounds/containers", cost:"مجاني (محتاج تسجيل مجاني بـ GitHub أو Google أو Email). تمارين جاهزة: killercoda.com/docker/scenario/dockerfile-best-practices",
  steps:["افتح الـ Docker Playground على Killercoda، سجل دخول مجاني (GitHub أو Google أو Email) واستنى البيئة تجهز (بتاخد دقيقة).","نفذ <code>docker run -d -p 80:80 nginx</code> ثم جرب <code>curl localhost:80</code> من الـ Terminal.","اعمل Dockerfile بسيط: FROM nginx + COPY index.html. ابنِه وشغّله.","جرب <code>docker logs</code> و <code>docker exec -it</code> وامسح الـ Container وابدأ واحد جديد.","اعمل Compose بسيط فيه nginx + redis."]},
 side:{title:"Side Quest 6: Dockerize تطبيق Node.js", why:"ده قلب مشروعك: تطبيق صغير وDockerfile احترافي.", steps:[
  "في الـ Repo اعمل فولدر <code>app</code> وجواه <code>package.json</code> و<code>server.js</code> (تطبيق Express فيه <code>/</code> و <code>/health</code>). الكود الجاهز تحت.",
  "اعمل <code>Dockerfile</code> و <code>.dockerignore</code> (فيه node_modules و .git).",
  "ابنِ الـ Image: <code>docker build -t devsecops-app ./app</code> وشغّله: <code>docker run -p 3000:3000 devsecops-app</code> وجرب <code>curl localhost:3000/health</code>.",
  "اعمل <code>docker-compose.yml</code> يشغل التطبيق.",
  "ضيف في README قسم Run with Docker."
 ],
 code:[
  {file:"app/package.json", text:"{\n  \"name\": \"devsecops-app\",\n  \"version\": \"1.0.0\",\n  \"main\": \"server.js\",\n  \"scripts\": { \"start\": \"node server.js\", \"test\": \"node --test\" },\n  \"dependencies\": { \"express\": \"^4.19.2\" }\n}"},
  {file:"app/server.js", text:"const express = require('express');\nconst app = express();\n\napp.get('/', (req, res) => res.send('Hello DevSecOps'));\napp.get('/health', (req, res) => res.json({ status: 'ok' }));\n\nmodule.exports = app;\n\nif (require.main === module) {\n  app.listen(3000, () => console.log('listening on 3000'));\n}"},
  {file:"app/Dockerfile", text:"FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm install --omit=dev\nCOPY . .\nUSER node\nEXPOSE 3000\nCMD [\"node\", \"server.js\"]"},
  {file:"docker-compose.yml", text:"services:\n  app:\n    build: ./app\n    ports:\n      - \"3000:3000\"\n    restart: unless-stopped"}
 ],
 note:"بعد أول <code>npm install</code> هيتعمل <code>package-lock.json</code>. اعمله Commit، وبعدها غيّر في Dockerfile الأمر لـ <code>npm ci --omit=dev</code> (أدق وأأمن).",
 deliver:"Dockerfile + docker-compose.yml شغالين ومتوثقين."}
},
{
 id:"c7", week:2, hours:"6-8", title:"CI/CD و GitHub Actions", en:"CI/CD with GitHub Actions",
 explain:[
  "<b>CI (Continuous Integration):</b> كل ما حد يرفع كود، سيرفر بيبني ويختبر الكود أوتوماتيك ويقولك لو في حاجة اتكسرت. <b>CD (Continuous Delivery/Deployment):</b> بعد ما الاختبار ينجح، الكود بيتنشر أوتوماتيك (أو بموافقة بزرار).",
  "<b>GitHub Actions</b> هو نظام الـ CI/CD الجاهز جوه GitHub. مجاني للـ Repos العامة. بتكتب ملف YAML في <code>.github/workflows/</code> وهو بيشتغل لوحده.",
  "<b>المفاهيم:</b> <b>Workflow</b> (الملف كله) · <b>Event/Trigger</b> (<code>on: push</code>) · <b>Job</b> (مجموعة خطوات على جهاز واحد) · <b>Step</b> (خطوة) · <b>Runner</b> (الجهاز اللي بينفذ، مثلاً <code>ubuntu-latest</code>) · <b>Action</b> (خطوة جاهزة بتستخدمها، زي <code>actions/checkout@v4</code>).",
  "<b>Secrets:</b> الأسرار (باسوردات، tokens) بتتحط في Settings → Secrets and variables → Actions، وبتقراها بـ <code>${{ secrets.NAME }}</code>. ما تكتبهاش في الكود أبدًا. بتتخبى في اللوجات تلقائيًا.",
  "<b>أمان:</b> استخدم أقل صلاحيات للـ <code>GITHUB_TOKEN</code> (<code>permissions: contents: read</code>)، وثبّت إصدارات الـ Actions اللي بتستخدمها، وما تستخدمش Actions من مصادر مش موثوقة.",
  "<b>مثال تدفق:</b> Push → Checkout الكود → Install dependencies → Test → Build Docker image → (بعدين) Scan → Push image. لو أي خطوة فشلت (exit code غير صفر) الـ Pipeline كلها بتفشل.",
  "<b>اقرا اللوج:</b> أهم مهارة هي قراءة سبب فشل الـ Workflow في تبويب Actions وتصليحه. الفشل مش عيب، ده الشغل اليومي."
 ],
 video:{id:"R8_veQiYBjI", title:"GitHub Actions Tutorial - Basic Concepts and CI/CD Pipeline with Docker", channel:"TechWorld with Nana", note:"شرح ممتاز للمفاهيم مع مثال بـ Docker."},
 video2:null,
 quick:[
  ["CI معناه:",["بناء واختبار الكود أوتوماتيك عند كل تغيير","شراء سيرفر","تصميم موقع","مراجعة بشرية فقط"],0,"Continuous Integration."],
  ["ملفات الـ Workflows بتتحط في:",[".github/workflows/","/etc/actions","src/ci/","docs/"],0,"لازم المسار ده بالظبط."],
  ["Runner هو:",["الجهاز اللي بينفذ الـ Job","لغة برمجة","نوع Secret","ملف YAML"],0,"مثال: ubuntu-latest."],
  ["أين نخزن Token سري في GitHub Actions؟",["Settings → Secrets","في الكود","في README","في اسم الـ Branch"],0,"استخدم ${{ secrets.NAME }}."]
 ],
 big:[
  ["<code>on: [push, pull_request]</code> معناها:",["الـ Workflow يشتغل عند push أو فتح PR","يشتغل مرة في اليوم","يمسح الـ Repo","يوقف الـ Actions"],0,"ده الـ Trigger."],
  ["لو خطوة رجعت exit code = 1:",["الـ Job بيفشل","بيكمل عادي","بيتجاهل","بيحذف الكود"],0,"أي exit code غير صفر = فشل."],
  ["<code>actions/checkout@v4</code> بتعمل إيه؟",["تنزل كود الـ Repo على الـ Runner","تحذف الكود","ترفع Docker image","تعمل Merge"],0,"من غيرها الـ Runner مش هيلاقي الكود."],
  ["أفضل تصرف لو الـ Pipeline فشل؟",["أقرا اللوج وأعرف السبب وأصلحه","أمسح الـ Workflow","أتجاهله","أعمل Repo جديد"],0,"قراءة اللوج مهارة أساسية."],
  ["ليه نحدّد <code>permissions: contents: read</code>؟",["لتقليل صلاحيات الـ Token (Least Privilege)","لتسريع الـ Workflow","عشان GitHub بيطلب","لا فرق"],0,"لو اتخترق Step، الضرر يبقى محدود."],
  ["Job و Step: أيهما أكبر؟",["Job فيه Steps","Step فيه Jobs","نفس الشيء","مفيش علاقة"],0,"Workflow ⊃ Jobs ⊃ Steps."],
  ["الـ Secret اتطبع في اللوج بالغلط (مثلاً في echo). الصح:",["نعتبره مكشوف ونغيّره","مفيش مشكلة","نمسح اللوج بس","نعمل Commit"],0,"أي سر انكشف لازم يتغير."]
 ],
 lab:{title:"GitHub Skills: Hello GitHub Actions", url:"https://github.com/skills/hello-github-actions", cost:"مجاني (محتاج حساب GitHub). الكورس بيتعمل داخل Repo جاهز على حسابك",
  steps:["افتح اللينك واضغط Start course (بيعمل Repo على حسابك).","اتبع التعليمات: أول Workflow، Trigger، Job، Steps.","كمّل لحد ما يقولك Course complete.","بعد كده شوف تبويب Actions في أي Repo ليك وجرب Re-run job."]},
 side:{title:"Side Quest 7: أول CI Pipeline", why:"أهم حاجة في مشروع DevSecOps: Pipeline أوتوماتيك.", steps:[
  "اعمل اختبار بسيط للتطبيق: ملف <code>app/test.js</code> (تحت).",
  "اعمل الملف <code>.github/workflows/ci.yml</code> (تحت).",
  "اعمل Push على Branch جديد وافتح PR وشوف الـ Pipeline بتشتغل في تبويب Actions.",
  "لو فشلت، اقرا اللوج وصلّح. لما تنجح، ادمج الـ PR.",
  "ضيف Badge الـ CI في الـ README."
 ],
 code:[
  {file:"app/test.js", text:"const test = require('node:test');\nconst assert = require('node:assert');\nconst app = require('./server');\n\ntest('health endpoint returns ok', async () => {\n  const server = app.listen(0);\n  const { port } = server.address();\n  const res = await fetch(`http://localhost:${port}/health`);\n  const body = await res.json();\n  server.close();\n  assert.strictEqual(body.status, 'ok');\n});"},
  {file:".github/workflows/ci.yml", text:"name: CI\non:\n  push:\n    branches: [main]\n  pull_request:\n\npermissions:\n  contents: read\n\njobs:\n  build-test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 20\n      - name: Install\n        run: npm ci\n        working-directory: app\n      - name: Test\n        run: npm test\n        working-directory: app\n      - name: Build Docker image\n        run: docker build -t devsecops-app:${{ github.sha }} ./app"}
 ],
 note:"<code>npm ci</code> محتاج <code>app/package-lock.json</code>. اعمل <code>npm install</code> محليًا مرة وارفع الملف.",
 deliver:"Workflow أخضر ✅ + Badge في README."}
},
{
 id:"c8", week:3, hours:"8-10", title:"Kubernetes", en:"Kubernetes (K8s)",
 explain:[
  "لما يبقى عندك عشرات الـ Containers على عدة سيرفرات، محتاج حد ينظمهم: يشغلهم، يعيد تشغيل اللي وقع، ويزودهم وقت الضغط. ده شغل <b>Kubernetes</b> (اختصاره K8s)، نظام <b>Container Orchestration</b>.",
  "<b>Cluster</b> = مجموعة أجهزة. فيه <b>Control Plane</b> (المخ: بياخد القرارات) و<b>Nodes</b> (الأجهزة اللي بتشغل التطبيقات).",
  "<b>Pod:</b> أصغر وحدة، فيها Container أو أكتر. <b>Deployment:</b> بيقول \"عايز 3 نسخ من التطبيق ده\" وK8s بيحافظ على العدد ده ويعمل Updates تدريجية. <b>Service:</b> عنوان ثابت للوصول للـ Pods (لأن الـ Pods بتتغير). <b>Namespace:</b> تقسيم منطقي. <b>ConfigMap/Secret:</b> إعدادات وأسرار.",
  "<b>kubectl</b> هي أداة سطر الأوامر: <code>kubectl get pods</code> · <code>kubectl apply -f file.yaml</code> · <code>kubectl describe pod NAME</code> · <code>kubectl logs NAME</code> · <code>kubectl delete -f file.yaml</code> · <code>kubectl scale deployment app --replicas=3</code>.",
  "<b>Declarative:</b> إنت مش بتقول \"شغّل\"، إنت بتكتب الحالة المطلوبة في YAML وK8s بيوصل لها. <b>Self-healing:</b> امسح Pod وهتشوف Deployment بيرجّعه.",
  "<b>للتجربة محليًا:</b> <b>minikube</b> أو <b>kind</b> (محتاجين Docker)، أو بدون تثبيت: Killercoda Kubernetes Playground في المتصفح.",
  "<b>أمان K8s (مقدمة):</b> لا تشغّل Containers كـ root (<code>runAsNonRoot: true</code>)، حدّد الـ Resources (<code>limits</code>)، لا تحط Secrets في YAML عادي في Git، واستخدم Namespaces. هنكمل في فصل الأمان."
 ],
 video:{id:"X48VuDVv0do", title:"Kubernetes Tutorial for Beginners [FULL COURSE in 4 Hours]", channel:"TechWorld with Nana", note:"الكورس الأشهر. مش لازم تخلصه في يوم، قسّمه على يومين."},
 video2:{id:"Wf2eSG3owoA", title:"Docker and Kubernetes - Full Course for Beginners", channel:"freeCodeCamp.org", note:"اختياري: بديل لو حبيت تراجع Docker وK8s مع بعض."},
 quick:[
  ["Pod هو:",["أصغر وحدة تشغيل في K8s فيها Container أو أكتر","جهاز كامل","ملف YAML","اسم أمر"],0,"الـ Pod هو الأساس."],
  ["Deployment وظيفته:",["يحافظ على عدد معين من نسخ التطبيق ويعمل Updates","يصمم الشبكة","يخزن الباسوردات","يشفّر الـ Disk"],0,"مثال replicas: 3."],
  ["Service بتفيد في:",["عنوان ثابت للوصول للـ Pods","تشفير الـ Images","بناء الـ Images","كتابة الكود"],0,"لأن الـ Pods IPs بتتغير."],
  ["أمر لعرض الـ Pods:",["kubectl get pods","kubectl list","docker pods","kube show"],0,"get pods."]
 ],
 big:[
  ["لو مسحت Pod تابع لـ Deployment:",["K8s بيعمل Pod جديد (self-healing)","التطبيق بيتوقف للأبد","Cluster بيتمسح","مفيش أي حاجة تحصل"],0,"Deployment بيحافظ على الحالة المطلوبة."],
  ["أمر تطبيق ملف YAML:",["kubectl apply -f app.yaml","kubectl run app.yaml","kubectl push app.yaml","kubectl up"],0,"apply."],
  ["Control Plane هو:",["المكوّن اللي بيدير الـ Cluster ويتخذ القرارات","جهاز التخزين","Container","موقع"],0,"الـ Nodes بتنفذ."],
  ["أول أمر تفحص بيه Pod فيه مشكلة:",["kubectl describe pod NAME و kubectl logs NAME","kubectl delete ns","reboot","docker prune"],0,"describe بيورّيك الأحداث، logs بيورّيك اللوج."],
  ["<code>runAsNonRoot: true</code> بتعمل إيه؟",["تمنع تشغيل الـ Container كـ root","تفتح بورت","تسرّع الشبكة","تحذف Pod"],0,"ممارسة أمان أساسية."],
  ["ليه ما نحطش Secrets عادية في Git؟",["لأن أي حد يقدر يقراها (Base64 مش تشفير)","لأنها بطيئة","K8s مش بيقبلها","مفيش مشكلة"],0,"Base64 ترميز مش تشفير!"],
  ["الأمر لزيادة النسخ لـ 3:",["kubectl scale deployment app --replicas=3","kubectl grow app 3","kubectl add 3","kubectl copy app"],0,"scale."]
 ],
 lab:{title:"Killercoda Kubernetes Playground", url:"https://killercoda.com/playgrounds/scenario/kubernetes", cost:"مجاني (Killercoda محتاج تسجيل مجاني بـ GitHub أو Google أو Email). Cluster من 2 Nodes",
  steps:["افتح الـ Kubernetes Playground واستنى الـ Cluster يجهز.","<code>kubectl get nodes</code> و <code>kubectl get pods -A</code>.","<code>kubectl create deployment web --image=nginx --replicas=2</code> ثم <code>kubectl get pods</code>.","امسح Pod واحد وشوف K8s بيرجّعه: <code>kubectl delete pod NAME</code>.","<code>kubectl expose deployment web --port=80 --type=NodePort</code> و <code>kubectl get svc</code>.","جرب <code>kubectl scale deployment web --replicas=4</code>."]},
 side:{title:"Side Quest 8: Kubernetes Manifests", why:"بتثبت إنك تعرف تنشر التطبيق على Kubernetes.", steps:[
  "ارفع Image التطبيق لـ Docker Hub (أو جرب محليًا بـ kind: <code>kind load docker-image</code>).",
  "اعمل فولدر <code>k8s</code> فيه <code>deployment.yaml</code> و <code>service.yaml</code> (تحت).",
  "في Killercoda أو minikube/kind نفذ <code>kubectl apply -f k8s/</code> وتأكد إن الـ Pods شغالة وإن الـ Service بترد.",
  "خد Screenshot لـ <code>kubectl get pods,svc</code> وحطه في <code>docs/</code>.",
  "ضيف قسم Kubernetes في الـ README فيه الأوامر."
 ],
 code:[
  {file:"k8s/deployment.yaml", text:"apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: devsecops-app\nspec:\n  replicas: 2\n  selector:\n    matchLabels:\n      app: devsecops-app\n  template:\n    metadata:\n      labels:\n        app: devsecops-app\n    spec:\n      securityContext:\n        runAsNonRoot: true\n        runAsUser: 1000\n      containers:\n        - name: app\n          image: YOUR_DOCKERHUB_USER/devsecops-app:1.0.0\n          ports:\n            - containerPort: 3000\n          resources:\n            requests: { cpu: 50m, memory: 64Mi }\n            limits: { cpu: 250m, memory: 128Mi }\n          readinessProbe:\n            httpGet: { path: /health, port: 3000 }"},
  {file:"k8s/service.yaml", text:"apiVersion: v1\nkind: Service\nmetadata:\n  name: devsecops-app\nspec:\n  selector:\n    app: devsecops-app\n  ports:\n    - port: 80\n      targetPort: 3000"}
 ],
 note:"غيّر <code>YOUR_DOCKERHUB_USER</code> باسمك. الـ Image لازم تكون موجودة في Registry (Docker Hub مجاني).",
 deliver:"فولدر k8s + Screenshot من Cluster شغال."}
},
{
 id:"c9", week:3, hours:"8-10", title:"مفاهيم DevSecOps و OWASP Top 10", en:"DevSecOps Concepts & OWASP Top 10",
 explain:[
  "<b>DevSecOps</b> معناه إن الأمان مسؤولية الكل، وبيتحط جوه الـ Pipeline مش في آخر المشروع. الفكرة: ثغرة تتلقط في الكود أرخص بكتير من ثغرة تتلقط بعد الاختراق.",
  "<b>أنواع الفحص:</b> <b>SAST</b> (فحص الكود نفسه من غير تشغيله، زي SonarQube/CodeQL) · <b>DAST</b> (فحص التطبيق وهو شغال، زي OWASP ZAP) · <b>SCA</b> (فحص المكتبات والـ Dependencies الضعيفة، زي Dependabot/Trivy) · <b>Secret Scanning</b> (دور على باسوردات متسربة، زي Gitleaks) · <b>Container Scanning</b> (فحص الـ Images، زي Trivy) · <b>IaC Scanning</b> (فحص ملفات Terraform/K8s).",
  "<b>CIA Triad:</b> <b>Confidentiality</b> (السرية) · <b>Integrity</b> (سلامة البيانات) · <b>Availability</b> (التوفر). أي ثغرة بتضرب واحد منهم.",
  "<b>CVE</b> رقم رسمي لثغرة معروفة (مثال: CVE-2021-44228 هي Log4Shell). <b>CVSS</b> درجة خطورتها من 0 لـ 10 (Low, Medium, High, Critical). <b>SBOM</b> قايمة بكل المكونات والمكتبات في تطبيقك.",
  "<b>OWASP Top 10</b> قايمة توعية بأخطر 10 مخاطر في تطبيقات الويب. أحدث إصدار هو <b>2025</b> (اللي قبله كان 2021): A01 Broken Access Control · A02 Security Misconfiguration · A03 Software Supply Chain Failures · A04 Cryptographic Failures · A05 Injection · A06 Insecure Design · A07 Authentication Failures · A08 Software or Data Integrity Failures · A09 Security Logging and Alerting Failures · A10 Mishandling of Exceptional Conditions. (في 2021 كان SSRF قايمة لوحده، وفي 2025 بقى جزء من Broken Access Control.) كتير من الفيديوهات لسه بتستخدم ترقيم 2021، فافهم الأفكار مش الأرقام بس، وراجع owasp.org/Top10 لأي تحديث.",
  "<b>مثال Injection:</b> لو الكود بيركّب استعلام SQL من مدخلات المستخدم، ممكن المهاجم يكتب <code>' OR '1'='1</code> فيشوف كل البيانات. الحل: <b>Parameterized queries</b> والتحقق من المدخلات.",
  "<b>Least Privilege و Defense in Depth:</b> أقل صلاحية تكفي، وأكتر من طبقة حماية. <b>Supply Chain Security:</b> اللي بتستخدمه من مكتبات وImages جزء من أمانك.",
  "<b>أخلاقيات:</b> تدرّب بس على أهداف قانونية مصرّح بيها (Juice Shop، PortSwigger labs). ما تجرّبش على مواقع حقيقية من غير إذن مكتوب."
 ],
 video:{id:"F5KJVuii0Yw", title:"Web App Vulnerabilities - DevSecOps Course for Beginners", channel:"freeCodeCamp.org (المدرّب: Beau Carnes)", note:"بيشرح ثغرات الويب الأساسية بأمثلة عملية."},
 video2:{id:"gLJdrXPn0ns", title:"DevSecOps Tutorial for Beginners | CI Pipeline with GitHub Actions and Docker Scout", channel:"TechWorld with Nana", note:"شرح عملي لفكرة الفحص الأمني داخل الـ Pipeline."},
 quick:[
  ["SAST معناه:",["فحص الكود من غير تشغيله","فحص التطبيق وهو شغال","فحص الشبكة","نسخ احتياطي"],0,"Static Application Security Testing."],
  ["DAST معناه:",["فحص التطبيق وهو شغال","فحص الكود الثابت","كتابة تقارير","تشفير"],0,"Dynamic testing."],
  ["CVE هو:",["رقم رسمي لثغرة معروفة","نوع فيروس","أداة فحص","لغة برمجة"],0,"Common Vulnerabilities and Exposures."],
  ["SQL Injection بيحصل لما:",["التطبيق يدمج مدخلات المستخدم في استعلام SQL من غير حماية","الباسورد يكون قصير","الشبكة بطيئة","الـ CPU مشغول"],0,"الحل: Parameterized queries."]
 ],
 big:[
  ["أي دي أداة SCA؟",["Dependabot/Trivy (بتفحص المكتبات)","Wireshark","Photoshop","Docker Hub"],0,"SCA = Software Composition Analysis."],
  ["أيها بيكتشف باسورد اتحط بالغلط في الكود؟",["Secret scanning (Gitleaks)","DAST","Load testing","Compression"],0,"Gitleaks بيمسح الكود والتاريخ."],
  ["أي من دول من OWASP Top 10؟",["Broken Access Control","Slow Wi-Fi","Large Images","Old Monitors"],0,"A01 في قايمة 2025 كمان."],
  ["Shift Left معناه:",["نفحص الأمان من بدري في الـ Pipeline","نأجل الأمان","نشيل الاختبارات","نعمل Deploy أسرع بس"],0,"أرخص وأأمن."],
  ["CVSS 9.8 يعتبر:",["Critical","Low","Medium","معلومة بس"],0,"9.0-10 = Critical."],
  ["مفهوم Least Privilege معناه:",["نادّي كل مستخدم/خدمة أقل صلاحيات لازمة","الكل Admin","نمنع الدخول تمامًا","نعطي الصلاحية بدون حدود"],0,"بيقلل الضرر لو حصل اختراق."],
  ["أنسب مكان تتدرب فيه على الاختراق الأخلاقي:",["بيئات قانونية زي Juice Shop و PortSwigger Labs","مواقع حقيقية بدون إذن","موقع الجامعة","أي موقع"],0,"التدريب بدون إذن مخالف للقانون."],
  ["SBOM هو:",["قايمة بكل مكونات ومكتبات التطبيق","نوع هجوم","أداة Build","بروتوكول"],0,"Software Bill of Materials."]
 ],
 lab:{title:"PortSwigger Web Security Academy + OWASP Juice Shop (محلي)", url:"https://portswigger.net/web-security", cost:"مجاني (حساب مجاني). Juice Shop: شغّله بـ Docker: docker run -p 3000:3000 bkimminich/juice-shop ثم افتح http://localhost:3000",
  steps:["اعمل حساب PortSwigger مجاني وادخل مسار SQL injection. خلّص أول 3 Labs (Apprentice).","شغل Juice Shop بـ Docker وافتحه. دوّر على صفحة Score Board وحل 3 تحديات سهلة (1 نجمة).","لكل تحدي اكتب: نوع الثغرة (OWASP category) والحل بجملتين.","(بونص) اقرا صفحة owasp.org/Top10 بتاعة أول 3 مخاطر."]},
 side:{title:"Side Quest 9: Threat Model و SECURITY.md", why:"بتبين تفكير أمني، مش بس أدوات.", steps:[
  "اعمل ملف <code>docs/threat-model.md</code>: اوصف التطبيق والـ Pipeline، وحدد 5 تهديدات (باسورد متسرب في Git، Image فيها ثغرة، Dependency قديمة، صلاحيات زيادة للـ Token، Container root) وكل واحد معاه إجراء مواجهة.",
  "اعمل <code>SECURITY.md</code> في الـ Repo يشرح إزاي تبلّغ عن ثغرة.",
  "من Settings → Code security فعّل: Dependabot alerts وSecret scanning (وPush protection لو متاحة).",
  "اعمل ملف <code>.github/dependabot.yml</code> (تحت) لتحديث npm وDocker وGitHub Actions.",
  "اكتب في <code>docs/juice-shop-notes.md</code> ملخص التحديات اللي حليتها."
 ],
 code:[
  {file:".github/dependabot.yml", text:"version: 2\nupdates:\n  - package-ecosystem: npm\n    directory: /app\n    schedule: { interval: weekly }\n  - package-ecosystem: docker\n    directory: /app\n    schedule: { interval: weekly }\n  - package-ecosystem: github-actions\n    directory: /\n    schedule: { interval: weekly }"}
 ],
 deliver:"threat-model.md + SECURITY.md + Dependabot شغال."}
},
{
 id:"c10", week:4, hours:"10-14", title:"أدوات الفحص الأمني (Trivy, Gitleaks, SonarQube) + مشروع الـ CV", en:"Security Scanning Pipeline & CV Project",
 explain:[
  "دلوقتي هنجمع كل حاجة: Pipeline بتبني، تختبر، وتفحص أمنيًا، وتفشل لو لقت مشكلة خطيرة. ده المشروع اللي هتحطه في الـ CV.",
  "<b>Gitleaks:</b> بيدور على أسرار متسربة (API keys, passwords, tokens) في الكود وفي تاريخ Git. تشغله محليًا أو في الـ CI. لو لقى سر، الـ Pipeline تفشل، وإنت تغيّر السر فورًا.",
  "<b>Trivy:</b> أداة مفتوحة المصدر من Aqua Security بتفحص الـ Container Images والملفات والـ Dependencies وملفات الـ IaC. <code>trivy image --severity HIGH,CRITICAL myapp</code>. الـ <code>--exit-code 1</code> بيخلي الـ Pipeline تفشل لو لقى ثغرات.",
  "<b>SonarQube / SonarCloud:</b> أداة SAST بتحلل جودة الكود والثغرات. SonarQube Community بتنصّبها بنفسك (بتاخد موارد)، و<b>SonarCloud</b> نسخة سحابية. بديل مجاني ومدمج في GitHub: <b>CodeQL</b>. للمبتدئ ابدأ بـ CodeQL.",
  "<b>إزاي تتعامل مع نتايج الفحص:</b> (1) اقرا الثغرة وخطورتها. (2) هل في إصدار مصلّح؟ حدّث. (3) لو false positive أو مش مؤثرة، وثّق سبب التجاهل. (4) ما تتجاهلش بصمت.",
  "<b>ملحوظة صريحة:</b> Trivy على Image قديمة هيطلّع ثغرات كتير. ده طبيعي. الشغل هو تقليلها (Image أصغر، تحديث الـ base image، <code>--ignore-unfixed</code>) مش إخفاءها.",
  "<b>الـ CV:</b> المشروع النهائي = Repo فيه تطبيق + Dockerfile + CI + K8s manifests + فحوصات أمنية + README ممتاز بصور. مثال سطر للـ CV: \"Built a CI/CD pipeline with GitHub Actions that builds, tests, and scans a Dockerized Node.js app using Gitleaks and Trivy.\" اكتب بس اللي عملته فعلًا.",
  "<b>صراحة:</b> الكورس ده بيديك أساس عملي ومشروع تعرضه، لكنه مش بيضمن وظيفة. التوظيف بيعتمد على السوق والمقابلات والتقديم المستمر. كمّل تعلم (Python, Terraform, AWS) بعد ما تبدأ تقدّم."
 ],
 video:{id:"gLJdrXPn0ns", title:"DevSecOps Tutorial for Beginners | CI Pipeline with GitHub Actions and Docker Scout", channel:"TechWorld with Nana", note:"مثال كامل لـ Pipeline أمني. صراحة: ملقيناش كورس كامل مجاني من قناة كبيرة عن Trivy/Gitleaks/SonarQube بنفس الجودة، فاستخدم الوثائق الرسمية (تحت) مع الفيديو ده."},
 video2:null,
 links:[
  {t:"Trivy: Getting Started (الوثائق الرسمية)", u:"https://www.trivy.dev/docs/latest/getting-started/"},
  {t:"Gitleaks (GitHub الرسمي)", u:"https://github.com/gitleaks/gitleaks"},
  {t:"CodeQL / Code scanning (GitHub Docs)", u:"https://docs.github.com/en/code-security/code-scanning/introduction-to-code-scanning/about-code-scanning-with-codeql"}
 ],
 quick:[
  ["Gitleaks بيفحص إيه؟",["أسرار متسربة في الكود والتاريخ","سرعة الشبكة","حجم الـ Image","الـ RAM"],0,"API keys, passwords, tokens."],
  ["Trivy بيفحص:",["Images وملفات وDependencies وIaC","الصور الشخصية","الـ Wi-Fi","الـ BIOS"],0,"أداة متعددة الأغراض."],
  ["<code>--exit-code 1</code> في Trivy بتخلي:",["الـ Pipeline تفشل لو لقى ثغرات بالخطورة المحددة","التقرير يتمسح","الفحص يتوقف","الـ Image تتحذف"],0,"بتحوّل الفحص لبوابة (Gate)."],
  ["SonarQube نوعه:",["SAST","DAST","Firewall","Registry"],0,"بيحلل الكود الثابت."]
 ],
 big:[
  ["لقيت سر في Git history. أول تصرف:",["أغيّر/ألغي السر فورًا ثم أنظّف","أتجاهله","أمسح الـ Repo","أستنى"],0,"السر المكشوف يعتبر مخترق."],
  ["ظهرت 40 ثغرة في Trivy. أنسب تصرف:",["أرتبها بالخطورة، أحدّث الـ base image، وأوثق اللي أتجاهله بسبب","أوقف الفحص","أخفي التقرير","أعمل Image جديدة بنفس الاسم"],0,"تعامل منهجي مش إخفاء."],
  ["الفرق بين SAST و Trivy image scan:",["SAST بيفحص الكود، Trivy بيفحص مكونات الـ Image","نفس الشيء","SAST للشبكة","Trivy للكود فقط"],0,"أدوات مختلفة وتكمّل بعض."],
  ["ليه نخلي الـ Pipeline تفشل على ثغرات High/Critical؟",["عشان ما ننشرش Image فيها مشاكل خطيرة","عشان نبطّأ الشغل","مفيش سبب","عشان GitHub بيطلب"],0,"Quality/Security Gate."],
  ["أنسب ترتيب لمراحل Pipeline آمن:",["Secrets scan → Test → Build → Image scan → (Deploy)","Deploy → Test → Build","Scan فقط بعد النشر","Build فقط"],0,"افحص بدري وقبل النشر."],
  ["أنسب جملة صادقة في الـ CV:",["Built a CI pipeline with Gitleaks and Trivy for a Dockerized app","Expert in all DevSecOps tools","Managed 100 production clusters","Senior security engineer"],0,"اكتب اللي عملته بس وبدقة."],
  ["هل إنهاء الكورس ده يضمن وظيفة؟",["لأ، بيديك أساس ومشروع، والتوظيف بيعتمد على السوق والتقديم والمقابلات","أكيد","مضمون خلال شهر","آه لو خلصت الكويزات"],0,"الصراحة أهم."]
 ],
 lab:{title:"شغّل Trivy و Gitleaks على مشروعك + Juice Shop كهدف", url:"https://www.trivy.dev/docs/latest/getting-started/", cost:"مجاني. تحتاج Docker على جهازك أو Killercoda Ubuntu Playground",
  steps:["نفذ: <code>docker run --rm aquasec/trivy:latest image bkimminich/juice-shop</code> وشوف النتايج (متوقع تلاقي ثغرات كتير، لأن Juice Shop متعمدة الثغرات).","ابنِ Image مشروعك ثم افحصه: <code>docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy:latest image --severity HIGH,CRITICAL devsecops-app</code>.","شغل Gitleaks على الـ Repo: <code>docker run --rm -v \"$PWD:/repo\" zricethezav/gitleaks:latest detect --source /repo</code>.","ازرع سر وهمي (مثل <code>AWS_KEY=AKIAIOSFODNN7EXAMPLE</code>) في ملف تجريبي على Branch منفصل، وشوف Gitleaks بيلقطه، وبعدين امسحه ولا تدمجه.","قارن عدد ثغرات High/Critical قبل وبعد تحديث الـ base image."]},
 side:{title:"Side Quest 10 (النهائي): Pipeline أمني + README احترافي", why:"ده المشروع اللي بتحطه في الـ CV.", steps:[
  "ضيف في <code>ci.yml</code> Job للـ Gitleaks وJob لفحص الـ Image بـ Trivy (تحت).",
  "ضيف CodeQL (Settings → Code security → Code scanning → Set up) كـ SAST.",
  "اعمل Branch فيه سر وهمي، وشوف الـ Pipeline بتفشل، وخد Screenshot. بعدين صلّح.",
  "اكتب README احترافي بالإنجليزي: Overview, Architecture, Pipeline stages, How to run, Security controls, Screenshots, What I learned.",
  "ثبّت الـ Repo (Pin) على بروفايل GitHub، واكتب 3-4 Bullet points للـ CV بالإنجليزي عن اللي عملته فعلًا."
 ],
 code:[
  {file:".github/workflows/ci.yml (ضيف الـ Jobs دي تحت build-test)", text:"  secrets-scan:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n        with:\n          fetch-depth: 0\n      - name: Gitleaks\n        run: |\n          docker run --rm -v \"$PWD:/repo\" zricethezav/gitleaks:latest detect --source /repo --verbose\n\n  image-scan:\n    runs-on: ubuntu-latest\n    needs: build-test\n    steps:\n      - uses: actions/checkout@v4\n      - name: Build image\n        run: docker build -t devsecops-app:ci ./app\n      - name: Trivy scan\n        run: |\n          docker run --rm -v /var/run/docker.sock:/var/run/docker.sock \\\n            aquasec/trivy:latest image --exit-code 1 --severity HIGH,CRITICAL --ignore-unfixed devsecops-app:ci"}
 ],
 note:"استخدمنا Docker مباشرة لتشغيل Gitleaks وTrivy. لو Trivy فشل على ثغرات، ده الغرض: اقرا التقرير وحدّث الـ base image أو الـ dependencies. (لم نختبر الـ Pipeline دي على مشروعك بالذات: جرّبها وصلّح حسب اللوج.)",
 deliver:"Repo نهائي: تطبيق + Docker + CI + K8s + فحوصات أمنية + README."}
}
);
