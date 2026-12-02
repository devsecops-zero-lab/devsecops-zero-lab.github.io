addP2({
id:"c14",week:6,hours:"8-10",
video:{id:"7HKot-brXFE",title:"AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02) - Pass the Exam!",channel:"freeCodeCamp.org"},
video2:{id:"9Pk2J_5qnlk",title:"Learn AWS IAM in less than 10 minutes",channel:"AWS Developers"},
lab:{url:"https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials"},
side:{code:[
{file:"cloud/s3-read-only-policy.json",text:"{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Sid\": \"ReadOnlyOneBucket\",\n      \"Effect\": \"Allow\",\n      \"Action\": [\"s3:ListBucket\", \"s3:GetObject\"],\n      \"Resource\": [\n        \"arn:aws:s3:::my-course-bucket\",\n        \"arn:aws:s3:::my-course-bucket/*\"\n      ]\n    }\n  ]\n}\n"},
{file:"cloud/check_policy.py",text:"#!/usr/bin/env python3\n\"\"\"Tiny policy linter: fail if an Allow statement uses a wildcard action or resource.\"\"\"\nimport json\nimport sys\n\n\ndef as_list(value):\n    return value if isinstance(value, list) else [value]\n\n\ndef problems(policy):\n    found = []\n    for st in as_list(policy.get(\"Statement\", [])):\n        if st.get(\"Effect\") != \"Allow\":\n            continue\n        for action in as_list(st.get(\"Action\", [])):\n            if action == \"*\" or action.endswith(\":*\"):\n                found.append(f\"wildcard action: {action}\")\n        for res in as_list(st.get(\"Resource\", [])):\n            if res == \"*\":\n                found.append(\"wildcard resource: *\")\n    return found\n\n\nif __name__ == \"__main__\":\n    bad = 0\n    for path in sys.argv[1:]:\n        with open(path) as f:\n            issues = problems(json.load(f))\n        for issue in issues:\n            print(f\"{path}: {issue}\")\n        bad += len(issues)\n    print(\"OK\" if bad == 0 else f\"{bad} problem(s)\")\n    sys.exit(1 if bad else 0)\n"}
]},
en:{
title:"Cloud Basics with AWS",
videoNote:"The first video is a long full course: watch the first 2 to 3 hours (cloud concepts, IAM, EC2, S3, VPC). The second is a quick IAM overview from AWS.",
explain:[
"## What the cloud is",
"The <b>cloud</b> means renting computing resources (servers, storage, databases, networks) from a provider over the internet, and paying only for what you use. You create a server in minutes instead of buying hardware. <b>AWS</b> (Amazon Web Services) is the biggest provider. Azure and Google Cloud work on the same ideas, so what you learn transfers.",
"## Regions, Availability Zones and the shared responsibility model",
"A <b>Region</b> is a geographic area (for example <code>eu-central-1</code>). Each Region has several <b>Availability Zones (AZ)</b>, which are separate data centres. Spreading your app over two AZs keeps it alive if one fails. <b>Shared responsibility</b>: AWS secures the cloud itself (buildings, hardware, hypervisor). <b>You</b> secure what you put in it: your configuration, your data, your identities and your code. Most cloud breaches are customer misconfigurations, not AWS being hacked.",
"## IAM: who may do what",
"<b>IAM</b> (Identity and Access Management) controls access. A <b>user</b> is a person or program, a <b>group</b> is a set of users, a <b>role</b> is a set of permissions that something can temporarily assume (an EC2 server, a pipeline), and a <b>policy</b> is a JSON document that lists allowed or denied actions on resources. Rules to remember: never use the <b>root account</b> for daily work, turn on <b>MFA</b>, give <b>least privilege</b>, and prefer <b>roles with temporary credentials</b> over long-lived access keys. An access key leaked on GitHub is one of the most common causes of cloud incidents.",
"## The core services",
"<b>EC2</b> is a virtual server. <b>S3</b> is object storage (files in buckets) and is famous for leaks when a bucket is made public by mistake. <b>VPC</b> is your private network, divided into <b>subnets</b> (public ones reach the internet, private ones do not). A <b>security group</b> is a firewall attached to a resource: it allows specific ports from specific sources. <b>RDS</b> is a managed database. <b>Lambda</b> runs code without managing servers. <b>CloudWatch</b> collects logs and metrics and <b>CloudTrail</b> records who did what in your account.",
"## Cost control",
"The cloud bills by usage, so forgotten resources cost money. Set a <b>budget alert</b> first, tag your resources, and delete what you do not need. AWS currently describes a free plan for new accounts with a limited time and credits, but terms change and sign-up may ask for payment verification in some countries. Read the current rules on the AWS Free Tier page before creating anything. If sign-up needs a card you do not have, you can still learn everything in this chapter from the free Skill Builder course and the side quest.",
"## The command line and the SDK",
"The <b>AWS CLI</b> (<code>aws s3 ls</code>) and SDKs such as Python's <code>boto3</code> let you automate everything you can click. Credentials come from a profile or, better, from a role. In pipelines, use <b>OIDC federation</b> so GitHub Actions gets short-lived credentials without a stored key.",
"## How this connects to DevSecOps",
"Misconfigured IAM, open security groups and public buckets are the typical findings of cloud security scanners. Understanding them now makes chapters 22 and 23 (IaC and cloud security) much easier."
],
deep:{
goals:["Explain cloud, regions, availability zones and shared responsibility","Describe IAM users, groups, roles and policies and why least privilege matters","Name the core AWS services and what each is for","Explain why a public S3 bucket or an open security group is dangerous","Read and write a small IAM policy"],
analogy:"AWS is like <b>renting an apartment building</b>. The owner maintains the building, electricity and the main door (AWS secures the cloud). You decide who gets a key to which room (IAM), whether your windows are locked (security groups) and what you leave on the table (your data).",
walk:["Read about regions and availability zones, and draw a small diagram of two AZs.","Learn the root account rules: create no access keys for it, turn on MFA.","Write an IAM policy that allows read-only access to a single bucket.","Run a tiny linter on that policy to confirm it has no wildcards.","Write down how you would fix a public S3 bucket and an open SSH security group."],
why:"Most companies run on a cloud, and most DevSecOps job descriptions list AWS, Azure or GCP. You do not need to be an AWS architect for a junior role, but you must understand identity, network boundaries and storage permissions, because that is where most real incidents come from.",
mistakes:["Using the root account for normal work.","Attaching <code>AdministratorAccess</code> to everything because it is easy.","Leaving an S3 bucket public or opening SSH (port 22) to <code>0.0.0.0/0</code>.","Committing access keys to GitHub.","Forgetting to set a budget alert and leaving resources running."],
real:"A startup stored customer files in an S3 bucket and changed it to public for a quick demo, then forgot. A researcher found the bucket by guessing its name and the files were exposed for months. The fix was one setting (Block Public Access) plus an alert that now fires when any bucket becomes public."
},
quick:[
["What does the shared responsibility model mean?",["AWS secures the cloud itself, you secure what you put in it","AWS secures everything","You secure everything including the data centre","Nobody is responsible"],0,"Customer misconfiguration is the usual cause of cloud breaches."],
["What is an IAM role?",["A set of permissions that a user, server or pipeline can temporarily assume","A type of server","A billing report","A storage bucket"],0,"Roles give temporary credentials, which is safer than long-lived keys."],
["Which service stores files as objects in buckets?",["S3","EC2","VPC","CloudWatch"],0,"S3 is object storage."],
["What should you enable on the root account?",["MFA, and do not create access keys for it","Nothing","Public access","Daily use"],0,"Use the root account only for the few tasks that require it."],
["What is a security group?",["A virtual firewall for a resource","A team of engineers","A type of database","A billing plan"],0,"It allows specific ports from specific sources."]
],
big:[
["What does least privilege mean in IAM?",["Give only the permissions needed for the task","Give admin to everyone","Remove all permissions","Use one shared account"],0,"A smaller permission set limits the damage of a leaked credential."],
["Why is an access key committed to a public GitHub repository dangerous?",["Bots scan GitHub and can use it within minutes","GitHub deletes it","It makes the repo slow","It is encrypted automatically"],0,"Revoke the key immediately and rotate it. Deleting the commit is not enough."],
["Which is the safest way for a GitHub Actions workflow to deploy to AWS?",["OIDC federation with a role and short-lived credentials","A root access key in the YAML","The admin password in the README","A shared key in an issue"],0,"No long-lived secret needs to be stored."],
["A security group allows SSH (22) from <code>0.0.0.0/0</code>. What is the problem?",["Anyone on the internet can try to log in","Nothing","SSH becomes slower","The server turns off"],0,"Restrict SSH to your own IP or use a managed access method."],
["What is the difference between a public and a private subnet?",["A public subnet has a route to the internet, a private one does not","Public subnets are cheaper","Private subnets have no IPs","There is no difference"],0,"Put databases in private subnets."],
["What does CloudTrail record?",["API calls: who did what, when and from where","CPU usage","Billing totals","Application logs only"],0,"It is essential for auditing and incident response."],
["What is an Availability Zone?",["A separate data centre inside a Region","A user group","A billing region","A type of VM"],0,"Use two or more AZs for high availability."],
["Why set a budget alert before experimenting?",["Forgotten resources can create unexpected bills","It speeds up servers","It is required to log in","It encrypts data"],0,"Cost surprises are the most common beginner problem."],
["In the policy below, what is wrong? <code>\"Action\": \"s3:*\", \"Resource\": \"*\"</code>",["It allows every S3 action on every bucket, so it is far too broad","Nothing","It blocks everything","It only allows read"],0,"Name the exact actions and resources."],
["Which service would you use to run a small function without managing servers?",["Lambda","S3","VPC","IAM"],0,"Lambda runs code on events."],
["Which statement about AWS Free Tier is the most careful?",["Terms change, so read the current rules and set a budget alert before creating resources","It is always free forever with no limits","It never needs any verification","It covers every service"],0,"Check the current official page."],
["Which finding would a cloud security scanner flag as HIGH risk?",["A public S3 bucket containing sensitive data","A tagged EC2 instance","A budget alert","A role with MFA"],0,"Public storage and open admin ports are the classic findings."],
["What is the best response to a leaked access key?",["Deactivate and rotate it, check CloudTrail for misuse, then fix how it leaked","Hope nobody found it","Delete the repository only","Change the account name"],0,"Contain, investigate, fix, prevent."]
],
lab:{title:"AWS Skill Builder: Cloud Practitioner Essentials (free digital course)",cost:"Free with a free AWS Skill Builder account. No AWS cloud account or card is needed for the course itself.",steps:["Open the link and create a free Skill Builder account.","Do the modules on cloud concepts, core services, security and billing.","Take the knowledge checks and note the questions you missed.","Optional: read the AWS Free Tier page. Only create a real AWS account if it does not demand a payment method you cannot use, and set a budget alert first."]},
side:{title:"Side Quest 14: a least-privilege IAM policy and a policy linter",why:"You show that you understand IAM and can automate a security check, without needing a cloud account.",steps:["Create the folder <code>cloud/</code> and add <code>s3-read-only-policy.json</code> (below).","Add <code>cloud/check_policy.py</code> (below).","Run <code>python3 cloud/check_policy.py cloud/s3-read-only-policy.json</code>. It must print OK.","Make a copy with <code>\"Action\": \"s3:*\"</code> and <code>\"Resource\": \"*\"</code>, run the linter again and see it fail with exit code 1.","Add a short section to <code>docs/security-notes.md</code>: what the policy allows and why it is least privilege."],note:"The bucket name is an example. Nothing here touches a real AWS account. Later you can run the linter in CI.",deliver:"The policy, the linter and the notes committed, with the OK and failing outputs."}
},
ar:{
title:"أساسيات الـ Cloud مع AWS",
videoNote:"الفيديو الأول كورس طويل: اتفرج على أول 2 لـ 3 ساعات (مفاهيم الـ cloud و IAM و EC2 و S3 و VPC). والتاني نظرة سريعة على IAM من AWS.",
explain:[
"## إيه هو الـ Cloud",
"الـ <b>cloud</b> معناه إنك بتأجّر موارد حوسبة (سيرفرات وتخزين وdatabases وشبكات) من مزوّد عبر الإنترنت، وبتدفع على اللي استخدمته بس. بتعمل سيرفر في دقايق بدل ما تشتري hardware. و<b>AWS</b> (Amazon Web Services) أكبر مزوّد. و Azure و Google Cloud بيشتغلوا بنفس الأفكار، فاللي هتتعلمه بينتقل.",
"## الـ Regions والـ Availability Zones ونموذج المسؤولية المشتركة",
"الـ <b>Region</b> منطقة جغرافية (مثلًا <code>eu-central-1</code>). وكل Region فيها كذا <b>Availability Zone (AZ)</b> وهي data centers منفصلة. توزيع تطبيقك على AZ-ين بيخليه شغال لو واحدة وقعت. و<b>المسؤولية المشتركة</b>: AWS بتأمّن الـ cloud نفسها (المباني والـ hardware والـ hypervisor). و<b>إنت</b> بتأمّن اللي بتحطه فيها: إعداداتك وبياناتك وهوياتك وكودك. أغلب اختراقات الـ cloud سببها إعدادات غلط من العميل، مش إن AWS اتخترقت.",
"## الـ IAM: مين يعمل إيه",
"الـ <b>IAM</b> (Identity and Access Management) بيتحكم في الوصول. الـ <b>user</b> شخص أو برنامج، والـ <b>group</b> مجموعة users، والـ <b>role</b> مجموعة صلاحيات حاجة ممكن تاخدها مؤقتًا (سيرفر EC2 أو pipeline)، والـ <b>policy</b> مستند JSON بيحدد الأفعال المسموحة أو الممنوعة على الـ resources. قواعد لازم تفتكرها: متستخدمش الـ <b>root account</b> في الشغل اليومي، وفعّل <b>MFA</b>، وادّي <b>أقل صلاحيات</b>، وفضّل <b>roles بـ credentials مؤقتة</b> على access keys طويلة العمر. الـ access key المتسرّب على GitHub من أكتر أسباب حوادث الـ cloud.",
"## الخدمات الأساسية",
"<b>EC2</b> سيرفر افتراضي. <b>S3</b> تخزين objects (ملفات في buckets) ومشهور بالتسريبات لما bucket يتعمل public بالغلط. <b>VPC</b> شبكتك الخاصة مقسومة لـ <b>subnets</b> (الـ public توصل للإنترنت والـ private لأ). الـ <b>security group</b> firewall ملصوق على resource: بيسمح بـ ports معينة من مصادر معينة. <b>RDS</b> database مُدارة. <b>Lambda</b> بتشغّل كود من غير ما تدير سيرفرات. <b>CloudWatch</b> بيجمع logs وmetrics و<b>CloudTrail</b> بيسجّل مين عمل إيه في حسابك.",
"## التحكم في التكلفة",
"الـ cloud بتحاسب على الاستخدام، فالـ resources المنسية بتكلّف فلوس. ظبّط <b>budget alert</b> الأول وحط tags على الـ resources وامسح اللي مش محتاجه. AWS بتوصف حاليًا خطة مجانية للحسابات الجديدة بمدة ورصيد محدود، بس الشروط بتتغير وممكن التسجيل يطلب تحقق دفع في بعض البلاد. اقرا القواعد الحالية في صفحة AWS Free Tier قبل ما تعمل أي حاجة. ولو التسجيل محتاج كارت معندكش، لسه تقدر تتعلم كل الفصل ده من كورس Skill Builder المجاني والـ side quest.",
"## الـ Command line والـ SDK",
"الـ <b>AWS CLI</b> (<code>aws s3 ls</code>) والـ SDKs زي <code>boto3</code> بتاعة Python بتخليك تؤتمت أي حاجة بتعملها بالضغط. الـ credentials بتيجي من profile أو الأحسن من role. وفي الـ pipelines استخدم <b>OIDC federation</b> عشان GitHub Actions ياخد credentials قصيرة العمر من غير key متخزّن.",
"## إزاي ده بيرتبط بالـ DevSecOps",
"الـ IAM الغلط والـ security groups المفتوحة والـ buckets الـ public هي النتايج المعتادة لـ scanners أمان الـ cloud. فهمهم دلوقتي هيسهّل فصول 22 و23 (IaC وأمان الـ cloud) جدًا."
],
deep:{
goals:["تشرح الـ cloud والـ regions والـ availability zones والمسؤولية المشتركة","توصف IAM users و groups و roles و policies وليه least privilege مهم","تسمّي الخدمات الأساسية في AWS وكل واحدة بتعمل إيه","تشرح ليه الـ S3 bucket الـ public أو الـ security group المفتوح خطر","تقرا وتكتب IAM policy صغيرة"],
analogy:"AWS زي <b>استئجار عمارة</b>. المالك بيصيّن المبنى والكهربا والباب الرئيسي (AWS بتأمّن الـ cloud). وإنت بتقرر مين ياخد مفتاح أنهي أوضة (IAM) وهل شبابيكك مقفولة (security groups) وإيه اللي بتسيبه على الترابيزة (بياناتك).",
walk:["اقرا عن الـ regions والـ availability zones وارسم diagram صغير لـ AZ-ين.","اتعلم قواعد الـ root account: متعملش access keys له وفعّل MFA.","اكتب IAM policy بتسمح بقراءة فقط من bucket واحد.","شغّل linter صغير على الـ policy دي عشان تتأكد إن مفيهاش wildcards.","اكتب إزاي هتصلّح S3 bucket عام وsecurity group SSH مفتوح."],
why:"أغلب الشركات شغالة على cloud وأغلب وصف وظايف DevSecOps فيه AWS أو Azure أو GCP. مش لازم تبقى AWS architect لوظيفة junior، بس لازم تفهم الهوية وحدود الشبكة وصلاحيات التخزين لأن منها بتيجي أغلب الحوادث الحقيقية.",
mistakes:["استخدام الـ root account في الشغل العادي.","إدّاء <code>AdministratorAccess</code> لكل حاجة لأنه أسهل.","ترك S3 bucket عام أو فتح SSH (port 22) لـ <code>0.0.0.0/0</code>.","عمل commit لـ access keys على GitHub.","نسيان budget alert وترك الـ resources شغالة."],
real:"شركة ناشئة خزّنت ملفات عملاء في S3 bucket وخلّته public لعرض سريع ونسيت. باحث لقى الـ bucket بتخمين اسمه والملفات فضلت مكشوفة شهور. الحل كان إعداد واحد (Block Public Access) + تنبيه بيشتغل دلوقتي لو أي bucket بقى public."
},
quick:[
["نموذج المسؤولية المشتركة معناه إيه؟",["AWS بتأمّن الـ cloud نفسها وإنت بتأمّن اللي بتحطه فيها","AWS بتأمّن كل حاجة","إنت بتأمّن كل حاجة حتى الـ data center","محدش مسؤول"],0,"الإعدادات الغلط من العميل هي السبب المعتاد لاختراقات الـ cloud."],
["إيه هو الـ IAM role؟",["مجموعة صلاحيات user أو سيرفر أو pipeline ممكن ياخدها مؤقتًا","نوع سيرفر","تقرير فواتير","bucket تخزين"],0,"الـ roles بتدّي credentials مؤقتة وده أأمن من المفاتيح طويلة العمر."],
["أنهي خدمة بتخزّن ملفات كـ objects في buckets؟",["S3","EC2","VPC","CloudWatch"],0,"الـ S3 تخزين objects."],
["إيه اللي لازم تفعّله على الـ root account؟",["MFA، ومتعملش له access keys","ولا حاجة","وصول عام","استخدام يومي"],0,"استخدم الـ root account للمهام القليلة اللي بتحتاجه بس."],
["إيه هو الـ security group؟",["firewall افتراضي لـ resource","فريق مهندسين","نوع database","خطة فواتير"],0,"بيسمح بـ ports معينة من مصادر معينة."]
],
big:[
["يعني إيه least privilege في IAM؟",["ادّي الصلاحيات المطلوبة للمهمة بس","ادّي admin للكل","شيل كل الصلاحيات","استخدم حساب واحد مشترك"],0,"مجموعة صلاحيات أصغر بتحدّ ضرر أي credential متسرّب."],
["ليه access key معمول له commit في GitHub repository عام خطر؟",["البوتات بتفحص GitHub وممكن تستخدمه في دقايق","GitHub بتمسحه","بيبطّأ الـ repo","بيتشفّر أوتوماتيك"],0,"ألغِ الـ key فورًا وغيّره. مسح الـ commit مش كفاية."],
["أأمن طريقة لـ workflow في GitHub Actions يعمل deploy على AWS؟",["OIDC federation مع role وcredentials قصيرة العمر","root access key في الـ YAML","password الـ admin في README","key مشترك في issue"],0,"مفيش secret طويل العمر محتاج يتخزّن."],
["security group بيسمح بـ SSH (22) من <code>0.0.0.0/0</code>. المشكلة إيه؟",["أي حد على الإنترنت يقدر يحاول يسجّل دخول","ولا حاجة","SSH بيبقى أبطأ","السيرفر بيقفل"],0,"قيّد SSH على IP بتاعك أو استخدم طريقة وصول مُدارة."],
["إيه الفرق بين public و private subnet؟",["الـ public ليها route للإنترنت والـ private لأ","الـ public أرخص","الـ private من غير IPs","مفيش فرق"],0,"حط الـ databases في private subnets."],
["الـ CloudTrail بيسجّل إيه؟",["الـ API calls: مين عمل إيه وإمتى ومن فين","استخدام الـ CPU","إجمالي الفواتير","لوجات التطبيق بس"],0,"أساسي للـ auditing والـ incident response."],
["إيه هي الـ Availability Zone؟",["data center منفصل جوه الـ Region","مجموعة users","منطقة فواتير","نوع VM"],0,"استخدم AZ-ين أو أكتر للـ high availability."],
["ليه نظبّط budget alert قبل التجارب؟",["الـ resources المنسية ممكن تعمل فواتير مفاجئة","بيسرّع السيرفرات","مطلوب للـ login","بيشفّر البيانات"],0,"مفاجآت التكلفة أكتر مشكلة بتقابل المبتدئين."],
["في الـ policy دي إيه الغلط؟ <code>\"Action\": \"s3:*\", \"Resource\": \"*\"</code>",["بتسمح بكل أفعال S3 على كل الـ buckets فهي واسعة قوي","ولا حاجة","بتمنع كل حاجة","بتسمح بالقراءة بس"],0,"سمّي الأفعال والـ resources بالظبط."],
["أنهي خدمة تستخدمها لتشغيل function صغيرة من غير ما تدير سيرفرات؟",["Lambda","S3","VPC","IAM"],0,"الـ Lambda بتشغّل كود عند events."],
["أنهي جملة عن AWS Free Tier هي الأكتر حذرًا؟",["الشروط بتتغير فاقرا القواعد الحالية وظبّط budget alert قبل ما تعمل أي resources","مجاني للأبد من غير حدود","مبيحتاجش أي تحقق أبدًا","بيغطي كل الخدمات"],0,"راجع الصفحة الرسمية الحالية."],
["أنهي نتيجة scanner أمان الـ cloud هيصنّفها HIGH؟",["S3 bucket عام فيه بيانات حساسة","EC2 instance عليه tags","budget alert","role عليه MFA"],0,"التخزين العام وـ ports الإدارة المفتوحة هي النتايج الكلاسيكية."],
["أحسن رد على access key متسرّب؟",["تعطّله وتغيّره، وتراجع CloudTrail لأي استخدام غلط، وبعدين تصلّح إزاي اتسرّب","تتمنى محدش لقاه","تمسح الـ repository بس","تغيّر اسم الحساب"],0,"احتوِ، حقّق، صلّح، وامنع."]
],
lab:{title:"AWS Skill Builder: Cloud Practitioner Essentials (كورس رقمي مجاني)",cost:"مجاني بحساب Skill Builder مجاني. مفيش حساب AWS cloud أو كارت مطلوب للكورس نفسه.",steps:["افتح اللينك واعمل حساب Skill Builder مجاني.","اعمل modules مفاهيم الـ cloud والخدمات الأساسية والأمان والفواتير.","اعمل الـ knowledge checks واكتب الأسئلة اللي غلطت فيها.","اختياري: اقرا صفحة AWS Free Tier. ومتعملش حساب AWS حقيقي إلا لو مش بيطلب وسيلة دفع معندكش، وظبّط budget alert الأول."]},
side:{title:"Side Quest 14: IAM policy بأقل صلاحيات و linter للـ policies",why:"بتثبت إنك فاهم IAM وتقدر تؤتمت فحص أمان، من غير حساب cloud.",steps:["اعمل فولدر <code>cloud/</code> وضيف <code>s3-read-only-policy.json</code> (تحت).","ضيف <code>cloud/check_policy.py</code> (تحت).","شغّل <code>python3 cloud/check_policy.py cloud/s3-read-only-policy.json</code>. لازم يطبع OK.","اعمل نسخة فيها <code>\"Action\": \"s3:*\"</code> و <code>\"Resource\": \"*\"</code> وشغّل الـ linter تاني وشوفه بيفشل بـ exit code 1.","ضيف قسم قصير في <code>docs/security-notes.md</code>: الـ policy بتسمح بإيه وليه ده least privilege."],note:"اسم الـ bucket مثال. مفيش حاجة هنا بتلمس حساب AWS حقيقي. بعدين تقدر تشغّل الـ linter في الـ CI.",deliver:"الـ policy والـ linter والملاحظات في الـ repo، مع الـ output الناجح والفاشل."}
}
});
