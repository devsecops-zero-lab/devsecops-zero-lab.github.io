addP2({
id:"c11",week:5,hours:"8-10",
video:{id:"t8pPdKYpowI",title:"Python Tutorial for Beginners - Learn Python in 5 Hours [FULL COURSE]",channel:"TechWorld with Nana"},
video2:{id:"6u5NE1GiQDk",title:"Why learn Python as a DevOps Engineer | Python for DevOps",channel:"TechWorld with Nana"},
lab:{url:"https://exercism.org/tracks/python"},
side:{code:[
{file:"tools/healthcheck.py",text:"#!/usr/bin/env python3\n\"\"\"Check that a URL answers with HTTP 200. Exit 0 on success, 1 on failure.\"\"\"\nimport sys\nimport urllib.request\nimport urllib.error\n\n\ndef check(url, timeout=5):\n    try:\n        with urllib.request.urlopen(url, timeout=timeout) as resp:\n            return resp.status\n    except urllib.error.HTTPError as e:\n        return e.code\n    except Exception as e:  # DNS error, timeout, refused...\n        print(f\"ERROR {url}: {e}\")\n        return None\n\n\ndef main():\n    if len(sys.argv) < 2:\n        print(\"usage: healthcheck.py URL [URL...]\")\n        return 2\n    failed = 0\n    for url in sys.argv[1:]:\n        status = check(url)\n        ok = status == 200\n        print((\"OK   \" if ok else \"FAIL \") + f\"{url} -> {status}\")\n        failed += 0 if ok else 1\n    return 1 if failed else 0\n\n\nif __name__ == \"__main__\":\n    sys.exit(main())\n"},
{file:"tools/test_healthcheck.py",text:"import healthcheck\n\n\ndef test_bad_host_returns_none():\n    assert healthcheck.check(\"http://localhost:1\", timeout=1) is None\n"}
]},
en:{
title:"Python for Automation",
videoNote:"Watch the first 2 hours at least (types, functions, loops, files). The second video explains why DevOps engineers use Python.",
explain:[
"## Why Python, when you already know Bash",
"Bash is perfect for gluing commands together. It gets painful the moment you need real data structures, error handling, JSON, HTTP calls or tests. <b>Python</b> is the usual next step: readable, installed on almost every Linux server, and the language behind Ansible, many cloud SDKs (for example <code>boto3</code> for AWS) and most security tooling. Rule of thumb: if a Bash script grows past ~50 lines or needs a dictionary, write it in Python.",
"## The building blocks",
"A <b>variable</b> is a name for a value: <code>port = 8080</code>. The main types are <b>int</b>, <b>float</b>, <b>str</b>, <b>bool</b>, <b>list</b> (ordered, <code>[1, 2, 3]</code>), <b>dict</b> (key to value, <code>{\"name\": \"web\", \"port\": 80}</code>) and <b>tuple</b>. Use an <b>f-string</b> to build text: <code>f\"{name}:{port}\"</code>. Code blocks are defined by <b>indentation</b> (4 spaces), exactly like YAML.",
"Control flow: <code>if / elif / else</code>, <code>for item in items:</code>, <code>while cond:</code>. A <b>function</b> is <code>def name(args):</code> and gives a value back with <code>return</code>. A <b>module</b> is just a <code>.py</code> file you can <code>import</code>. The line <code>if __name__ == \"__main__\":</code> means \"run this part only when the file is executed directly, not when it is imported\".",
"## Files, JSON and the outside world",
"Read a file safely with <code>with open(path) as f:</code> (the file is closed automatically). The standard library already covers most DevOps needs: <code>json</code> (parse and write JSON), <code>os</code> and <code>pathlib</code> (files and paths), <code>subprocess</code> (run shell commands), <code>argparse</code> (command-line options), <code>urllib.request</code> (HTTP) and <code>sqlite3</code> (a small database). Read configuration from the environment with <code>os.environ.get(\"API_URL\")</code>, never hard-code secrets.",
"## Errors and exit codes",
"Wrap risky code in <code>try / except</code> and catch <b>specific</b> exceptions (<code>except FileNotFoundError</code>), not everything. A script that fails must tell the pipeline: call <code>sys.exit(1)</code>. Exit code 0 is success, anything else is failure, the same rule you learned for Bash. This is what makes a Python check usable as a CI step.",
"## Packages and virtual environments",
"<code>pip install requests</code> downloads third-party packages. Install them inside a <b>virtual environment</b> so projects do not clash: <code>python3 -m venv .venv</code>, then <code>source .venv/bin/activate</code>. List your dependencies in <code>requirements.txt</code> and pin versions (<code>requests==2.32.3</code>), because an unpinned dependency can change under you, and a malicious or typo-squatted package is a real supply-chain risk. Check the exact name before installing.",
"## Testing",
"Write small functions that do one thing, then test them with <b>pytest</b>: a file <code>test_x.py</code> with functions named <code>test_...</code> that use <code>assert</code>. Tests run in your CI pipeline the same way as the Node tests from chapter 7."
],
deep:{
goals:["Write Python scripts with functions, loops, dicts and f-strings","Read files and JSON, call a web URL and handle errors","Return a correct exit code so CI can use the script","Create a virtual environment and pin dependencies","Write a first pytest test"],
analogy:"Bash is a <b>Swiss army knife</b>: handy for quick jobs. Python is a <b>proper toolbox</b> with labelled drawers (lists, dicts, modules), so bigger jobs stay organised and testable.",
walk:["Create a folder and a virtual environment: <code>python3 -m venv .venv</code> then activate it.","Write <code>healthcheck.py</code> with a function that opens a URL and returns the status code.","Add <code>sys.exit(1)</code> when any URL fails, <code>0</code> when all pass.","Run it against a good URL and a bad one and check <code>echo $?</code> each time.","Add a pytest test for the failure case and run <code>pytest</code>."],
why:"Real DevOps work is full of small automation: checking services, parsing JSON from APIs, calling cloud SDKs, glueing scanners together. Python is the language that every tool in the next chapters (Ansible, AWS SDK, security scripts) speaks, and interviewers often ask for a short script.",
mistakes:["Catching every exception with a bare <code>except:</code>, which hides real bugs.","Forgetting indentation rules, or mixing tabs and spaces.","Installing packages globally instead of in a virtual environment.","Hard-coding passwords or tokens in the script.","Printing FAIL but still exiting with code 0, so the pipeline stays green."],
real:"A team has 40 services. A 30-line Python script reads a JSON list of URLs, checks each one and exits 1 if any is down. It runs every 5 minutes in a scheduled GitHub Actions workflow and posts a message when it fails. Writing it took one hour and replaced a manual morning routine."
},
quick:[
["What is a Python dict?",["An ordered list of numbers","A collection of key to value pairs","A type of loop","A file format"],1,"Example: <code>{\"name\": \"web\", \"port\": 80}</code>."],
["Why use a virtual environment?",["To make Python faster","To keep each project's packages separate","To hide the code","To avoid writing tests"],1,"Each project gets its own dependencies, so versions do not clash."],
["How does a Python script tell CI that it failed?",["print(\"failed\")","sys.exit(1) (non-zero exit code)","return True","Nothing, CI guesses"],1,"CI reads the exit code, not your text."],
["What does <code>with open(path) as f:</code> do?",["Deletes the file","Opens the file and closes it automatically afterwards","Sends the file to GitHub","Compiles the file"],1,"The <code>with</code> block guarantees cleanup even if an error happens."],
["Which file lists a project's Python dependencies?",["requirements.txt","package.json","Dockerfile","pom.xml"],0,"Install them with <code>pip install -r requirements.txt</code>."]
],
big:[
["How are blocks of code grouped in Python?",["Curly braces","Indentation","begin/end keywords","Semicolons"],1,"Indentation is part of the syntax, so be consistent (4 spaces)."],
["What does <code>if __name__ == \"__main__\":</code> do?",["Runs the code only when the file is run directly, not when imported","Makes the script faster","Checks the Python version","Marks the file as private"],0,"It lets a file work both as a script and as an importable module."],
["Which standard-library module runs shell commands from Python?",["subprocess","json","argparse","sqlite3"],0,"Use <code>subprocess.run([...], check=True)</code> and pass a list, not a big string."],
["Which is the best way to read an API token in a script?",["Hard-code it in the file","Read it from an environment variable","Print it in the log","Put it in the README"],1,"<code>os.environ.get(\"TOKEN\")</code> keeps secrets out of source control."],
["What is wrong with <code>except:</code> that catches everything silently?",["Nothing","It hides real bugs and even stops Ctrl+C from working","It is too fast","Python forbids it"],1,"Catch specific exceptions and handle or log them."],
["What does pinning a version (<code>requests==2.32.3</code>) give you?",["Repeatable installs that do not change unexpectedly","A faster internet","A smaller image","Nothing"],0,"Unpinned dependencies can change between builds and break or weaken them."],
["You mistype a package name and install a look-alike malicious package. What is this attack called?",["Typosquatting (a supply-chain attack)","SQL injection","DDoS","Phishing only"],0,"Always check the exact name and publisher before <code>pip install</code>."],
["What is the difference between a list and a tuple?",["Lists can be changed, tuples cannot","Tuples are faster to print","Lists are only for numbers","There is no difference"],0,"A tuple is immutable. Lists are mutable."],
["What does <code>json.loads(text)</code> return for a JSON object?",["A Python dict","A file","A string again","A function"],0,"JSON objects become dicts, arrays become lists."],
["A script prints FAIL but ends normally. What will the CI pipeline see?",["Success, because the exit code is 0","Failure","A warning","A crash"],0,"Always <code>sys.exit(1)</code> on failure."],
["Why write small functions?",["They are easier to test and reuse","Python limits the file size","They run in parallel","They are required for imports"],0,"Small functions are the unit you test with pytest."],
["What does <code>pytest</code> look for?",["Files named test_*.py and functions named test_*","Any .txt file","Only classes","A Makefile"],0,"Each test uses plain <code>assert</code> statements."],
["When should you choose Python over Bash?",["When you need data structures, JSON, HTTP or tests, or the script is getting long","Never","Only on Windows","Only for web pages"],0,"Bash for short command glue, Python for logic."]
],
lab:{title:"Exercism Python track (free, in the browser)",cost:"Free. Create a free account, then solve the exercises in the online editor or locally.",steps:["Open the link, sign in and join the Python track.","Do the first concept exercises: strings, lists, dicts, conditionals and loops.","Do at least 8 exercises, then read the community solutions to learn cleaner style.","Keep a note of one thing you learned from each exercise."]},
side:{title:"Side Quest 11: a health-check tool for your project",why:"Your CV project needs a post-deploy check. This small Python tool proves the app is alive and fails the pipeline when it is not.",steps:["Create the folder <code>tools/</code> in your project and add <code>healthcheck.py</code> (below).","Run it: <code>python3 tools/healthcheck.py https://example.com http://localhost:1</code> and read both lines of output.","Check the exit code with <code>echo $?</code>. It must be 1 because one URL failed.","Add <code>tools/test_healthcheck.py</code>, install pytest in a virtual environment and run <code>pytest tools/</code>.","Commit it. Later chapters call this script from CI."],note:"<code>http://localhost:1</code> is a closed port on purpose, so you can see a failure. No third-party packages are needed.",deliver:"The tool and its test committed to your repository, plus the two outputs."}
},
ar:{
title:"Python للأتمتة",
videoNote:"اتفرج على أول ساعتين على الأقل (types و functions و loops و files). الفيديو التاني بيشرح ليه مهندسين الـ DevOps بيستخدموا Python.",
explain:[
"## ليه Python وإنت عارف Bash",
"الـ Bash ممتاز لربط الأوامر ببعض. بس بيتعب لما تحتاج data structures حقيقية أو error handling أو JSON أو HTTP أو اختبارات. <b>Python</b> هي الخطوة التالية المعتادة: مقروءة، ومثبتة تقريبًا على كل سيرفر Linux، واللغة اللي ورا Ansible وكتير من SDKs الـ cloud (زي <code>boto3</code> لـ AWS) وأغلب أدوات الأمان. قاعدة سريعة: لو سكريبت Bash عدّى 50 سطر أو محتاج dictionary، اكتبه بـ Python.",
"## اللبنات الأساسية",
"الـ <b>variable</b> اسم لقيمة: <code>port = 8080</code>. الأنواع الأساسية: <b>int</b> و<b>float</b> و<b>str</b> و<b>bool</b> و<b>list</b> (مترتبة، <code>[1, 2, 3]</code>) و<b>dict</b> (مفتاح لقيمة، <code>{\"name\": \"web\", \"port\": 80}</code>) و<b>tuple</b>. استخدم <b>f-string</b> عشان تبني نص: <code>f\"{name}:{port}\"</code>. الـ blocks بتتحدد بالـ <b>indentation</b> (4 مسافات)، زي YAML بالظبط.",
"التحكم في التدفق: <code>if / elif / else</code> و<code>for item in items:</code> و<code>while cond:</code>. الـ <b>function</b> بتتعرّف بـ <code>def name(args):</code> وبترجّع قيمة بـ <code>return</code>. الـ <b>module</b> هو ملف <code>.py</code> تقدر تعمله <code>import</code>. والسطر <code>if __name__ == \"__main__\":</code> معناه \"شغّل الجزء ده بس لما الملف يتنفذ مباشرة، مش لما يتعمله import\".",
"## الملفات و JSON والعالم الخارجي",
"اقرا ملف بأمان بـ <code>with open(path) as f:</code> (الملف بيتقفل أوتوماتيك). الـ standard library بتغطي أغلب احتياجات الـ DevOps: <code>json</code> (قراءة وكتابة JSON) و<code>os</code> و<code>pathlib</code> (الملفات والمسارات) و<code>subprocess</code> (تشغيل أوامر shell) و<code>argparse</code> (options سطر الأوامر) و<code>urllib.request</code> (HTTP) و<code>sqlite3</code> (قاعدة بيانات صغيرة). اقرا الإعدادات من الـ environment بـ <code>os.environ.get(\"API_URL\")</code> ومتكتبش secrets في الكود أبدًا.",
"## الأخطاء والـ exit codes",
"لف الكود الخطر بـ <code>try / except</code> واصطاد <b>استثناءات محددة</b> (<code>except FileNotFoundError</code>) مش أي حاجة. السكريبت اللي بيفشل لازم يقول للـ pipeline: استدعي <code>sys.exit(1)</code>. الـ exit code بصفر نجاح وأي رقم تاني فشل، نفس قاعدة Bash. وده اللي بيخلي فحص Python يشتغل كخطوة CI.",
"## الـ Packages والـ virtual environments",
"الأمر <code>pip install requests</code> بينزّل packages خارجية. نزّلها جوه <b>virtual environment</b> عشان المشاريع متتخانقش: <code>python3 -m venv .venv</code> وبعدين <code>source .venv/bin/activate</code>. اكتب الـ dependencies في <code>requirements.txt</code> وثبّت النسخ (<code>requests==2.32.3</code>)، لأن dependency من غير نسخة ممكن تتغير من تحتك، وpackage خبيث بيشبه اسم حقيقي (typosquatting) خطر حقيقي على الـ supply chain. اتأكد من الاسم بالظبط قبل ما تثبّت.",
"## الاختبارات",
"اكتب functions صغيرة بتعمل حاجة واحدة وبعدين اختبرها بـ <b>pytest</b>: ملف <code>test_x.py</code> فيه functions أسماءها <code>test_...</code> بتستخدم <code>assert</code>. الاختبارات بتشتغل في الـ CI pipeline زي اختبارات Node في فصل 7."
],
deep:{
goals:["تكتب سكريبتات Python بـ functions و loops و dicts و f-strings","تقرا ملفات و JSON وتنادي URL وتتعامل مع الأخطاء","ترجّع exit code صح عشان الـ CI يستخدم السكريبت","تعمل virtual environment وتثبّت النسخ","تكتب أول اختبار pytest"],
analogy:"الـ Bash زي <b>سكينة الجيب المتعددة</b>: ممتازة للشغل السريع. أما Python فهي <b>صندوق عدة كامل</b> بأدراج متسمّاة (lists و dicts و modules)، فالشغل الكبير بيفضل منظم وقابل للاختبار.",
walk:["اعمل فولدر وvirtual environment: <code>python3 -m venv .venv</code> وفعّله.","اكتب <code>healthcheck.py</code> فيه function بتفتح URL وترجّع الـ status code.","ضيف <code>sys.exit(1)</code> لو أي URL فشل و<code>0</code> لو كلهم نجحوا.","شغّله على URL سليم وURL بايظ وشوف <code>echo $?</code> كل مرة.","ضيف اختبار pytest لحالة الفشل وشغّل <code>pytest</code>."],
why:"شغل الـ DevOps الحقيقي مليان أتمتة صغيرة: فحص الـ services وتحليل JSON من الـ APIs ونداء cloud SDKs وربط الـ scanners ببعض. Python هي اللغة اللي كل أداة في الفصول الجاية (Ansible و AWS SDK وسكريبتات الأمان) بتتكلمها، والمقابلات غالبًا بتطلب سكريبت قصير.",
mistakes:["اصطياد كل الأخطاء بـ <code>except:</code> فاضية وده بيخبي bugs حقيقية.","نسيان قواعد الـ indentation أو خلط tabs ومسافات.","تثبيت packages على مستوى النظام بدل virtual environment.","كتابة passwords أو tokens جوه السكريبت.","طباعة FAIL مع الخروج بـ code صفر فالـ pipeline يفضل أخضر."],
real:"فريق عنده 40 service. سكريبت Python من 30 سطر بيقرا قايمة URLs من JSON وبيفحص كل واحد وبيخرج بـ 1 لو أي واحد واقع. بيشتغل كل 5 دقايق في GitHub Actions مجدول وبيبعت رسالة لما يفشل. كتابته خدت ساعة وحلّت محل روتين الصبح اليدوي."
},
quick:[
["إيه هو الـ dict في Python؟",["قايمة مترتبة من الأرقام","مجموعة أزواج مفتاح ← قيمة","نوع من الـ loops","صيغة ملف"],1,"مثال: <code>{\"name\": \"web\", \"port\": 80}</code>."],
["ليه نستخدم virtual environment؟",["عشان Python تبقى أسرع","عشان كل مشروع يبقى له packages مستقلة","عشان نخبي الكود","عشان منكتبش اختبارات"],1,"كل مشروع بياخد dependencies خاصة بيه فالنسخ متتعارضش."],
["إزاي سكريبت Python يقول للـ CI إنه فشل؟",["print(\"failed\")","sys.exit(1) (exit code مش صفر)","return True","مفيش، الـ CI بيخمّن"],1,"الـ CI بيقرا الـ exit code مش النص اللي بتطبعه."],
["الـ <code>with open(path) as f:</code> بتعمل إيه؟",["بتمسح الملف","بتفتح الملف وبتقفله أوتوماتيك بعد كده","بتبعت الملف لـ GitHub","بتعمل compile للملف"],1,"الـ <code>with</code> بتضمن التنضيف حتى لو حصل error."],
["أنهي ملف بيسجّل الـ dependencies بتاعة مشروع Python؟",["requirements.txt","package.json","Dockerfile","pom.xml"],0,"ثبّتها بـ <code>pip install -r requirements.txt</code>."]
],
big:[
["إزاي بتتجمّع blocks الكود في Python؟",["أقواس مجعدة","بالـ Indentation","كلمات begin/end","Semicolons"],1,"الـ indentation جزء من الـ syntax فخليك ثابت (4 مسافات)."],
["الـ <code>if __name__ == \"__main__\":</code> بتعمل إيه؟",["بتشغّل الكود لما الملف يتنفذ مباشرة بس، مش لما يتعمله import","بتسرّع السكريبت","بتفحص نسخة Python","بتخلي الملف private"],0,"بتخلي الملف يشتغل كسكريبت وكـ module في نفس الوقت."],
["أنهي module في الـ standard library بيشغّل أوامر shell من Python؟",["subprocess","json","argparse","sqlite3"],0,"استخدم <code>subprocess.run([...], check=True)</code> ومرر list مش string طويل."],
["أحسن طريقة تقرا API token في سكريبت؟",["تكتبه في الملف","تقراه من environment variable","تطبعه في اللوج","تحطه في README"],1,"<code>os.environ.get(\"TOKEN\")</code> بيبعد الـ secrets عن الـ source control."],
["إيه المشكلة في <code>except:</code> اللي بتصطاد كل حاجة بصمت؟",["ولا حاجة","بتخبي bugs حقيقية وكمان بتوقف Ctrl+C","سريعة قوي","Python بتمنعها"],1,"اصطاد استثناءات محددة وتعامل معاها أو سجّلها."],
["تثبيت النسخة (<code>requests==2.32.3</code>) بيديك إيه؟",["تثبيتات متكررة ومبتتغيرش فجأة","إنترنت أسرع","image أصغر","ولا حاجة"],0,"الـ dependencies من غير نسخة ممكن تتغير بين builds وتبوظها أو تضعفها."],
["كتبت اسم package غلط وثبّتّ package خبيث شبه الحقيقي. اسم الهجوم ده؟",["Typosquatting (هجوم supply-chain)","SQL injection","DDoS","Phishing بس"],0,"اتأكد من الاسم والناشر بالظبط قبل <code>pip install</code>."],
["إيه الفرق بين list و tuple؟",["الـ list ممكن تتعدّل والـ tuple لأ","الـ tuple أسرع في الطباعة","الـ list للأرقام بس","مفيش فرق"],0,"الـ tuple ثابتة (immutable) والـ list قابلة للتغيير."],
["الـ <code>json.loads(text)</code> بترجّع إيه لـ JSON object؟",["Python dict","ملف","string تاني","function"],0,"الـ JSON objects بتبقى dicts والـ arrays بتبقى lists."],
["سكريبت بيطبع FAIL وبيخلص عادي. الـ CI pipeline هيشوف إيه؟",["نجاح، لأن الـ exit code صفر","فشل","تحذير","crash"],0,"دايمًا <code>sys.exit(1)</code> عند الفشل."],
["ليه نكتب functions صغيرة؟",["أسهل في الاختبار وإعادة الاستخدام","Python بتحدد حجم الملف","بتشتغل بالتوازي","مطلوبة للـ imports"],0,"الـ function الصغيرة هي الوحدة اللي بتختبرها بـ pytest."],
["الـ <code>pytest</code> بيدور على إيه؟",["ملفات اسمها test_*.py وfunctions اسمها test_*","أي ملف .txt","classes بس","Makefile"],0,"كل اختبار بيستخدم <code>assert</code> عادي."],
["إمتى تختار Python بدل Bash؟",["لما تحتاج data structures أو JSON أو HTTP أو اختبارات، أو السكريبت بقى طويل","أبدًا","على Windows بس","لصفحات الويب بس"],0,"Bash لربط أوامر قصير، و Python للمنطق."]
],
lab:{title:"Exercism Python track (مجاني، في المتصفح)",cost:"مجاني. اعمل حساب مجاني وبعدين حل التمارين في المحرر أونلاين أو محليًا.",steps:["افتح اللينك وسجّل دخول وانضم لـ Python track.","اعمل أول تمارين الـ concepts: strings و lists و dicts و conditionals و loops.","حل 8 تمارين على الأقل، وبعدين اقرا حلول المجتمع عشان تتعلم أسلوب أنضف.","اكتب ملاحظة بحاجة اتعلمتها من كل تمرين."]},
side:{title:"Side Quest 11: أداة health-check لمشروعك",why:"مشروع الـ CV محتاج فحص بعد الـ deploy. الأداة الصغيرة دي بتثبت إن التطبيق شغال وبتفشّل الـ pipeline لو لأ.",steps:["اعمل فولدر <code>tools/</code> في مشروعك وضيف <code>healthcheck.py</code> (تحت).","شغّله: <code>python3 tools/healthcheck.py https://example.com http://localhost:1</code> واقرا سطري الـ output.","اتشيك على الـ exit code بـ <code>echo $?</code>. لازم يبقى 1 لأن URL واحد فشل.","ضيف <code>tools/test_healthcheck.py</code> وثبّت pytest في virtual environment وشغّل <code>pytest tools/</code>.","اعمل Commit. الفصول الجاية بتنادي السكريبت ده من الـ CI."],note:"<code>http://localhost:1</code> بورت مقفول عن قصد عشان تشوف حالة الفشل. مفيش packages خارجية مطلوبة.",deliver:"الأداة واختبارها في الـ repository بتاعك + الـ outputs."}
}
});
