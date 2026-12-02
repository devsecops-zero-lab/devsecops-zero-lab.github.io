addP2({
id:"c25",week:10,hours:"6-8",
video:{id:"5Nh0tFxENtQ",title:"DevOps Interview Questions and Answers",channel:"in28minutes"},
lab:{url:"https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme"},
side:{code:[
{file:"README.md (template for the CV project)",text:"# DevSecOps CV Project\n\nA small Node.js API built, secured and deployed end to end as a learning project.\n\n## What it shows\n- CI pipeline: tests, secrets scan, SAST (Semgrep), dependency scan on every pull request\n- Containerized (Docker), scanned with Trivy, deployed with Helm to Kubernetes\n- Hardened deployment: non-root, read-only filesystem, network policies, resource limits\n- Infrastructure as Code: Terraform (Docker provider) and Ansible for configuration\n- Auth: JWT login with verified signatures and expiry\n- Observability: /metrics endpoint for Prometheus\n\n## Run it\n```\nnpm install && npm start\ncurl localhost:3000/health\n```\n\n## Security notes\nSee docs/threat-model.md for the STRIDE analysis and what was fixed because of it.\n\n## What I would add with a team and budget\nManaged Kubernetes, Vault for dynamic secrets, remote Terraform state, full SLO alerting.\n"}
]},
en:{
title:"Getting Hired: Portfolio, CV and Interviews",
videoNote:"A solid DevOps interview question walkthrough from in28minutes. Treat it as a mock exam: pause on each question and answer out loud before the video does.",
explain:[
"## What this course built",
"Step back and look at what you actually have now: a working application with a real CI pipeline, security scanning at several layers, containers, Kubernetes deployment with hardening, infrastructure as code, authentication, monitoring, and a threat model. That is not a toy. Most junior applicants have a CV full of course names; you have a repository that answers the favorite interview question, what have you built, with a link.",
"## The portfolio: make it readable in 5 minutes",
"Recruiters spend seconds, engineers spend minutes. Your GitHub profile needs: a <b>profile README</b> (the lab covers it) saying who you are and what you are looking for, the CV project <b>pinned</b>, and a project README that explains itself: what it is, the architecture, how to run it, and what the security features are (the side quest has a template). Screenshots of the pipeline going green are worth more than adjectives. Pin two or three repos maximum; a wall of forks hides your real work.",
"## The CV: bullets with evidence",
"One page. Every bullet is a thing you did with a result, not a skill you claim. Instead of familiar with CI/CD write: built a GitHub Actions pipeline running tests, Semgrep and Trivy on every pull request for a Node.js API. Instead of Kubernetes: deployed a hardened Helm chart (non-root, network policies) to a local cluster. The honest framing is learning project, and that is fine: juniors are hired on trajectory, not years. Never claim production experience you do not have; one technical question exposes it and ends the interview.",
"## Preparing for the technical interview",
"DevSecOps interviews mix four question types. <b>Concepts</b>: what is a container, why TLS, SAST vs DAST (this course's quiz banks are your revision deck). <b>Scenarios</b>: a deploy fails, an alert fires at 2am, how do you react; think out loud in steps. <b>Deep dives</b> on your own project: expect why did you choose this, what would break first, what would you do with more time. <b>Practical tasks</b>: a small script, a broken pipeline to fix, a Dockerfile to review. Practise answering out loud; silent knowledge reads as no knowledge.",
"## The questions you will almost certainly get",
"Prepare two-minute answers for: walk me through your project. How does a request reach your app (DNS, TLS, load balancer, container). What happens when you push code (your pipeline, step by step). How do you keep secrets out of code. A vulnerability is announced in a library you use: what do you do (chapters 21 and 24). A pod keeps crashing: where do you look. Each has a chapter in this course; answer with your project's real files as examples.",
"## Applying: the numbers and the etiquette",
"Junior DevOps and DevSecOps roles are competitive, so treat applying as a pipeline: many applications, quick iterations, measure response rate. Customize the top three lines of your CV per posting to mirror its keywords (ATS software filters before humans). Write a short specific message when you can. After interviews, send a brief thank-you and note what you learned. Rejection is data, not verdict: ask what was missing when you can, fix the gap, reapply later.",
"## The first 90 days on the job",
"When you land it: listen first, map how the systems actually work before proposing changes, pick small boring wins (fix a flaky test, improve a runbook), and ask questions early instead of silently drowning. Keep a brag document of what you ship; it becomes your next CV. And keep the habit this course built: a little learning every week, because the field does not stand still."
],
deep:{
goals:["Describe the complete project this course produced and its evidence","Write CV bullets with actions and results instead of skill lists","Prepare structured answers for the five classic interview questions","Run a mock interview against your own repository","Plan a realistic application routine and first-90-days approach"],
analogy:"Your repository is your <b>restaurant's open kitchen</b>. Other candidates hand the reviewer a menu that says delicious; you let them watch the cooking. The CV and the interview exist to get the reviewer to walk past your kitchen and look in.",
walk:["Write the one-paragraph version of your project: problem, stack, security features, in plain words.","Turn five chapters into five CV bullets using the action plus result pattern.","Record yourself answering walk me through your project in two minutes, then watch it once.","Prepare three stories: something you broke and fixed, something you automated, something you secured.","Set up the application tracker: company, role, date, status, next step."],
why:"The market filters on evidence. A junior with a visible, secured, documented project and practiced answers beats a junior with ten certificates and nothing to show. This chapter converts the last ten weeks into interviews.",
mistakes:["A CV full of skill lists with no project behind them.","Claiming production experience from a tutorial.","Pinning twenty repos so the real one is invisible.","Memorizing answers instead of understanding your own project.","Sending one application a week and waiting."],
real:"A self-taught candidate got three offers in a competitive month. The difference interviewers mentioned was the same each time: the candidate's repo had a working pipeline, a threat model, and honest notes about trade-offs, so the technical interview became a conversation about real work instead of a quiz."
},
quick:[
["The strongest thing a junior CV can show?",["A real project with a working pipeline and documented security decisions","A long skill list","Ten certificates","Fancy formatting"],0,"Evidence beats claims."],
["A good CV bullet has?",["An action you did and its result","An adjective","A tool name only","A team size"],0,"Built X that does Y beats familiar with X."],
["Asked walk me through your project, you should?",["Explain problem, architecture, security choices and trade-offs in about two minutes","Read the README","List every file","Say it is on GitHub"],0,"Practice this one out loud until it is smooth."],
["A library you use announces a critical CVE. Your answer covers?",["Check SBOM/lockfile for exposure, triage, upgrade or mitigate, then monitor","Panic","Ignore it","Delete the app"],0,"Chapters 21 and 24 are this answer."],
["Why keep a brag document at work?",["It records what you shipped and becomes your next CV","To show off","For tax reasons","Managers require it"],0,"Future you will not remember April's wins in December."]
],
big:[
["A recruiter looks at your GitHub for 30 seconds. What must be visible?",["Profile README, the pinned project, and a README that explains itself","Every fork you ever made","Your commit streak","Your follower count"],0,"Pin two or three repos, not twenty."],
["Learning project on a CV is?",["Honest and fine: juniors are hired on trajectory","A disqualifier","Illegal","Embarrassing"],0,"Claimed production experience is what kills candidacies."],
["The four interview question types?",["Concepts, scenarios, deep dives on your project, practical tasks","Only trivia","Only math","Only HR chat"],0,"Prepare differently for each."],
["A deploy fails in a scenario question. Your first move?",["Read the error and recent changes, then describe rollback and diagnosis steps","Blame the cloud","Restart everything","Say you would ask a senior"],0,"Interviewers score the order of your thinking."],
["Why answer interview questions out loud when practicing?",["Silent knowledge reads as no knowledge; delivery is a separate skill","It uses more memory","Recording is trendy","Microphones need testing"],0,"One recorded run changes your answers fast."],
["What happens when you push code: the best answer walks through?",["Your real pipeline, step by step, with the security gates","Theory only","Someone else's diagram","A guess"],0,"You have the screenshot evidence in your repo."],
["ATS software does what to your CV?",["Filters on keywords before a human reads it","Grades your humor","Calls references","Negotiates salary"],0,"Mirror the posting's keywords in your top lines."],
["A realistic application routine for juniors?",["Many tailored applications, tracked, iterated weekly","One perfect application","Waiting for referrals only","Spamming one template everywhere"],0,"Treat it like a pipeline: throughput plus feedback loops."],
["Asked about a weakness or failure, the strong pattern is?",["A real failure, what you learned, what you changed","I am a perfectionist","A disguised brag","Refusing to answer"],0,"Interviewers test honesty and learning, not perfection."],
["First 90 days in a new DevOps job, prioritize?",["Listening, mapping the real systems, small boring wins, asking early","Rewriting everything","Big proposals week one","Silence until probation ends"],0,"Trust is earned by fixing the small stuff first."],
["Your threat model document is useful in interviews because?",["It shows security thinking as a process, not a tool list","It looks long","It has a table","Auditors like it"],0,"Walk them through one row and the fix it caused."],
["After a rejection, the productive move?",["Ask what was missing, fix the gap, reapply later","Argue","Delete the repo","Give up for a year"],0,"Rejection is data."]
],
lab:{title:"Build your GitHub profile README",cost:"Free. Uses your own GitHub account.",steps:["Read the official guide (the lab link) and create the special repository named exactly like your GitHub username, public, with a README.","Write three sections: one line about you and the role you want, three links (CV project, this course site, one write-up you are proud of), and the tools you have actually used, as a short list.","Pin the CV project repository on your profile, and archive or unpin anything that hides it.","Add a screenshot of your green pipeline to the project README and commit.","Ask one person to open your profile and say out loud what they understand in 30 seconds; fix whatever they missed."]},
side:{title:"Side Quest 25: The final README and your five CV bullets",why:"This is the deliverable the whole course points at: a repository that presents itself, plus the five sentences that go on your CV.",steps:["Replace your project README with the template below, filling every section truthfully.","Write your five CV bullets from your real chapters: pipeline, containers and K8s, hardening, IaC, auth and monitoring.","Do one recorded mock answer of walk me through your project, watch it, and fix the two weakest parts.","Update your LinkedIn and CV with the project link and the bullets.","Send the profile to one person working in tech and ask for the harshest feedback they have."],note:"Keep the What I would add with a team and budget section: it turns missing scale into evidence of judgment, which is exactly what interviewers probe for.",deliver:"The finished README, five bullets, and a link you are ready to send with applications."}
},
ar:{
title:"التوظيف: الـ Portfolio والـ CV والمقابلات",
videoNote:"مراجعة قوية لأسئلة مقابلات DevOps من in28minutes. تعامل معاها كامتحان تجريبي: وقّف عند كل سؤال وجاوب بصوت عالي قبل ما الفيديو يجاوب.",
explain:[
"## اللي الكورس ده بناه",
"ارجع خطوة وبص على اللي معاك فعلاً دلوقتي: تطبيق شغال مع pipeline حقيقية، وفحص أمان على طبقات كتير، وcontainers، ونشر على Kubernetes مع تحصين، وinfrastructure as code، ومصادقة، ومراقبة، وthreat model. ده مش لعبة. أغلب المتقدمين الـ junior عندهم CV مليان أسماء كورسات؛ إنت عندك repository بيجاوب على سؤال المقابلة المفضل، بنيت إيه، بلينك.",
"## الـ portfolio: خليه يتقري في 5 دقايق",
"المسؤولين عن التوظيف بياخدوا ثواني، والمهندسين دقايق. بروفايل GitHub بتاعك محتاج: <b>profile README</b> (الـ lab بيغطيه) يقول إنت مين وبتدور على إيه، ومشروع الـ CV <b>مثبّت</b>، وREADME للمشروع بيشرح نفسه: إيه ده، والبنية، وإزاي يتشغّل، وإيه مميزات الأمان (الـ side quest فيه قالب). لقطات الشاشة للـ pipeline وهي خضرا بتساوي أكتر من الصفات. ثبّت repoين أو تلاتة كحد أقصى؛ حيطة من الـ forks بتخبّي شغلك الحقيقي.",
"## الـ CV: نقاط بدليل",
"صفحة واحدة. كل نقطة حاجة عملتها بنتيجة، مش مهارة بتدّعيها. بدل familiar with CI/CD اكتب: بنيت GitHub Actions pipeline بتشغّل tests و Semgrep و Trivy في كل pull request لـ API بـ Node.js. بدل Kubernetes: نشرت Helm chart محصّنة (غير root، مع network policies) على cluster محلية. الصياغة الأمينة هي learning project، وده عادي: الـ juniors بيتوظّفوا على المسار مش على سنين الخبرة. متدّعيش خبرة production مش عندك أبدًا؛ سؤال تقني واحد بيكشفها وبيختم المقابلة.",
"## التحضير للمقابلة التقنية",
"مقابلات DevSecOps بتمزج 4 أنواع أسئلة. <b>مفاهيم</b>: يعني إيه container، ليه TLS، SAST في مقابل DAST (بنوك أسئلة الكورس ده هي ورقة المراجعة بتاعتك). <b>سيناريوهات</b>: deploy فشل، تنبيه رنّ الساعة 2 الفجر، بتتصرف إزاي؛ فكّر بصوت عالي في خطوات. <b>تعمّق</b> في مشروعك إنت: توقّع ليه اخترت ده، إيه اللي هيكسر الأول، كنت هتعمل إيه بوقت أكتر. <b>مهام عملية</b>: سكريبت صغير، pipeline مكسورة تصلّحها، Dockerfile تتم مراجعته. اتدرّب على الجواب بصوت عالي؛ المعرفة الصامتة بتتقري كأنها مفيش معرفة.",
"## الأسئلة اللي شبه أكيد هتتسأل",
"جهّز إجابات دقيقتين لـ: احكيلي عن مشروعك. إزاي طلب بيوصل لتطبيقك (DNS و TLS و load balancer و container). إيه اللي بيحصل لما تعمل push للكود (الـ pipeline بتاعتك خطوة خطوة). إزاي بتبعد الـ secrets عن الكود. اتعلن عن ثغرة في مكتبة بتستخدمها: تعمل إيه (فصل 21 و 24). Pod بتقع باستمرار: تبص فين. كل واحد له فصل في الكورس ده؛ جاوب بملفات مشروعك الحقيقية كأمثلة.",
"## التقديم: الأرقام والآداب",
"أدوار DevOps و DevSecOps للـ junior تنافسية، فتعامل مع التقديم كـ pipeline: طلبات كتير، تكرارات سريعة، قِس معدل الرد. ظبّط أول 3 سطور في الـ CV لكل إعلان عشان تعكس كلماته المفتاحية (برامج الـ ATS بتفلتر قبل البشر). اكتب رسالة قصيرة محددة لما تقدر. بعد المقابلات، ابعت شكر مختصر وسجّل إيه اللي اتعلمته. الرفض بيانات مش حكم: اسأل إيه اللي كان ناقص لما تقدر، اصلّح الفجوة، قدّم تاني بعدين.",
"## أول 90 يوم في الشغل",
"لما توصلها: اسمع الأول، وارسم إزاي الأنظمة بتشتغل فعلاً قبل ما تقترح تغييرات، واختار مكاسب صغيرة مملة (صلّح test متقلبة، حسّن runbook)، واسأل بدري بدل الغرق في صمت. احتفظ بمستند إنجازات لكل اللي بتسلّمه؛ ده بيبقى الـ CV الجاي. وحافظ على العادة اللي الكورس ده بناها: شوية تعلم كل أسبوع، لأن المجال مش بيوقف."
],
deep:{
goals:["توصف المشروع الكامل اللي الكورس أنتجه وأدلته","تكتب نقاط CV بأفعال ونتايج بدل قوايم مهارات","تحضّر إجابات منظمة للأسئلة الخمسة الكلاسيكية","تعمل مقابلة تجريبية على الـ repository بتاعك","تخطط روتين تقديم واقعي ونهج أول 90 يوم"],
analogy:"الـ repository بتاعك هو <b>مطبخ مطعم مفتوح</b>. المتقدمين التانيين بيدّوا المراجع منيو مكتوب فيها لذيذ؛ إنت بتخليه يتفرج على الطبخ. الـ CV والمقابلة موجودين عشان يوصّلوا المراجع يعدّي من قدام مطبخك ويبص جوا.",
walk:["اكتب نسخة البراجراف الواحد من مشروعك: المشكلة والـ stack ومميزات الأمان، بكلام بسيط.","حوّل 5 فصول لـ 5 نقاط CV بنمط الفعل زائد النتيجة.","سجّل نفسك وإنت بتجاوب احكيلي عن مشروعك في دقيقتين، وبعدين اتفرج عليها مرة.","جهّز 3 حكايات: حاجة كسرتها وصلّحتها، حاجة أتمتّها، حاجة أمّنتها.","جهّز متتبّع التقديمات: الشركة والدور والتاريخ والحالة والخطوة الجاية."],
why:"السوق بيفلتر على الدليل. الـ junior اللي عنده مشروع ظاهر ومؤمّن وموثّق وإجابات متمرّن عليها بيغلب junior معاه عشر شهادات ومفيش حاجة يوريها. الفصل ده بيحوّل آخر 10 أسابيع لمقابلات.",
mistakes:["CV مليان قوايم مهارات من غير مشروع وراها.","ادّعاء خبرة production من تمرين تعليمي.","تثبيت عشرين repo فالمشروع الحقيقي يبقى غير مرئي.","حفظ الإجابات بدل فهم مشروعك نفسه.","إرسال طلب واحد في الأسبوع والانتظار."],
real:"مرشّح self-taught خد 3 عروض في شهر تنافسي. الفرق اللي المقابلين ذكروه كان نفسه كل مرة: الـ repo بتاع المرشّح كان فيه pipeline شغالة و threat model وملاحظات أمينة عن المقايضات، فالمقابلة التقنية بقت نقاش عن شغل حقيقي بدل امتحان."
},
quick:[
["أقوى حاجة CV الـ junior يقدر يوريها؟",["مشروع حقيقي بـ pipeline شغالة وقرارات أمان موثقة","قايمة مهارات طويلة","عشر شهادات","تنسيق فاخر"],0,"الدليل بيغلب الادعاءات."],
["نقطة الـ CV الكويسة فيها؟",["فعل عملته ونتيجته","صفة","اسم أداة بس","حجم الفريق"],0,"بنيت X اللي بتعمل Y بتغلب familiar with X."],
["لما يتسأل احكيلي عن مشروعك، المفروض؟",["تشرح المشكلة والبنية واختيارات الأمان والمقايضات في حوالي دقيقتين","تقرا الـ README","تعدّد كل الملفات","تقول موجودة على GitHub"],0,"اتمرّن على ده بصوت عالي لحد ما ينعّم."],
["مكتبة بتستخدمها أعلنت CVE حرجة. إجابتك بتغطي؟",["افحص الـ SBOM/lockfile للتعرض، افرز، رقّي أو خفّف، وبعدين راقب","التوتر","التجاهل","مسح التطبيق"],0,"فصل 21 و 24 هما الإجابة دي."],
["ليه تحتفظ بمستند إنجازات في الشغل؟",["بيسجّل اللي سلّمته وبيبقى الـ CV الجاي","للتفاخر","لأسباب ضريبية","المديرين بيطلبوه"],0,"إنت المستقبل مش هتفتكر مكاسب إبريل في ديسمبر."]
],
big:[
["المسؤول عن التوظيف بيبص على GitHub بتاعك 30 ثانية. إيه اللي لازم يبان؟",["Profile README والمشروع المثبّت وREADME بتشرح نفسها","كل fork عملته في حياتك","سلسلة الـ commits","عدد المتابعين"],0,"ثبّت repoين أو تلاتة، مش عشرين."],
["كتابة learning project في الـ CV؟",["أمينة وعادية: الـ juniors بيتوظّفوا على المسار","سبب استبعاد","غير قانوني","مُحرج"],0,"ادّعاء خبرة production هو اللي بيقتل الترشيح."],
["أنواع أسئلة المقابلة الأربعة؟",["مفاهيم وسيناريوهات وتعمّق في مشروعك ومهام عملية","معلومات عامة بس","رياضيات بس","دردشة HR بس"],0,"حضّر لكل نوع بشكل مختلف."],
["Deploy فشل في سؤال سيناريو. أول حركة؟",["اقرا الخطأ والتغييرات الأخيرة، وبعدين وصّف خطوات الـ rollback والتشخيص","لوم الـ cloud","Restart لكل حاجة","قول هسأل senior"],0,"المقابلين بيسجّلوا ترتيب تفكيرك."],
["ليه تجاوب على أسئلة المقابلة بصوت عالي وإنت بتتمرّن؟",["المعرفة الصامتة بتتقري كأنها مفيش معرفة؛ التوصيل مهارة لوحدها","بتستخدم ذاكرة أكتر","التسجيل موضة","المايكات محتاجة اختبار"],0,"جولة مسجلة واحدة بتغيّر إجاباتك بسرعة."],
["إيه اللي بيحصل لما تعمل push للكود: أحسن إجابة بتمشي عبر؟",["الـ pipeline الحقيقية بتاعتك، خطوة خطوة، مع بوابات الأمان","النظرية بس","رسمة حد تاني","تخمين"],0,"عندك دليل الـ screenshots في الـ repo بتاعك."],
["برامج الـ ATS بتعمل إيه بالـ CV بتاعك؟",["بتفلتر على الكلمات المفتاحية قبل ما بشري يقراها","بتقيّم روح الدعابة","بتكلم المراجع","بتفاوض على المرتب"],0,"عكِس كلمات الإعلان المفتاحية في سطورك الأولى."],
["روتين تقديم واقعي للـ junior؟",["طلبات كتير مخصصة، متتبّعة، بتتكرر أسبوعيًا","طلب واحد مثالي","انتظار الترشيحات بس","قالب واحد يتبعت لكل حتة"],0,"عاملها كـ pipeline: إنتاجية مع حلقات تغذية راجعة."],
["لما يتسأل عن نقطة ضعف أو فشل، النمط القوي؟",["فشل حقيقي، وإيه اللي اتعلمته، وإيه اللي غيّرته","أنا مثالي أوي","مدح متنكر","رفض الإجابة"],0,"المقابلين بيختبروا الأمانة والتعلم، مش الكمال."],
["أول 90 يوم في شغل DevOps جديد، الأولوية؟",["الاستماع ورسم الأنظمة الحقيقية ومكاسب صغيرة مملة والسؤال بدري","إعادة كتابة كل حاجة","مقترحات كبيرة أول أسبوع","الصمت لحد انتهاء التجربة"],0,"الثقة بتتكسب بإصلاح الحاجات الصغيرة الأول."],
["مستند الـ threat model بتاعك مفيد في المقابلات ليه؟",["بيوضّح التفكير الأمني كعملية، مش قايمة أدوات","شكله طويل","فيه جدول","المدققين بيحبوه"],0,"امشِ معاهم على صف واحد والإصلاح اللي سببه."],
["بعد الرفض، الحركة المنتجة؟",["اسأل إيه اللي كان ناقص، اصلّح الفجوة، قدّم تاني بعدين","جادل","امسح الـ repo","استسلم سنة"],0,"الرفض بيانات."]
],
lab:{title:"اعمل الـ profile README بتاعك على GitHub",cost:"مجاني. بيستخدم حساب GitHub بتاعك.",steps:["اقرا الدليل الرسمي (لينك الـ lab) واعمل الـ repository الخاصة بنفس اسم المستخدم بتاعك بالظبط، عامة، وفيها README.","اكتب 3 أقسام: سطر عنك وعن الدور اللي عايزه، و3 لينكات (مشروع الـ CV وموقع الكورس ده وكتابة إنت فخور بيها)، والأدوات اللي استخدمتها فعلاً كقايمة قصيرة.","ثبّت repository مشروع الـ CV على بروفايلك، واعمل archive أو شيل تثبيت أي حاجة بتخبّيه.","ضيف screenshot للـ pipeline الخضرا في README المشروع واعمل commit.","اطلب من حد واحد يفتح بروفايلك ويقول بصوت عالي فهم إيه في 30 ثانية؛ اصلّح اللي فاته."]},
side:{title:"Side Quest 25: الـ README النهائية ونقاط الـ CV الخمسة",why:"دي التسليمة اللي الكورس كله بيشاور عليها: repository بتقدّم نفسها، زائد الخمس جمل اللي هتروح على الـ CV بتاعك.",steps:["استبدل README المشروع بالقالب اللي تحت، واملأ كل قسم بصدق.","اكتب نقاط الـ CV الخمسة من فصولك الحقيقية: الـ pipeline، والـ containers و K8s، والتحصين، والـ IaC، والمصادقة والمراقبة.","اعمل إجابة تجريبية مسجلة واحدة لـ احكيلي عن مشروعك، اتفرج عليها، واصلّح أضعف جزأين.","حدّث LinkedIn والـ CV بالينك والنقاط.","ابعت البروفايل لشخص واحد شغال في التقنية واطلب أقسى ملاحظات عنده."],note:"سيب قسم What I would add with a team and budget: بيحوّل الحجم الناقص لدليل على الحكم، وده بالظبط اللي المقابلين بيعمّقوا فيه.",deliver:"الـ README المكتملة، وخمس نقاط، ولينك إنت جاهز تبعته مع التقديمات."}
}
});
