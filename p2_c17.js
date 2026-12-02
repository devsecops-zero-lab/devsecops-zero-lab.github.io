addP2({
id:"c17",week:7,hours:"8-10",
video:{id:"l5k1ai_GBDE",title:"Terraform explained in 15 mins | Terraform Tutorial for Beginners",channel:"TechWorld with Nana"},
video2:{id:"iRaai1IBlB0",title:"Learn Terraform (and AWS) by Building a Dev Environment - Full Course for Beginners",channel:"freeCodeCamp.org"},
lab:{url:"https://developer.hashicorp.com/terraform/tutorials/docker-get-started"},
side:{code:[
{file:"infra/main.tf",text:"terraform {\n  required_providers {\n    docker = {\n      source  = \"kreuzwerker/docker\"\n      version = \"~> 3.0\"\n    }\n  }\n}\n\nprovider \"docker\" {}\n\nvariable \"external_port\" {\n  type        = number\n  description = \"Host port for the web container\"\n  default     = 8081\n}\n\nresource \"docker_image\" \"web\" {\n  name         = \"nginx:1.27-alpine\"\n  keep_locally = true\n}\n\nresource \"docker_container\" \"web\" {\n  name  = \"tf-web\"\n  image = docker_image.web.image_id\n\n  ports {\n    internal = 80\n    external = var.external_port\n  }\n}\n\noutput \"url\" {\n  value = \"http://localhost:${var.external_port}\"\n}\n"},
{file:".gitignore (add these lines)",text:"# Terraform\n.terraform/\n*.tfstate\n*.tfstate.*\ncrash.log\n*.tfvars\n"}
]},
en:{
title:"Terraform: Infrastructure as Code",
videoNote:"The first video (15 minutes) gives the big picture. The second is a long full course: watch the first hour for the core ideas, then use the lab.",
explain:[
"## Why Infrastructure as Code",
"Creating servers, networks and databases by clicking in a console is slow, hard to repeat and impossible to review. <b>Infrastructure as Code (IaC)</b> means you describe the infrastructure in text files, keep them in Git and let a tool create it. You get the same benefits as with application code: history, review, rollback, and the ability to rebuild an environment from scratch in minutes. <b>Terraform</b> is the most widely used IaC tool. (OpenTofu is an open-source fork with almost the same language; what you learn applies to both.)",
"## Declarative: you describe the end state",
"In Terraform you write <b>what you want</b> (a container, a bucket, a network), not the steps. Terraform compares it with what exists and works out the changes. The language is called <b>HCL</b>. The main blocks: <code>provider</code> (the platform to talk to: AWS, Docker, Kubernetes), <code>resource</code> (a thing to create), <code>variable</code> (an input), <code>output</code> (a result to print) and <code>data</code> (read something that already exists).",
"## The workflow",
"<code>terraform init</code> downloads the providers. <code>terraform fmt</code> formats the files. <code>terraform validate</code> checks the syntax. <code>terraform plan</code> shows exactly what <b>would</b> change, without changing anything. <code>terraform apply</code> makes the changes after you confirm. <code>terraform destroy</code> removes everything it created. <b>Always read the plan</b>: a line starting with <code>-/+</code> means the resource will be destroyed and recreated.",
"## State: Terraform's memory",
"Terraform remembers what it created in a <b>state file</b> (<code>terraform.tfstate</code>). It maps your code to the real resources. State can contain <b>secrets in plain text</b>, so never commit it to Git. In teams, store it in a <b>remote backend</b> (for example an S3 bucket with encryption and locking) so everyone shares one state and two people cannot apply at the same time. Never edit the state by hand. Add <code>.terraform/</code> and <code>*.tfstate</code> to <code>.gitignore</code>.",
"## Variables, outputs and modules",
"Use <b>variables</b> for anything that changes (names, ports, sizes) and pass values with <code>-var</code> or a <code>.tfvars</code> file. Mark secret variables <code>sensitive = true</code> so they are hidden in output, and never commit secret values. A <b>module</b> is a reusable folder of Terraform code, like a function. You will see modules from the Terraform Registry in real projects. Pin provider and module versions.",
"## Drift and team workflow",
"<b>Drift</b> means the real infrastructure differs from the code (someone changed it by hand in the console). <code>terraform plan</code> reveals it. The good team workflow: change the code in a pull request, the pipeline runs <code>fmt</code>, <code>validate</code>, <code>plan</code> and a security scan (chapter 22), a human reviews the plan, then <code>apply</code> runs from the pipeline, not from a laptop.",
"## Practising without a cloud bill",
"You do not need a cloud account to learn. The <b>Docker provider</b> lets Terraform create containers on your own machine, which teaches exactly the same workflow (init, plan, apply, destroy, state). That is what the lab and the side quest use. Cloud providers like AWS only change the resource types."
],
deep:{
goals:["Explain Infrastructure as Code and declarative configuration","Use init, fmt, validate, plan, apply and destroy","Explain what the state file is and why it must not be committed","Write variables, outputs and a resource in HCL","Describe a safe team workflow for Terraform"],
analogy:"Terraform is a <b>blueprint plus a builder</b>. You hand over the blueprint (code). The builder compares it with the building (state) and only changes what is different. The plan is the builder's list of changes that you approve before any work starts.",
walk:["Install Terraform in the playground and check <code>terraform version</code>.","Write <code>main.tf</code> with the Docker provider and an nginx container.","Run <code>terraform init</code> then <code>terraform plan</code> and read every line.","Run <code>terraform apply</code>, then open the URL with curl.","Change the port variable, run plan again and see a replace, then <code>terraform destroy</code>."],
why:"Modern DevOps and cloud jobs expect IaC. It also matters for security: scanners can check Terraform code before anything is created (chapter 22), which is far cheaper than finding an open database in production. Terraform appears in most DevSecOps job descriptions.",
mistakes:["Committing <code>terraform.tfstate</code> or secret values to Git.","Running <code>apply</code> without reading the plan.","Changing resources by hand in the console, which causes drift.","Not pinning provider versions.","Using one huge file and no variables, so nothing can be reused."],
real:"A team stored state in a public repository by mistake. The state file contained database passwords in plain text. The fix: rotate every secret, move state to an encrypted remote backend with locking, and add a pre-commit scanner that blocks <code>*.tfstate</code> files."
},
quick:[
["What does <code>terraform plan</code> do?",["Shows what would change without changing anything","Creates the resources","Deletes everything","Downloads providers"],0,"Always read the plan before apply."],
["What is the Terraform state file?",["Terraform's record of what it created","A log file","A backup of your laptop","A provider"],0,"It may contain secrets, so do not commit it."],
["Which command downloads the providers?",["terraform init","terraform plan","terraform fmt","terraform output"],0,"Run it first in every new folder."],
["What does 'declarative' mean?",["You describe the desired end state, not the steps","You write step-by-step scripts","You use a GUI","You click buttons"],0,"Terraform works out the steps."],
["Which command removes everything Terraform created?",["terraform destroy","terraform plan","terraform init","terraform validate"],0,"Use it carefully, and read what it will remove."]
],
big:[
["Why should <code>terraform.tfstate</code> not be committed to Git?",["It can contain secrets in plain text","It is too small","Git forbids it","It slows down Terraform"],0,"Use a remote encrypted backend and add it to .gitignore."],
["What is a remote backend with locking for?",["Teams share one state and avoid two simultaneous applies","Making plans faster","Encrypting variables only","Replacing providers"],0,"For example an S3 bucket with a lock table."],
["In a plan, a line marked <code>-/+</code> means:",["The resource will be destroyed and recreated","The resource is unchanged","The resource is read-only","A new variable"],0,"Check whether that is acceptable, for example for a database."],
["What is drift?",["The real infrastructure differs from the code","A slow plan","A version change","A syntax error"],0,"Detected by <code>terraform plan</code>."],
["What does <code>sensitive = true</code> on a variable do?",["Hides its value in Terraform output","Encrypts the state file","Deletes the value","Makes it a module"],0,"The value can still appear in state, so protect the state too."],
["Which block reads something that already exists?",["data","resource","provider","output"],0,"Use data sources to reference existing objects."],
["Why pin the provider version?",["So an update does not silently change behaviour","To make init faster","Providers cannot update","To hide the code"],0,"Reproducibility again."],
["What is the safest way to apply changes in a team?",["Pull request, pipeline plan, human review, then apply from the pipeline","Everyone runs apply from a laptop","Edit the console","Skip plan"],0,"It adds review and an audit trail."],
["What does <code>terraform fmt</code> do?",["Formats the code in the standard style","Validates credentials","Applies changes","Destroys state"],0,"Run it in CI to keep code consistent."],
["What is a module?",["A reusable folder of Terraform code","A provider","A state file","A variable type"],0,"Like a function for infrastructure."],
["You changed a resource by hand in the console. What will the next plan most likely show?",["A change to bring it back to match the code","Nothing","An error that deletes state","A new provider"],0,"Code is the source of truth."],
["Which tool category will check Terraform code for open security groups before apply?",["IaC security scanning (Checkov, tfsec, Trivy)","DAST","Load testing","A text editor"],0,"Covered in chapter 22."],
["Why practise with the Docker provider first?",["Same workflow, no cloud account or bill needed","Docker is required by Terraform","It is the only provider","It is faster than AWS in all cases"],0,"Only the resource types change with other providers."]
],
lab:{title:"HashiCorp tutorial: Terraform with Docker (in a free Linux playground)",cost:"Free. Follow the HashiCorp tutorial in the Killercoda Docker playground (free sign-in needed for the terminal). No cloud account.",steps:["Open the Docker playground at killercoda.com/peakscale/course/playgrounds/containers in a second tab and wait for the terminal.","Install Terraform: <code>apt-get update && apt-get install -y unzip curl && curl -fsSLo tf.zip https://releases.hashicorp.com/terraform/1.9.8/terraform_1.9.8_linux_amd64.zip && unzip tf.zip && mv terraform /usr/local/bin/ && terraform version</code> (a newer version is fine).","Open the HashiCorp tutorial from the lab link and follow it: init, plan, apply, then destroy.","Change a value (the external port), run plan and read what Terraform wants to replace.","Run <code>terraform destroy</code> and confirm the container is gone with <code>docker ps</code>."]},
side:{title:"Side Quest 17: your first Terraform project",why:"Infrastructure as Code is a strong CV line, and it is the input for the IaC security scanners in chapter 22.",steps:["Create the folder <code>infra/</code> and add <code>main.tf</code> (below).","Add the Terraform lines to <code>.gitignore</code> (below).","Run <code>terraform init</code>, <code>terraform fmt</code>, <code>terraform validate</code>, then <code>terraform plan</code>.","Run <code>terraform apply</code> and <code>curl localhost:8081</code>. Then <code>terraform destroy</code>.","Commit the code (not the state). In the README write 3 sentences about what state is and why it is not in Git."],note:"This needs Docker and Terraform on the same machine (the Killercoda playground has Docker). If you cannot run it, running <code>fmt</code> and <code>validate</code> is still a useful check.",deliver:"The infra folder committed, plus the plan output in your notes."}
},
ar:{
title:"Terraform: Infrastructure as Code",
videoNote:"الفيديو الأول (15 دقيقة) بيديك الصورة الكبيرة. والتاني كورس طويل: اتفرج على أول ساعة للأفكار الأساسية وبعدين اعمل الـ lab.",
explain:[
"## ليه Infrastructure as Code",
"إنشاء سيرفرات وشبكات وdatabases بالضغط في الـ console بطيء وصعب يتكرر ومستحيل يتراجع. الـ <b>Infrastructure as Code (IaC)</b> معناه إنك بتوصف البنية التحتية في ملفات نصية وبتحطها في Git وأداة بتنشئها. بتاخد نفس مميزات كود التطبيق: تاريخ ومراجعة ورجوع، وإمكانية إعادة بناء بيئة كاملة من الصفر في دقايق. و<b>Terraform</b> هي أكتر أداة IaC استخدامًا. (OpenTofu هو fork مفتوح المصدر بنفس اللغة تقريبًا، فاللي بتتعلمه بينطبق على الاتنين.)",
"## Declarative: بتوصف الحالة النهائية",
"في Terraform بتكتب <b>إيه اللي عايزه</b> (container أو bucket أو شبكة) مش الخطوات. Terraform بيقارنه بالموجود ويحسب التغييرات. اللغة اسمها <b>HCL</b>. الـ blocks الأساسية: <code>provider</code> (المنصة اللي هيكلمها: AWS أو Docker أو Kubernetes) و<code>resource</code> (حاجة هتتعمل) و<code>variable</code> (input) و<code>output</code> (نتيجة تتطبع) و<code>data</code> (قراءة حاجة موجودة).",
"## الـ Workflow",
"<code>terraform init</code> بينزّل الـ providers. <code>terraform fmt</code> بينسّق الملفات. <code>terraform validate</code> بيفحص الـ syntax. <code>terraform plan</code> بيوريك بالظبط إيه <b>هيتغير</b> من غير ما يغيّر حاجة. <code>terraform apply</code> بيطبّق التغييرات بعد ما تأكد. <code>terraform destroy</code> بيشيل كل اللي عمله. <b>اقرا الـ plan دايمًا</b>: سطر بيبدأ بـ <code>-/+</code> معناه إن الـ resource هيتمسح ويتعمل من جديد.",
"## الـ State: ذاكرة Terraform",
"Terraform بيفتكر اللي عمله في <b>state file</b> (<code>terraform.tfstate</code>). بيربط الكود بالـ resources الحقيقية. والـ state ممكن يحتوي <b>secrets كنص واضح</b>، فمتعملوش commit في Git أبدًا. في الفرق خزّنه في <b>remote backend</b> (مثلًا S3 bucket مشفّر وفيه locking) عشان الكل يشارك state واحد وماحدش اتنين يعملوا apply في نفس الوقت. وماتعدّلش الـ state بإيدك. وضيف <code>.terraform/</code> و<code>*.tfstate</code> في <code>.gitignore</code>.",
"## الـ Variables والـ outputs والـ modules",
"استخدم <b>variables</b> لأي حاجة بتتغير (أسماء وports وأحجام) ومرّر القيم بـ <code>-var</code> أو ملف <code>.tfvars</code>. علّم الـ variables السرية بـ <code>sensitive = true</code> عشان تتخفى في الـ output، وماتعملش commit لقيم سرية. والـ <b>module</b> فولدر كود Terraform قابل لإعادة الاستخدام، زي function. هتشوف modules من Terraform Registry في مشاريع حقيقية. وثبّت نسخ الـ providers والـ modules.",
"## الـ Drift وطريقة شغل الفريق",
"الـ <b>Drift</b> معناه إن البنية الحقيقية مختلفة عن الكود (حد غيّرها بإيده في الـ console). <code>terraform plan</code> بيكشفه. طريقة الفريق الكويسة: غيّر الكود في pull request والـ pipeline تشغّل <code>fmt</code> و<code>validate</code> و<code>plan</code> وفحص أمان (فصل 22)، وإنسان يراجع الـ plan، وبعدين <code>apply</code> بيشتغل من الـ pipeline مش من لابتوب.",
"## التمرّن من غير فاتورة cloud",
"مش محتاج حساب cloud عشان تتعلم. الـ <b>Docker provider</b> بيخلي Terraform ينشئ containers على جهازك، وده بيعلّمك نفس الـ workflow بالظبط (init و plan و apply و destroy و state). وده اللي الـ lab والـ side quest بيستخدموه. الـ cloud providers زي AWS بتغيّر أنواع الـ resources بس."
],
deep:{
goals:["تشرح Infrastructure as Code والـ declarative configuration","تستخدم init و fmt و validate و plan و apply و destroy","تشرح إيه هو الـ state file وليه ميتعملوش commit","تكتب variables و outputs و resource بـ HCL","توصف workflow آمن للفريق مع Terraform"],
analogy:"Terraform هو <b>مخطط + مقاول</b>. إنت بتسلّم المخطط (الكود). المقاول بيقارنه بالمبنى (الـ state) وبيغيّر الفرق بس. الـ plan هو قايمة التغييرات اللي المقاول بيعرضها وإنت بتوافق عليها قبل أي شغل.",
walk:["ثبّت Terraform في الـ playground واتأكد بـ <code>terraform version</code>.","اكتب <code>main.tf</code> بـ Docker provider وnginx container.","شغّل <code>terraform init</code> وبعدين <code>terraform plan</code> واقرا كل سطر.","شغّل <code>terraform apply</code> وبعدين افتح الـ URL بـ curl.","غيّر variable الـ port وشغّل plan تاني وشوف replace، وبعدين <code>terraform destroy</code>."],
why:"وظايف DevOps و cloud الحديثة بتتوقع IaC. وكمان مهم للأمان: الـ scanners بتفحص كود Terraform قبل ما أي حاجة تتعمل (فصل 22)، وده أرخص بكتير من إنك تلاقي database مفتوحة في production. و Terraform موجود في أغلب وصف وظايف DevSecOps.",
mistakes:["عمل commit لـ <code>terraform.tfstate</code> أو قيم سرية في Git.","تشغيل <code>apply</code> من غير قراءة الـ plan.","تغيير resources بإيدك في الـ console وده بيعمل drift.","عدم تثبيت نسخ الـ providers.","ملف واحد ضخم من غير variables فمفيش حاجة بتتعاد استخدامها."],
real:"فريق خزّن الـ state في repository عام بالغلط. ملف الـ state كان فيه passwords الـ database كنص واضح. الحل: تغيير كل الـ secrets ونقل الـ state لـ remote backend مشفّر فيه locking وإضافة pre-commit scanner بيمنع ملفات <code>*.tfstate</code>."
},
quick:[
["الـ <code>terraform plan</code> بيعمل إيه؟",["بيوري إيه هيتغير من غير ما يغيّر حاجة","بينشئ الـ resources","بيمسح كل حاجة","بينزّل providers"],0,"اقرا الـ plan دايمًا قبل apply."],
["إيه هو ملف الـ Terraform state؟",["سجل Terraform بالحاجات اللي عملها","ملف log","backup للابتوب","provider"],0,"ممكن يحتوي secrets فمتعملوش commit."],
["أنهي أمر بينزّل الـ providers؟",["terraform init","terraform plan","terraform fmt","terraform output"],0,"شغّله أول حاجة في كل فولدر جديد."],
["يعني إيه 'declarative'؟",["بتوصف الحالة النهائية المطلوبة مش الخطوات","بتكتب سكريبتات خطوة بخطوة","بتستخدم GUI","بتضغط أزرار"],0,"Terraform بيحسب الخطوات."],
["أنهي أمر بيشيل كل اللي Terraform عمله؟",["terraform destroy","terraform plan","terraform init","terraform validate"],0,"استخدمه بحذر واقرا إيه اللي هيشيله."]
],
big:[
["ليه <code>terraform.tfstate</code> ميتعملوش commit في Git؟",["ممكن يحتوي secrets كنص واضح","صغير قوي","Git بتمنعه","بيبطّأ Terraform"],0,"استخدم remote backend مشفّر وضيفه لـ .gitignore."],
["الـ remote backend مع locking بيستخدم في إيه؟",["الفريق يشارك state واحد ومحدش يعمل apply مرتين في نفس الوقت","تسريع الـ plans","تشفير الـ variables بس","استبدال الـ providers"],0,"مثلًا S3 bucket مع جدول lock."],
["في الـ plan، سطر عليه <code>-/+</code> معناه:",["الـ resource هيتمسح ويتعمل من جديد","الـ resource ثابت","الـ resource للقراءة بس","variable جديد"],0,"اتأكد إن ده مقبول، مثلًا في حالة database."],
["إيه هو الـ drift؟",["البنية الحقيقية مختلفة عن الكود","plan بطيء","تغيير نسخة","syntax error"],0,"بيتكشف بـ <code>terraform plan</code>."],
["الـ <code>sensitive = true</code> على variable بتعمل إيه؟",["بتخفي قيمتها في output بتاع Terraform","بتشفّر الـ state file","بتمسح القيمة","بتحولها لـ module"],0,"القيمة ممكن تفضل ظاهرة في الـ state فاحمي الـ state كمان."],
["أنهي block بيقرا حاجة موجودة بالفعل؟",["data","resource","provider","output"],0,"استخدم data sources للإشارة لحاجات موجودة."],
["ليه نثبّت نسخة الـ provider؟",["عشان التحديث ميغيّرش السلوك بصمت","عشان init أسرع","الـ providers مبتتحدثش","عشان نخبي الكود"],0,"قابلية التكرار تاني."],
["أأمن طريقة تطبّق تغييرات في فريق؟",["pull request وplan في الـ pipeline ومراجعة بشرية وبعدين apply من الـ pipeline","كل واحد يشغّل apply من لابتوبه","تعديل الـ console","تخطي plan"],0,"بتضيف مراجعة وسجل audit."],
["الـ <code>terraform fmt</code> بيعمل إيه؟",["بينسّق الكود بالأسلوب القياسي","بيتحقق من credentials","بيطبّق تغييرات","بيمسح state"],0,"شغّله في الـ CI عشان الكود يبقى متسق."],
["إيه هو الـ module؟",["فولدر كود Terraform قابل لإعادة الاستخدام","provider","state file","نوع variable"],0,"زي function للبنية التحتية."],
["غيّرت resource بإيدك في الـ console. الـ plan الجاي غالبًا هيوري إيه؟",["تغيير يرجّعه يطابق الكود","ولا حاجة","error بيمسح الـ state","provider جديد"],0,"الكود هو مصدر الحقيقة."],
["أنهي فئة أدوات هتفحص كود Terraform على security groups مفتوحة قبل apply؟",["IaC security scanning (Checkov و tfsec و Trivy)","DAST","Load testing","محرر نصوص"],0,"متغطي في فصل 22."],
["ليه نتمرّن بالـ Docker provider الأول؟",["نفس الـ workflow من غير حساب cloud أو فاتورة","Terraform بتطلب Docker","هو الـ provider الوحيد","أسرع من AWS دايمًا"],0,"أنواع الـ resources بس هي اللي بتتغير مع providers تانية."]
],
lab:{title:"تمرين HashiCorp: Terraform مع Docker (في playground Linux مجاني)",cost:"مجاني. اتبع تمرين HashiCorp في Killercoda Docker playground (محتاج تسجيل دخول مجاني للـ terminal). من غير حساب cloud.",steps:["افتح Docker playground على killercoda.com/peakscale/course/playgrounds/containers في تاب تاني واستنى الـ terminal.","ثبّت Terraform: <code>apt-get update && apt-get install -y unzip curl && curl -fsSLo tf.zip https://releases.hashicorp.com/terraform/1.9.8/terraform_1.9.8_linux_amd64.zip && unzip tf.zip && mv terraform /usr/local/bin/ && terraform version</code> (نسخة أحدث عادي).","افتح تمرين HashiCorp من لينك الـ lab واتبعه: init و plan و apply وبعدين destroy.","غيّر قيمة (الـ external port) وشغّل plan واقرا إيه اللي Terraform عايز يستبدله.","شغّل <code>terraform destroy</code> وتأكد إن الـ container اتشال بـ <code>docker ps</code>."]},
side:{title:"Side Quest 17: أول مشروع Terraform",why:"الـ Infrastructure as Code سطر قوي في الـ CV، وهو input لـ IaC security scanners في فصل 22.",steps:["اعمل فولدر <code>infra/</code> وضيف <code>main.tf</code> (تحت).","ضيف سطور Terraform لـ <code>.gitignore</code> (تحت).","شغّل <code>terraform init</code> و<code>terraform fmt</code> و<code>terraform validate</code> وبعدين <code>terraform plan</code>.","شغّل <code>terraform apply</code> و<code>curl localhost:8081</code>. وبعدين <code>terraform destroy</code>.","اعمل commit للكود (مش الـ state). في README اكتب 3 جمل عن إيه هو الـ state وليه مش في Git."],note:"ده محتاج Docker و Terraform على نفس الجهاز (Killercoda playground فيه Docker). لو مقدرتش تشغّله، تشغيل <code>fmt</code> و<code>validate</code> برضه فحص مفيد.",deliver:"فولدر infra في الـ repo، مع output الـ plan في ملاحظاتك."}
}
});
