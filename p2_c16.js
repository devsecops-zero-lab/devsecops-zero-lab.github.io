addP2({
id:"c16",week:6,hours:"5-7",
video:{id:"7KCS70sCoK0",title:"Complete Jenkins Pipeline Tutorial | Jenkinsfile explained",channel:"TechWorld with Nana"},
video2:{id:"pMO26j2OUME",title:"Run Jenkins in Docker Container - Jenkins Pipeline Tutorial for Beginners 1/4",channel:"TechWorld with Nana"},
lab:{url:"https://killercoda.com/peakscale/course/playgrounds/containers"},
side:{code:[
{file:"Jenkinsfile",text:"pipeline {\n  agent none\n  options { timestamps() }\n  stages {\n    stage('Test') {\n      agent { docker { image 'node:20-alpine' } }\n      steps {\n        dir('app') {\n          sh 'npm ci'\n          sh 'npm test'\n        }\n      }\n    }\n    stage('Build image') {\n      agent any\n      steps {\n        sh 'docker build -t devsecops-app:${BUILD_NUMBER} app'\n      }\n    }\n    stage('Scan image') {\n      agent any\n      steps {\n        sh 'docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy:latest image --exit-code 1 --severity HIGH,CRITICAL devsecops-app:${BUILD_NUMBER}'\n      }\n    }\n  }\n  post {\n    failure { echo 'Pipeline failed: read the stage log above.' }\n  }\n}\n"}
]},
en:{
title:"Jenkins: The Classic CI/CD Server",
videoNote:"The first video explains pipelines and the Jenkinsfile. The second shows how to run Jenkins itself in a Docker container, which is what you will do in the lab.",
explain:[
"## Why learn Jenkins when GitHub Actions exists",
"<b>Jenkins</b> is an open-source automation server that has run CI/CD pipelines for over a decade. Many companies still use it, especially older or larger ones, and job descriptions often list it. The ideas are exactly the ones you already know from GitHub Actions: a trigger starts a pipeline, which runs stages and steps on a machine and reports success or failure. Only the syntax and the way you operate it differ.",
"## The parts",
"The <b>controller</b> (the Jenkins server) holds the configuration and schedules work. <b>Agents</b> (also called nodes) are the machines that actually run the jobs. A <b>job</b> or <b>pipeline</b> describes what to run. The best practice is <b>Pipeline as Code</b>: a text file called <code>Jenkinsfile</code> stored in your repository, so the pipeline is versioned and reviewed like any other code. <b>Plugins</b> add features (Git, Docker, credentials, notifications).",
"## A declarative Jenkinsfile",
"<code>pipeline { agent any; stages { stage('Test') { steps { sh 'npm test' } } } }</code>. <code>agent</code> says where to run (a machine, or a Docker image). <code>stages</code> contain <code>stage</code> blocks and each has <code>steps</code>. <code>sh '...'</code> runs a shell command. A step that exits non-zero fails the stage and the build, exactly like in GitHub Actions. <code>post { failure { ... } }</code> runs after the pipeline depending on the result. <code>environment { }</code> sets variables and <code>when { branch 'main' }</code> runs a stage only for some branches.",
"## Credentials",
"Never write passwords or tokens in a Jenkinsfile. Store them in <b>Manage Jenkins &rarr; Credentials</b>, then use them with <code>withCredentials([string(credentialsId: 'my-token', variable: 'TOKEN')]) { sh '...' }</code>. Jenkins masks them in logs, but, as with any CI, do not print them.",
"## Running Jenkins in Docker",
"The quickest way to try it: <code>docker run -d --name jenkins -p 8080:8080 -p 50000:50000 -v jenkins_home:/var/jenkins_home jenkins/jenkins:lts</code>. Open port 8080, read the initial admin password with <code>docker logs jenkins</code> (or <code>docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword</code>), install the suggested plugins and create your first pipeline job pointing at a repository with a Jenkinsfile. The volume keeps your data when the container is replaced.",
"## Jenkins security basics",
"Jenkins is a powerful target because it holds credentials and can run commands on your servers. Keep it updated (security fixes are frequent), do not expose it to the internet without HTTPS and authentication, give users the minimum roles, install only plugins you need and keep them updated, and do not run builds on the controller itself (use agents). Never mount the Docker socket into untrusted builds: whoever can use it effectively has root on the host.",
"## GitHub Actions or Jenkins?",
"Actions is easier to start with and lives next to your code. Jenkins gives you full control, runs anywhere (including on-premises networks without internet) and is very customisable. A good junior can read both. If you understand one, learning the other takes days."
],
deep:{
goals:["Explain controller, agent, job and Jenkinsfile","Write a declarative Jenkinsfile with stages and steps","Run Jenkins in Docker and log in for the first time","Use credentials without writing secrets in the file","Name the main Jenkins security risks"],
analogy:"Jenkins is a <b>factory manager</b> (controller) who hands work orders (Jenkinsfile) to <b>workers</b> (agents). GitHub Actions is the same factory rented as a service, where the building and workers are provided for you.",
walk:["Start Jenkins with Docker in the playground.","Read the admin password from the container logs and finish the setup.","Create a Pipeline job that reads a Jenkinsfile from a repository.","Add a failing step on purpose and read the console output.","Fix it, run again, and see the stage view turn green."],
why:"You will meet Jenkins in many real companies. Even if you prefer GitHub Actions, being able to read a Jenkinsfile and fix a broken Jenkins job is a very practical skill, and Jenkins security is a frequent interview topic.",
mistakes:["Putting secrets directly in the Jenkinsfile.","Running every build on the controller instead of an agent.","Never updating Jenkins or its plugins.","Exposing Jenkins to the internet without protection.","Mounting the Docker socket into builds that run untrusted code."],
real:"A company had a Jenkins server with an old plugin and an admin password reused elsewhere. It was reachable from the internet. After a plugin vulnerability was published, attackers ran commands on it and stole stored cloud credentials. Updating, putting it behind a VPN and moving credentials to short-lived ones removed the risk."
},
quick:[
["What is a Jenkinsfile?",["A pipeline defined as code, stored in your repository","A Jenkins password","A plugin","A Docker image"],0,"Pipeline as Code."],
["What is a Jenkins agent?",["A machine that runs the build jobs","A user role","A Git branch","A plugin repository"],0,"The controller schedules, agents execute."],
["Where should Jenkins credentials be stored?",["In the Jenkins credentials store, not in the Jenkinsfile","In the Jenkinsfile","In the README","In the job name"],0,"Use <code>withCredentials</code>."],
["What does <code>sh 'npm test'</code> do in a Jenkinsfile?",["Runs a shell command that fails the stage if it exits non-zero","Installs Node","Deletes the job","Restarts Jenkins"],0,"Same exit-code rule as everywhere else."],
["What is the quickest way to try Jenkins?",["Run the official jenkins/jenkins:lts Docker image","Build it from scratch","Buy a license","Use Windows only"],0,"Use a volume so your data survives."]
],
big:[
["Why prefer a Jenkinsfile over configuring a job by clicking in the UI?",["It is versioned, reviewable and reproducible","It is faster to type","The UI is deprecated","Jenkins requires it"],0,"Pipeline as Code applies the same engineering practices as the app code."],
["What is the difference between the controller and an agent?",["The controller manages and schedules, agents run the work","They are identical","Agents store passwords","The controller only runs tests"],0,"Avoid running builds on the controller."],
["What is a stage?",["A named step group in a pipeline, such as Test or Build","A server","A credential","A branch"],0,"Stages make the pipeline readable and show progress."],
["Which keyword runs a block only if the build failed?",["post { failure { ... } }","when { branch 'main' }","agent any","environment { }"],0,"post runs after the stages based on the result."],
["Why is mounting <code>/var/run/docker.sock</code> into a build dangerous?",["Whoever controls the build can control Docker and effectively the host","It makes builds slower","The socket is deleted","It is only cosmetic"],0,"Only do it for trusted code and understand the risk."],
["How do you make a stage run only on the main branch?",["<code>when { branch 'main' }</code>","<code>agent main</code>","<code>stage('main')</code>","<code>post { main }</code>"],0,"Use conditions to avoid deploying from feature branches."],
["Jenkins shows a security advisory for an installed plugin. What should you do?",["Update or remove the plugin promptly","Ignore it","Disable the firewall","Reinstall Linux"],0,"Plugins are a common attack path."],
["Why is exposing Jenkins directly to the internet risky?",["It holds credentials and can run commands, so a flaw means a serious breach","It is slow","The internet blocks it","It uses too much RAM"],0,"Put it behind HTTPS, authentication and ideally a VPN."],
["What does <code>agent { docker { image 'node:20-alpine' } }</code> do?",["Runs that stage inside a clean container from that image","Installs Docker","Deletes the image","Starts a Kubernetes cluster"],0,"Clean, reproducible build environments."],
["Where can you find the first-time admin password in a Docker setup?",["In the container logs or in /var/jenkins_home/secrets/initialAdminPassword","In the README","On the Jenkins website","It is always admin"],0,"It is generated at first start."],
["Which is more suitable for a company with no internet access on its build network?",["Self-hosted Jenkins","A cloud-only service","Nothing works","Public GitHub runners"],0,"Jenkins can run fully on-premises."],
["How do you stop a leaked token printed in a build log from being used again?",["Revoke and replace the token","Delete the log only","Rename the job","Restart Jenkins"],0,"Anything that appeared in a log must be treated as exposed."],
["Which statement about Jenkins versus GitHub Actions is the most accurate?",["The concepts are the same, so knowing one makes the other easy to learn","They have nothing in common","Jenkins cannot run tests","Actions cannot use Docker"],0,"Both implement triggers, stages, steps and exit codes."]
],
lab:{title:"Run Jenkins in Docker in a free Killercoda playground",cost:"Free. A free Killercoda sign-in is needed for the terminal.",steps:["Open the Docker playground and wait for the terminal.","Start Jenkins: <code>docker run -d --name jenkins -p 8080:8080 -v jenkins_home:/var/jenkins_home jenkins/jenkins:lts</code>.","Get the admin password: <code>docker logs jenkins</code> (look for the long string), then open port 8080 from the Killercoda menu (Traffic / Ports) and log in.","Install suggested plugins, create a user and a new Pipeline job, and paste a simple pipeline script that runs <code>echo hello</code> in one stage.","Run it, then edit it to add <code>sh 'exit 1'</code>, run again, and read the console log of the failure."]},
side:{title:"Side Quest 16: the same pipeline as a Jenkinsfile",why:"Your project shows that you can express a pipeline in both GitHub Actions and Jenkins.",steps:["Add the <code>Jenkinsfile</code> (below) to the root of your repository.","Read it stage by stage and write one sentence for each stage in your notes (test, build, scan).","If you have the Killercoda Jenkins from the lab, create a Pipeline job from SCM that points at your repository and run it. If the Docker-in-Jenkins setup is too heavy, it is fine to only validate and explain the file.","Note the difference between the Trivy exit-code behaviour here and in your GitHub Actions workflow (they should be the same).","Commit the Jenkinsfile and add a short section to the README."],note:"The Trivy stage mounts the Docker socket for simplicity. Explain in your README why that is acceptable in a lab and what you would do instead in production (build and scan in a separate, locked-down agent).",deliver:"The Jenkinsfile committed, with a README note and, if you ran it, a screenshot of the stage view."}
},
ar:{
title:"Jenkins: سيرفر الـ CI/CD الكلاسيكي",
videoNote:"الفيديو الأول بيشرح الـ pipelines والـ Jenkinsfile. والتاني بيوريك إزاي تشغّل Jenkins نفسه في Docker container، وده اللي هتعمله في الـ lab.",
explain:[
"## ليه نتعلم Jenkins وفيه GitHub Actions",
"الـ <b>Jenkins</b> سيرفر أتمتة مفتوح المصدر بيشغّل CI/CD pipelines من أكتر من عشر سنين. شركات كتير لسه بتستخدمه خصوصًا القديمة أو الكبيرة، ووصف الوظايف غالبًا بيذكره. الأفكار هي نفسها اللي عرفتها من GitHub Actions: trigger بيبدأ pipeline بتشغّل stages وsteps على جهاز وبتقول نجاح أو فشل. بس الـ syntax وطريقة التشغيل مختلفين.",
"## الأجزاء",
"الـ <b>controller</b> (سيرفر Jenkins) فيه الإعدادات وبيجدول الشغل. والـ <b>agents</b> (أو nodes) هي الأجهزة اللي بتشغّل الـ jobs فعلًا. والـ <b>job</b> أو <b>pipeline</b> بيوصف إيه اللي هيتشغّل. أفضل ممارسة هي <b>Pipeline as Code</b>: ملف نصي اسمه <code>Jenkinsfile</code> متخزن في الـ repository بتاعك، فالـ pipeline بيتعمله versioning ومراجعة زي أي كود. والـ <b>plugins</b> بتضيف مميزات (Git و Docker و credentials وإشعارات).",
"## Jenkinsfile من نوع declarative",
"<code>pipeline { agent any; stages { stage('Test') { steps { sh 'npm test' } } } }</code>. الـ <code>agent</code> بيقول يشتغل فين (جهاز أو Docker image). والـ <code>stages</code> فيها <code>stage</code> blocks وكل واحد فيه <code>steps</code>. و<code>sh '...'</code> بتشغّل أمر shell. أي step بيخرج بـ code مش صفر بيفشّل الـ stage والـ build، زي GitHub Actions بالظبط. و<code>post { failure { ... } }</code> بتشتغل بعد الـ pipeline حسب النتيجة. و<code>environment { }</code> بتحط variables و<code>when { branch 'main' }</code> بتشغّل stage على branches معينة بس.",
"## الـ Credentials",
"متكتبش passwords أو tokens في الـ Jenkinsfile أبدًا. خزّنها في <b>Manage Jenkins &rarr; Credentials</b> وبعدين استخدمها بـ <code>withCredentials([string(credentialsId: 'my-token', variable: 'TOKEN')]) { sh '...' }</code>. Jenkins بيخفيها في اللوجات، بس زي أي CI متطبعهاش.",
"## تشغيل Jenkins في Docker",
"أسرع طريقة تجرّبه: <code>docker run -d --name jenkins -p 8080:8080 -p 50000:50000 -v jenkins_home:/var/jenkins_home jenkins/jenkins:lts</code>. افتح بورت 8080 واقرا الـ admin password الأولي بـ <code>docker logs jenkins</code> (أو <code>docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword</code>) وثبّت الـ plugins المقترحة واعمل أول pipeline job بيشاور على repository فيه Jenkinsfile. الـ volume بيحافظ على بياناتك لما الـ container يتبدّل.",
"## أساسيات أمان Jenkins",
"Jenkins هدف قوي لأنه فيه credentials وبيقدر يشغّل أوامر على سيرفراتك. خليه محدّث (الـ security fixes كتير)، وماتعرضوش على الإنترنت من غير HTTPS و authentication، وادّي المستخدمين أقل roles، وثبّت الـ plugins اللي محتاجها بس وحدّثها، ومتشغّلش builds على الـ controller نفسه (استخدم agents). ومتعملش mount لـ Docker socket في builds مش موثوقة: اللي يقدر يستخدمه عنده فعليًا root على الـ host.",
"## GitHub Actions ولا Jenkins؟",
"Actions أسهل في البداية وموجود جنب كودك. و Jenkins بيديك تحكم كامل وبيشتغل في أي مكان (حتى شبكات داخلية من غير إنترنت) وقابل للتخصيص جدًا. الـ junior الكويس يقرا الاتنين. لو فهمت واحد، التاني بياخد أيام."
],
deep:{
goals:["تشرح controller و agent و job و Jenkinsfile","تكتب Jenkinsfile من نوع declarative بـ stages و steps","تشغّل Jenkins في Docker وتسجّل دخول أول مرة","تستخدم credentials من غير ما تكتب secrets في الملف","تسمّي أهم مخاطر أمان Jenkins"],
analogy:"Jenkins هو <b>مدير مصنع</b> (controller) بيسلّم أوامر شغل (Jenkinsfile) لـ <b>عمال</b> (agents). و GitHub Actions هو نفس المصنع بس متأجّر كخدمة، المبنى والعمال متوفرين ليك.",
walk:["شغّل Jenkins بـ Docker في الـ playground.","اقرا الـ admin password من logs الـ container وخلّص الإعداد.","اعمل Pipeline job بيقرا Jenkinsfile من repository.","ضيف step بيفشل عن قصد واقرا الـ console output.","صلّحه وشغّل تاني وشوف الـ stage view بقى أخضر."],
why:"هتقابل Jenkins في شركات حقيقية كتير. حتى لو بتفضّل GitHub Actions، إنك تقرا Jenkinsfile وتصلّح Jenkins job بايظ مهارة عملية جدًا، وأمان Jenkins موضوع متكرر في المقابلات.",
mistakes:["كتابة secrets مباشرة في الـ Jenkinsfile.","تشغيل كل الـ builds على الـ controller بدل agent.","عدم تحديث Jenkins أو الـ plugins أبدًا.","عرض Jenkins على الإنترنت من غير حماية.","عمل mount لـ Docker socket في builds بتشغّل كود مش موثوق."],
real:"شركة كان عندها Jenkins server بـ plugin قديم و admin password متكرر في أماكن تانية، وكان متاح من الإنترنت. بعد ما اتنشرت ثغرة في plugin، المهاجمين شغّلوا أوامر عليه وسرقوا credentials للـ cloud كانت متخزنة. التحديث ووضعه ورا VPN ونقل الـ credentials لـ credentials قصيرة العمر شال الخطر."
},
quick:[
["إيه هو الـ Jenkinsfile؟",["pipeline معرّفة ككود ومتخزنة في الـ repository","password بتاع Jenkins","plugin","Docker image"],0,"Pipeline as Code."],
["إيه هو الـ Jenkins agent؟",["جهاز بيشغّل الـ build jobs","role لمستخدم","Git branch","repository للـ plugins"],0,"الـ controller بيجدول والـ agents بتنفّذ."],
["فين لازم تتخزن credentials بتاعة Jenkins؟",["في Jenkins credentials store، مش في الـ Jenkinsfile","في الـ Jenkinsfile","في README","في اسم الـ job"],0,"استخدم <code>withCredentials</code>."],
["الـ <code>sh 'npm test'</code> بتعمل إيه في Jenkinsfile؟",["بتشغّل أمر shell بيفشّل الـ stage لو خرج بـ code مش صفر","بتثبّت Node","بتمسح الـ job","بتعمل restart لـ Jenkins"],0,"نفس قاعدة الـ exit code في أي مكان."],
["أسرع طريقة تجرّب Jenkins؟",["تشغّل الـ Docker image الرسمية jenkins/jenkins:lts","تبنيه من الصفر","تشتري ترخيص","Windows بس"],0,"استخدم volume عشان بياناتك تفضل."]
],
big:[
["ليه نفضّل Jenkinsfile على إعداد job بالضغط في الـ UI؟",["بيتعمله versioning ومراجعة وقابل للتكرار","أسرع في الكتابة","الـ UI deprecated","Jenkins بيطلبه"],0,"Pipeline as Code بيطبّق نفس ممارسات هندسة الكود."],
["إيه الفرق بين الـ controller والـ agent؟",["الـ controller بيدير ويجدول والـ agents بتشغّل الشغل","متطابقين","الـ agents بتخزّن passwords","الـ controller بيشغّل الاختبارات بس"],0,"تجنّب تشغيل builds على الـ controller."],
["إيه هو الـ stage؟",["مجموعة خطوات ليها اسم في pipeline زي Test أو Build","سيرفر","credential","branch"],0,"الـ stages بتخلي الـ pipeline مقروءة وبتوري التقدم."],
["أنهي keyword بيشغّل block لو الـ build فشل بس؟",["post { failure { ... } }","when { branch 'main' }","agent any","environment { }"],0,"الـ post بتشتغل بعد الـ stages حسب النتيجة."],
["ليه عمل mount لـ <code>/var/run/docker.sock</code> جوه build خطر؟",["اللي بيتحكم في الـ build بيتحكم في Docker وفعليًا في الـ host","بيبطّأ الـ builds","الـ socket بيتمسح","شكلي بس"],0,"اعمله لكود موثوق بس وافهم الخطر."],
["إزاي تخلي stage تشتغل على main branch بس؟",["<code>when { branch 'main' }</code>","<code>agent main</code>","<code>stage('main')</code>","<code>post { main }</code>"],0,"استخدم شروط عشان متعملش deploy من feature branches."],
["Jenkins بيعرض security advisory لـ plugin مثبّت. تعمل إيه؟",["تحدّثه أو تشيله بسرعة","تتجاهله","تقفل الـ firewall","تعيد تثبيت Linux"],0,"الـ plugins مسار هجوم شائع."],
["ليه عرض Jenkins مباشرة على الإنترنت خطر؟",["فيه credentials وبيقدر يشغّل أوامر فأي ثغرة تبقى اختراق خطير","بطيء","الإنترنت بيمنعه","بياخد RAM كتير"],0,"حطه ورا HTTPS و authentication والأفضل VPN."],
["الـ <code>agent { docker { image 'node:20-alpine' } }</code> بتعمل إيه؟",["بتشغّل الـ stage جوه container نضيف من الـ image دي","بتثبّت Docker","بتمسح الـ image","بتشغّل Kubernetes cluster"],0,"بيئات build نضيفة وقابلة للتكرار."],
["فين تلاقي أول admin password في setup بـ Docker؟",["في logs الـ container أو في /var/jenkins_home/secrets/initialAdminPassword","في README","على موقع Jenkins","دايمًا admin"],0,"بتتولّد عند أول تشغيل."],
["أنهي أنسب لشركة شبكة الـ build فيها من غير إنترنت؟",["Jenkins على سيرفراتها","خدمة cloud بس","مفيش حاجة تشتغل","public GitHub runners"],0,"Jenkins ممكن يشتغل كله on-premises."],
["إزاي تمنع token اتطبع في build log من إنه يتستخدم تاني؟",["تلغيه وتبدّله","تمسح اللوج بس","تغيّر اسم الـ job","تعمل restart لـ Jenkins"],0,"أي حاجة ظهرت في لوج لازم تتعامل معاها إنها اتكشفت."],
["أنهي جملة عن Jenkins مقابل GitHub Actions هي الأدق؟",["المفاهيم واحدة فمعرفة واحد بتسهّل تعلّم التاني","مفيش بينهم حاجة مشتركة","Jenkins مبيشغّلش اختبارات","Actions مبتستخدمش Docker"],0,"الاتنين بيطبّقوا triggers و stages و steps و exit codes."]
],
lab:{title:"شغّل Jenkins في Docker في Killercoda playground مجاني",cost:"مجاني. محتاج تسجيل دخول Killercoda مجاني للـ terminal.",steps:["افتح Docker playground واستنى الـ terminal.","شغّل Jenkins: <code>docker run -d --name jenkins -p 8080:8080 -v jenkins_home:/var/jenkins_home jenkins/jenkins:lts</code>.","هات الـ admin password: <code>docker logs jenkins</code> (دوّر على السلسلة الطويلة) وبعدين افتح بورت 8080 من قايمة Killercoda (Traffic / Ports) وسجّل دخول.","ثبّت الـ plugins المقترحة واعمل user وPipeline job جديد والصق pipeline script بسيط بيشغّل <code>echo hello</code> في stage واحد.","شغّله وبعدين عدّله وضيف <code>sh 'exit 1'</code> وشغّله تاني واقرا الـ console log للفشل."]},
side:{title:"Side Quest 16: نفس الـ pipeline كـ Jenkinsfile",why:"مشروعك بيثبت إنك تقدر تعبّر عن pipeline في GitHub Actions وJenkins الاتنين.",steps:["ضيف <code>Jenkinsfile</code> (تحت) في جذر الـ repository.","اقراه stage بـ stage واكتب جملة لكل stage في ملاحظاتك (test و build و scan).","لو عندك Jenkins من الـ lab في Killercoda، اعمل Pipeline job من SCM بيشاور على الـ repository وشغّله. ولو setup الـ Docker جوه Jenkins تقيل، عادي تتأكد من الملف وتشرحه بس.","لاحظ إن سلوك الـ exit-code بتاع Trivy هنا ونفسه في GitHub Actions workflow بتاعك (لازم يبقوا نفس الشيء).","اعمل commit للـ Jenkinsfile وضيف قسم قصير في README."],note:"مرحلة Trivy بتعمل mount لـ Docker socket للتبسيط. اشرح في README ليه ده مقبول في lab وإيه اللي كنت هتعمله في production (build وscan على agent منفصل ومقفول).",deliver:"الـ Jenkinsfile في الـ repo، مع ملاحظة في README، ولو شغّلته سكرين شوت لـ stage view."}
}
});
