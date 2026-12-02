addP2({
id:"c13",week:5,hours:"8-10",
video:{id:"HXV3zeQKqGY",title:"SQL Tutorial - Full Database Course for Beginners",channel:"freeCodeCamp.org"},
lab:{url:"https://sqlbolt.com"},
side:{code:[
{file:"tools/sqli_demo.py",text:"#!/usr/bin/env python3\n\"\"\"Safe vs unsafe SQL, using the built-in sqlite3 module. Run it locally only.\"\"\"\nimport sqlite3\n\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, secret TEXT)\")\ndb.executemany(\"INSERT INTO users (name, secret) VALUES (?, ?)\",\n               [(\"alice\", \"alice-secret\"), (\"bob\", \"bob-secret\")])\n\n\ndef unsafe_lookup(name):\n    # BAD: user input is pasted into the SQL text\n    query = \"SELECT name, secret FROM users WHERE name = '\" + name + \"'\"\n    return db.execute(query).fetchall()\n\n\ndef safe_lookup(name):\n    # GOOD: the value travels separately from the SQL text\n    return db.execute(\"SELECT name, secret FROM users WHERE name = ?\", (name,)).fetchall()\n\n\nattack = \"x' OR '1'='1\"\nprint(\"normal unsafe :\", unsafe_lookup(\"alice\"))\nprint(\"attack unsafe :\", unsafe_lookup(attack))\nprint(\"attack safe   :\", safe_lookup(attack))\n"}
]},
en:{
title:"SQL and Databases (and why SQL Injection Happens)",
videoNote:"Watch the first 2 hours (SELECT, WHERE, JOIN, GROUP BY, creating tables). You do not need to finish the whole video.",
explain:[
"## What a database is",
"A <b>database</b> stores data so that many users and programs can read and change it safely and quickly. A <b>relational database</b> (PostgreSQL, MySQL, SQLite) keeps data in <b>tables</b>. A table has <b>columns</b> (the fields, each with a type) and <b>rows</b> (the records). <b>SQL</b> (Structured Query Language) is the language you use to talk to it.",
"## The commands you need",
"<code>SELECT name, email FROM users WHERE age &gt; 18 ORDER BY name LIMIT 10;</code> reads data. <code>INSERT INTO users (name, email) VALUES ('Sara', 'sara@example.com');</code> adds a row. <code>UPDATE users SET email = 'new@example.com' WHERE id = 5;</code> changes rows. <code>DELETE FROM users WHERE id = 5;</code> removes rows. <b>Always write the WHERE</b> on UPDATE and DELETE, otherwise it hits every row.",
"## Keys and JOINs",
"A <b>primary key</b> uniquely identifies a row (usually <code>id</code>). A <b>foreign key</b> in another table points to it, for example <code>orders.user_id</code> points to <code>users.id</code>. A <b>JOIN</b> combines tables: <code>SELECT users.name, orders.total FROM users JOIN orders ON orders.user_id = users.id;</code>. <b>GROUP BY</b> with <code>COUNT</code>, <code>SUM</code> or <code>AVG</code> summarises data: how many orders per user.",
"## Indexes, transactions and backups",
"An <b>index</b> makes searches on a column fast, like the index of a book, but it costs space and slows writes. A <b>transaction</b> groups several statements so that they all succeed or all fail (<code>BEGIN</code>, <code>COMMIT</code>, <code>ROLLBACK</code>). A database without tested <b>backups</b> is a risk: a backup you never restored is only a hope.",
"## SQL injection: the classic vulnerability",
"Imagine code that builds a query by gluing text: <code>\"SELECT * FROM users WHERE name = '\" + name + \"'\"</code>. If the user types <code>x' OR '1'='1</code>, the query becomes <code>... WHERE name = 'x' OR '1'='1'</code>, which is always true, so it returns every user. The attacker's <b>data was interpreted as code</b>. Variations can read other tables, bypass logins or even delete data.",
"## The fix: parameterized queries",
"Send the SQL text and the values <b>separately</b>: <code>cursor.execute(\"SELECT ... WHERE name = ?\", (name,))</code>. The database treats the value only as data, never as SQL. Also: give the application's database user <b>least privilege</b> (no DROP, only the tables it needs), validate input, use an ORM carefully (raw string queries inside an ORM are still dangerous), and keep real errors out of the user's screen.",
"## Where DevSecOps fits",
"SAST tools (chapter 21) flag string-built queries in code. Secrets scanners find database passwords in repositories. Never commit a database password: read it from an environment variable or a secrets manager."
],
deep:{
goals:["Read and write basic SQL: SELECT, INSERT, UPDATE, DELETE","Use JOIN and GROUP BY","Explain primary keys, foreign keys, indexes and transactions","Explain exactly how SQL injection works","Fix it with parameterized queries"],
analogy:"A <b>library</b>. Tables are shelves, rows are books, columns are the book's details. The librarian (database) answers requests written in a strict form (SQL). SQL injection is a visitor writing instructions <i>inside</i> the request slip so that the librarian hands over the whole archive.",
walk:["Work through SQLBolt lessons 1 to 12 to practise SELECT, filtering, JOIN and aggregates.","Run <code>tools/sqli_demo.py</code> and read the three output lines.","See how the attack input changes the unsafe query but is harmless in the safe one.","Change the code to also select the <code>id</code> column and run it again.","Open the PortSwigger SQL injection page and read how the same idea appears in web apps."],
why:"Injection has been near the top of the OWASP list for years because one string-concatenated query can expose a whole database. SQL also appears in nearly every backend you will deploy, and in security work (logs, SIEM queries, reports).",
mistakes:["Building SQL by joining strings with user input.","Running UPDATE or DELETE without a WHERE clause.","Using one all-powerful database account (root or admin) for the application.","Believing that escaping characters by hand is as safe as parameters.","Committing the database password in the repository."],
real:"A login form checked <code>... WHERE user = '$u' AND pass = '$p'</code>. Typing <code>admin'--</code> as the user turned the rest of the query into a comment, so the password check disappeared and the attacker logged in as admin. A parameterized query would have stopped it with no extra code."
},
quick:[
["What does <code>SELECT * FROM users WHERE id = 5;</code> do?",["Reads the row with id 5","Deletes user 5","Creates a table","Changes the id"],0,"SELECT reads. WHERE filters."],
["Which clause limits an UPDATE or DELETE to specific rows?",["WHERE","ORDER BY","LIMIT only","GROUP BY"],0,"No WHERE means every row is changed."],
["What is a primary key?",["A column that uniquely identifies each row","A password","A backup file","A type of index only"],0,"Usually the <code>id</code> column."],
["What is the best defence against SQL injection?",["Parameterized queries","Longer passwords","A bigger server","Hiding the login page"],0,"Values and SQL text travel separately."],
["What does a JOIN do?",["Combines rows from two tables using a related column","Deletes duplicates","Encrypts data","Creates a backup"],0,"Example: users joined with their orders."]
],
big:[
["What happens with <code>\"... WHERE name = '\" + name + \"'\"</code> when name is <code>x' OR '1'='1</code>?",["The condition becomes always true and returns every row","Nothing, the quotes protect it","The database refuses the query","It only returns user x"],0,"The attacker's input became part of the SQL logic."],
["Why does a parameterized query stop injection?",["The value is sent as data and is never parsed as SQL","It encrypts the query","It makes the query shorter","It hides errors"],0,"The structure of the query is fixed before the value arrives."],
["Which SQL statement counts orders per user?",["SELECT user_id, COUNT(*) FROM orders GROUP BY user_id;","SELECT COUNT FROM orders;","DELETE FROM orders;","JOIN user_id;"],0,"GROUP BY with an aggregate function."],
["What is the purpose of a transaction?",["Several statements either all succeed or all roll back","To speed up reads","To encrypt a table","To rename a column"],0,"For example, move money: subtract from A and add to B, or do neither."],
["What does an index do?",["Makes searches on a column faster, at the cost of space and slower writes","Backs up the table","Encrypts a column","Removes duplicates"],0,"Like the index at the end of a book."],
["Why should the application's database user not be an admin?",["If the app is attacked, the damage is limited (least privilege)","Admins are slower","Databases forbid it","No reason"],0,"Give only the permissions the app needs."],
["A teammate says 'we escape quotes manually, so we do not need parameters.' Best response?",["Parameters are safer and simpler. Manual escaping is easy to get wrong","Correct, escaping is enough","Quotes are never dangerous","Parameters are slower and unsafe"],0,"Use the database driver's parameter support."],
["What is the problem with <code>DELETE FROM users;</code>?",["It deletes every row because there is no WHERE","It is a syntax error","It deletes the table structure","Nothing"],0,"Always double-check the WHERE and test with SELECT first."],
["What is a foreign key?",["A column that references the primary key of another table","A second password","A duplicate table","An encrypted column"],0,"<code>orders.user_id</code> references <code>users.id</code>."],
["Where should the database password live?",["In an environment variable or secrets manager, not in the repository","In the README","In the source code","In a comment"],0,"A secrets scanner will flag it if you commit it."],
["You have a backup that you have never restored. What is the honest status?",["Unproven: you do not know it works until you test a restore","Safe","Perfect","Irrelevant"],0,"Test restores regularly."],
["Which OWASP category does SQL injection belong to?",["Injection","Cryptographic Failures","Security Logging failures","Insecure Design only"],0,"A05 in the 2025 list (it was A03 in 2021)."],
["An ORM is used, but the developer writes <code>db.raw(\"... \" + name)</code>. Is the code safe?",["No. Raw string queries are injectable even inside an ORM","Yes, ORMs make everything safe","Yes, if the name is short","Only on weekends"],0,"Use the ORM's parameter binding for raw queries too."]
],
lab:{title:"SQLBolt: interactive SQL lessons",cost:"Free, no sign-up. Then (optional) the free PortSwigger SQL injection labs (free account).",steps:["Open SQLBolt and complete lessons 1 to 12 (SELECT, filtering, sorting, JOIN, aggregates).","Do the extra lessons 13 to 18 if you have time: INSERT, UPDATE, DELETE, creating tables.","Open the PortSwigger page on SQL injection, read the first section and try the first lab (needs a free account).","Write in your own words how the attack input changed the query."]},
side:{title:"Side Quest 13: see SQL injection happen, then fix it",why:"You will be able to show, in a few lines of code, that you understand the most famous web vulnerability and its fix.",steps:["Add <code>tools/sqli_demo.py</code> (below) to your project.","Run <code>python3 tools/sqli_demo.py</code>. Notice the attack returns every secret from the unsafe function and nothing from the safe one.","In your notes, explain in 3 sentences why the safe version works.","Create a <code>docs/security-notes.md</code> file and add a short section called SQL injection with the demo output.","Commit. Later your SAST scanner can be shown flagging the unsafe function."],note:"Run the demo only on your own machine. It uses an in-memory database, so nothing is stored.",deliver:"The demo script and a short security note committed to the repository."}
},
ar:{
title:"SQL و Databases (وليه SQL Injection بيحصل)",
videoNote:"اتفرج على أول ساعتين (SELECT و WHERE و JOIN و GROUP BY وإنشاء الجداول). مش لازم تخلّص الفيديو كله.",
explain:[
"## إيه هي الـ database",
"الـ <b>database</b> بتخزّن البيانات عشان ناس وبرامج كتير تقراها وتغيّرها بأمان وبسرعة. الـ <b>relational database</b> (PostgreSQL و MySQL و SQLite) بتحفظ البيانات في <b>جداول</b>. الجدول فيه <b>columns</b> (الحقول وكل واحد له نوع) و<b>rows</b> (السجلات). و<b>SQL</b> (Structured Query Language) هي اللغة اللي بتكلمها بيها.",
"## الأوامر اللي محتاجها",
"<code>SELECT name, email FROM users WHERE age &gt; 18 ORDER BY name LIMIT 10;</code> بتقرا بيانات. <code>INSERT INTO users (name, email) VALUES ('Sara', 'sara@example.com');</code> بتضيف صف. <code>UPDATE users SET email = 'new@example.com' WHERE id = 5;</code> بتغيّر صفوف. <code>DELETE FROM users WHERE id = 5;</code> بتمسح صفوف. <b>اكتب الـ WHERE دايمًا</b> في UPDATE و DELETE وإلا هتأثر على كل الصفوف.",
"## الـ Keys والـ JOINs",
"الـ <b>primary key</b> بيحدد الصف بشكل فريد (غالبًا <code>id</code>). والـ <b>foreign key</b> في جدول تاني بيشاور عليه، مثلًا <code>orders.user_id</code> بيشاور على <code>users.id</code>. والـ <b>JOIN</b> بيجمع جداول: <code>SELECT users.name, orders.total FROM users JOIN orders ON orders.user_id = users.id;</code>. و<b>GROUP BY</b> مع <code>COUNT</code> أو <code>SUM</code> أو <code>AVG</code> بيلخّص البيانات: كام أوردر لكل مستخدم.",
"## الـ Indexes والـ transactions والـ backups",
"الـ <b>index</b> بيخلي البحث على column سريع، زي فهرس الكتاب، بس بياخد مساحة وبيبطّأ الكتابة. والـ <b>transaction</b> بيجمع أوامر كتير فكلها تنجح أو كلها تفشل (<code>BEGIN</code> و<code>COMMIT</code> و<code>ROLLBACK</code>). والـ database من غير <b>backups</b> متجرّبة خطر: backup عمرك ما رجّعته مجرد أمل.",
"## SQL injection: الثغرة الكلاسيكية",
"تخيّل كود بيبني query بلزق نصوص: <code>\"SELECT * FROM users WHERE name = '\" + name + \"'\"</code>. لو المستخدم كتب <code>x' OR '1'='1</code> الـ query بتبقى <code>... WHERE name = 'x' OR '1'='1'</code> وده دايمًا صح، فبيرجّع كل المستخدمين. <b>بيانات المهاجم اتفسّرت ككود</b>. وفيه نسخ منها بتقرا جداول تانية أو بتتخطى تسجيل الدخول أو حتى بتمسح بيانات.",
"## الحل: Parameterized queries",
"ابعت نص الـ SQL والقيم <b>منفصلين</b>: <code>cursor.execute(\"SELECT ... WHERE name = ?\", (name,))</code>. الـ database بتتعامل مع القيمة كبيانات بس، مش SQL أبدًا. وكمان: ادّي مستخدم الـ database بتاع التطبيق <b>أقل صلاحيات</b> (من غير DROP وعلى الجداول المطلوبة بس) وراجع الـ input واستخدم الـ ORM بحذر (الـ queries النصية الخام جوه ORM لسه خطرة) وبعّد الأخطاء الحقيقية عن شاشة المستخدم.",
"## فين الـ DevSecOps هنا",
"أدوات الـ SAST (فصل 21) بتنبّه على الـ queries المبنية بنصوص في الكود. والـ secrets scanners بتلاقي passwords الـ database في الـ repositories. متعملش commit لـ password الـ database أبدًا: اقراه من environment variable أو secrets manager."
],
deep:{
goals:["تقرا وتكتب SQL أساسي: SELECT و INSERT و UPDATE و DELETE","تستخدم JOIN و GROUP BY","تشرح primary keys و foreign keys و indexes و transactions","تشرح بالظبط إزاي SQL injection بيشتغل","تصلّحه بـ parameterized queries"],
analogy:"<b>مكتبة</b>. الجداول رفوف والصفوف كتب والـ columns تفاصيل الكتاب. أمين المكتبة (الـ database) بيرد على طلبات مكتوبة بشكل صارم (SQL). و SQL injection هو زائر بيكتب تعليمات <i>جوه</i> ورقة الطلب فأمين المكتبة يسلّمه الأرشيف كله.",
walk:["اشتغل على دروس SQLBolt من 1 لـ 12 عشان تتمرّن على SELECT والفلترة و JOIN والـ aggregates.","شغّل <code>tools/sqli_demo.py</code> واقرا الـ 3 سطور في الـ output.","شوف إزاي input الهجوم بيغيّر الـ query الغير آمنة وملوش أثر على الآمنة.","عدّل الكود يجيب عمود <code>id</code> كمان وشغّله تاني.","افتح صفحة PortSwigger عن SQL injection واقرا إزاي نفس الفكرة بتظهر في تطبيقات الويب."],
why:"الـ Injection فضل قريب من أول قايمة OWASP سنين لأن query واحدة متبنية بنصوص ممكن تكشف database كاملة. وكمان SQL موجودة في تقريبًا كل backend هتعمله deploy، وفي شغل الأمان (logs و SIEM وتقارير).",
mistakes:["بناء SQL بلزق نصوص فيها مدخلات المستخدم.","تشغيل UPDATE أو DELETE من غير WHERE.","استخدام حساب database واحد قوي (root أو admin) للتطبيق.","الاعتقاد إن عمل escape للحروف بإيدك آمن زي الـ parameters.","عمل commit لـ password الـ database في الـ repository."],
real:"نموذج login كان بيفحص <code>... WHERE user = '$u' AND pass = '$p'</code>. كتابة <code>admin'--</code> كاسم مستخدم حوّلت باقي الـ query لتعليق، فاختفى فحص الـ password والمهاجم دخل كـ admin. الـ parameterized query كانت هتوقفه من غير كود زيادة."
},
quick:[
["الأمر <code>SELECT * FROM users WHERE id = 5;</code> بيعمل إيه؟",["بيقرا الصف اللي id بتاعه 5","بيمسح user 5","بيعمل جدول","بيغيّر الـ id"],0,"الـ SELECT بيقرا والـ WHERE بيفلتر."],
["أنهي clause بتحدد UPDATE أو DELETE على صفوف معينة؟",["WHERE","ORDER BY","LIMIT بس","GROUP BY"],0,"من غير WHERE كل الصفوف بتتغير."],
["إيه هو الـ primary key؟",["column بيحدد كل صف بشكل فريد","password","ملف backup","نوع index بس"],0,"غالبًا عمود <code>id</code>."],
["أحسن دفاع ضد SQL injection؟",["Parameterized queries","passwords أطول","سيرفر أكبر","إخفاء صفحة الـ login"],0,"القيم ونص الـ SQL بيتبعتوا منفصلين."],
["الـ JOIN بيعمل إيه؟",["بيجمع صفوف من جدولين بعمود مرتبط","بيمسح المكرر","بيشفّر البيانات","بيعمل backup"],0,"مثال: users مع الـ orders بتاعتهم."]
],
big:[
["إيه اللي بيحصل مع <code>\"... WHERE name = '\" + name + \"'\"</code> لما name تبقى <code>x' OR '1'='1</code>؟",["الشرط بيبقى دايمًا صح وبيرجّع كل الصفوف","ولا حاجة، التنصيص بيحميه","الـ database بترفض الـ query","بيرجّع user x بس"],0,"مدخل المهاجم بقى جزء من منطق الـ SQL."],
["ليه الـ parameterized query بتوقف الـ injection؟",["القيمة بتتبعت كبيانات ومبتتحلّلش كـ SQL أبدًا","بتشفّر الـ query","بتقصّر الـ query","بتخبي الأخطاء"],0,"هيكل الـ query بيتثبّت قبل ما القيمة توصل."],
["أنهي SQL statement بتعدّ الـ orders لكل مستخدم؟",["SELECT user_id, COUNT(*) FROM orders GROUP BY user_id;","SELECT COUNT FROM orders;","DELETE FROM orders;","JOIN user_id;"],0,"GROUP BY مع aggregate function."],
["إيه هدف الـ transaction؟",["أوامر كتير يا تنجح كلها يا ترجع كلها","تسريع القراءة","تشفير جدول","تغيير اسم column"],0,"مثلًا تحويل فلوس: اخصم من A وضيف لـ B، أو متعملش حاجة."],
["الـ index بيعمل إيه؟",["بيسرّع البحث على column بتكلفة مساحة وكتابة أبطأ","بيعمل backup للجدول","بيشفّر column","بيمسح المكرر"],0,"زي الفهرس في آخر الكتاب."],
["ليه مستخدم الـ database بتاع التطبيق ميبقاش admin؟",["لو التطبيق اتهاجم الضرر بيتحدد (least privilege)","الـ admin أبطأ","الـ databases بتمنعه","مفيش سبب"],0,"ادّي بس الصلاحيات اللي التطبيق محتاجها."],
["زميلك بيقول 'إحنا بنعمل escape للتنصيص بإيدينا فمش محتاجين parameters'. أحسن رد؟",["الـ parameters أأمن وأبسط. والـ escaping اليدوي سهل يتغلط فيه","صح، الـ escaping كفاية","التنصيص مش خطر أبدًا","الـ parameters أبطأ وأقل أمانًا"],0,"استخدم دعم الـ parameters في الـ driver بتاع الـ database."],
["إيه مشكلة <code>DELETE FROM users;</code>؟",["بتمسح كل الصفوف لأن مفيش WHERE","syntax error","بتمسح هيكل الجدول","ولا حاجة"],0,"راجع الـ WHERE دايمًا وجرّب بـ SELECT الأول."],
["إيه هو الـ foreign key؟",["column بيشاور على primary key في جدول تاني","password تاني","جدول مكرر","column مشفّر"],0,"<code>orders.user_id</code> بيشاور على <code>users.id</code>."],
["فين لازم يبقى password الـ database؟",["في environment variable أو secrets manager، مش في الـ repository","في README","في الكود المصدري","في comment"],0,"الـ secrets scanner هيلقطه لو عملت commit."],
["عندك backup عمرك ما رجّعته. الحالة الصادقة؟",["غير مثبتة: متعرفش إنه شغال إلا لما تجرّب restore","آمن","ممتاز","مش مهم"],0,"جرّب الـ restore بانتظام."],
["SQL injection تابع لأنهي فئة في OWASP؟",["Injection","Cryptographic Failures","Security Logging failures","Insecure Design بس"],0,"A05 في قايمة 2025 (كان A03 في 2021)."],
["بيستخدموا ORM بس المطوّر كتب <code>db.raw(\"... \" + name)</code>. الكود آمن؟",["لأ. الـ queries النصية الخام قابلة للـ injection حتى جوه ORM","أيوه، الـ ORM بيأمّن كل حاجة","أيوه لو الاسم قصير","في الويك إند بس"],0,"استخدم ربط الـ parameters بتاع الـ ORM للـ raw queries كمان."]
],
lab:{title:"SQLBolt: دروس SQL تفاعلية",cost:"مجاني من غير تسجيل. وبعدها (اختياري) معامل PortSwigger المجانية للـ SQL injection (حساب مجاني).",steps:["افتح SQLBolt وخلّص دروس 1 لـ 12 (SELECT والفلترة والترتيب و JOIN والـ aggregates).","اعمل الدروس الإضافية 13 لـ 18 لو معاك وقت: INSERT و UPDATE و DELETE وإنشاء الجداول.","افتح صفحة PortSwigger عن SQL injection واقرا أول قسم وجرّب أول lab (محتاج حساب مجاني).","اكتب بكلامك إزاي مدخل الهجوم غيّر الـ query."]},
side:{title:"Side Quest 13: شوف SQL injection بيحصل وبعدين صلّحه",why:"هتقدر تثبت في كام سطر كود إنك فاهم أشهر ثغرة ويب وحلها.",steps:["ضيف <code>tools/sqli_demo.py</code> (تحت) لمشروعك.","شغّل <code>python3 tools/sqli_demo.py</code>. لاحظ إن الهجوم بيرجّع كل الـ secrets من الـ function الغير آمنة ومفيش حاجة من الآمنة.","في ملاحظاتك اشرح في 3 جمل ليه النسخة الآمنة بتشتغل.","اعمل ملف <code>docs/security-notes.md</code> وضيف قسم قصير اسمه SQL injection فيه output الـ demo.","اعمل Commit. بعدين الـ SAST scanner بتاعك ممكن تعرضه وهو بينبّه على الـ function الغير آمنة."],note:"شغّل الـ demo على جهازك بس. بيستخدم database في الذاكرة فمفيش حاجة بتتخزن.",deliver:"سكريبت الـ demo وملاحظة أمان قصيرة في الـ repository."}
}
});
