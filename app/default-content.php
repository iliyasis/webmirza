<?php
/**
 * Seed content. Everything here can be edited from /admin after installation.
 */

$b = static fn (string $en, string $fa): array => ['en' => $en, 'fa' => $fa];

return [
    'version' => 1,
    'settings' => [
        'brand' => 'webmirza',
        'default_locale' => 'en',
        'timezone' => 'Asia/Tehran',
        'hero' => [
            'eyebrow' => $b("Hello, I'm WebMirza", 'سلام، من WebMirza هستم'),
            'title' => $b('I build little worlds for the web.', 'دنیاهای کوچیک برای وب می‌سازم.'),
            'subtitle' => $b(
                'A student developer exploring playful interfaces, clean code, and the endless rabbit holes of AI.',
                'یه دانشجوی برنامه‌نویس که رابط‌های بازیگوش، کد تمیز و کوچه‌پس‌کوچه‌های بی‌انتهای هوش مصنوعی رو دوست داره.'
            ),
            'primary_cta' => $b('Step inside', 'بیا داخل'),
            'secondary_cta' => $b('Peek at projects', 'یه نگاهی به پروژه‌ها'),
        ],
        'appearance' => [
            'time_mode' => 'auto',
            'hoodie_color' => '#e3a43b',
            'show_cat' => true,
            'show_fireflies' => true,
            'show_clouds' => true,
        ],
        'seo' => [
            'title' => $b('WebMirza — Little worlds for the web', 'WebMirza — دنیاهای کوچک برای وب'),
            'description' => $b(
                'The playful 3D portfolio of WebMirza: web development projects, things I am learning in AI, and a tiny universe you can explore.',
                'نمونه‌کار سه‌بعدی و بازیگوش WebMirza: پروژه‌های وب، چیزهایی که در هوش مصنوعی یاد می‌گیرم و دنیای کوچکی که می‌تونی توش بگردی.'
            ),
            'og_image' => '',
        ],
        'resume' => '',
    ],
    'sections' => [
        'about' => [
            'key' => 'about',
            'type' => 'core',
            'enabled' => true,
            'order' => 1,
            'title' => $b('About me', 'درباره من'),
            'nav' => $b('About', 'درباره من'),
            'eyebrow' => $b('The person behind the screen', 'آدمِ پشت صفحه'),
            'intro' => $b(
                "Hi! I'm the curious mind behind WebMirza — a student who fell in love with building for the web.",
                'سلام! من همون ذهن کنجکاوی‌ام که پشت WebMirza نشسته — دانشجویی که عاشق ساختن برای وب شده.'
            ),
            'body' => $b(
                "I'm a student and web developer who learns best by making things. Most of what you see here started as a small experiment: a layout, a weird interaction, or a question that wouldn't leave me alone.\n\nThese days I spend my time building web interfaces, getting comfortable with PHP and JavaScript, and slowly wandering into the world of AI. I like work that feels human, playful, and a little bit magical.\n\nThis site is my tiny corner of the internet — part portfolio, part playground. Thanks for stopping by.",
                "من یه دانشجو و توسعه‌دهنده‌ی وبم که بهترین شکل یاد گرفتن برام ساختن چیزهای جدیده. بیشتر چیزهایی که اینجا می‌بینی از یه آزمایش کوچیک شروع شدن: یه چیدمان، یه تعامل عجیب‌وغریب، یا سؤالی که ول کنم نبود.\n\nاین روزها وقتم رو صرف ساختن رابط‌های وب می‌کنم، با PHP و JavaScript راحت‌تر می‌شم و آروم‌آروم دارم می‌رم سمت دنیای هوش مصنوعی. کارهایی رو دوست دارم که حس انسانی، بازیگوشی و یه ذره جادو داشته باشن.\n\nاین سایت گوشه‌ی کوچیک من توی اینترنته — یه بخشیش نمونه‌کاره، یه بخشیش زمین بازیه. خوش اومدی."
            ),
            'facts' => [
                ['label' => $b('Focus', 'تمرکز'), 'value' => $b('Web development', 'توسعه وب')],
                ['label' => $b('Currently learning', 'در حال یادگیری'), 'value' => $b('AI foundations', 'مبانی هوش مصنوعی')],
                ['label' => $b('Comfort tools', 'ابزارهای راحت'), 'value' => $b('PHP · JavaScript · MySQL', 'PHP · JavaScript · MySQL')],
                ['label' => $b('Status', 'وضعیت'), 'value' => $b('Open to small collaborations', 'آماده همکاری‌های کوچیک')],
            ],
        ],
        'projects' => [
            'key' => 'projects',
            'type' => 'core',
            'enabled' => true,
            'order' => 2,
            'title' => $b('Projects', 'پروژه‌ها'),
            'nav' => $b('Projects', 'پروژه‌ها'),
            'eyebrow' => $b('Selected experiments', 'آزمایش‌های برگزیده'),
            'intro' => $b(
                "A few things I've built while learning. This very site is one of them.",
                'چند تا از چیزهایی که موقع یاد گرفتن ساختم. همین سایت خودش یکی از اون‌هاست.'
            ),
            'os_title' => $b('WebMirza OS', 'WebMirza OS'),
        ],
        'skills' => [
            'key' => 'skills',
            'type' => 'core',
            'enabled' => true,
            'order' => 3,
            'title' => $b('Skills & AI lab', 'مهارت‌ها و آزمایشگاه هوش مصنوعی'),
            'nav' => $b('Skills & AI', 'مهارت‌ها و هوش مصنوعی'),
            'eyebrow' => $b('Tools, toys and things in progress', 'ابزارها، اسباب‌بازی‌ها و کارهای در جریان'),
            'intro' => $b(
                "What I use to build for the web — and what I'm currently teaching myself.",
                'چیزهایی که برای ساختن وب استفاده می‌کنم — و چیزهایی که این روزها خودم دارم یاد می‌گیرم.'
            ),
            'groups' => [
                ['name' => $b('Web foundations', 'پایه‌های وب'), 'tags' => ['HTML5', 'CSS3', 'JavaScript (ES2020+)', 'Responsive design', 'Accessibility']],
                ['name' => $b('Backend & data', 'بک‌اند و داده'), 'tags' => ['PHP 8', 'MySQL / SQL', 'REST-ish APIs', 'Security basics']],
                ['name' => $b('Creative web', 'وب خلاق'), 'tags' => ['Three.js', 'GSAP', 'Canvas', 'Blender basics']],
                ['name' => $b('Toolbox', 'جعبه‌ابزار'), 'tags' => ['Git & GitHub', 'VS Code', 'Figma', 'Linux basics']],
            ],
            'learning' => [
                [
                    'title' => $b('Machine learning foundations', 'مبانی یادگیری ماشین'),
                    'note' => $b('Starting with the maths and the why, not just the libraries.', 'شروع از ریاضیات و «چرا»ها، نه فقط کتابخانه‌ها.'),
                ],
                [
                    'title' => $b('Python for AI', 'پایتون برای هوش مصنوعی'),
                    'note' => $b('Small scripts, notebooks, and a lot of print statements.', 'اسکریپت‌های کوچیک، نوت‌بوک و کلی دستور print.'),
                ],
                [
                    'title' => $b('Prompting & LLM apps', 'پرامپت‌نویسی و اپ‌های LLM'),
                    'note' => $b('Exploring how little AI features can make everyday tools kinder.', 'دنبال اینم که چطور قابلیت‌های کوچیک هوش مصنوعی ابزارهای روزمره رو مهربون‌تر می‌کنن.'),
                ],
                [
                    'title' => $b('Algorithms, slowly', 'الگوریتم‌ها، آروم‌آروم'),
                    'note' => $b('Because good magic tricks still need fundamentals.', 'چون ترفندهای جادویی خوب هم پایه و اساس می‌خوان.'),
                ],
            ],
        ],
        'journey' => [
            'key' => 'journey',
            'type' => 'core',
            'enabled' => true,
            'order' => 4,
            'title' => $b('Journey', 'مسیر'),
            'nav' => $b('Journey', 'مسیر'),
            'eyebrow' => $b('A few pins on the map', 'چند تا سنجاق روی نقشه'),
            'intro' => $b(
                'Not a straight line — more like a trail of breadcrumbs.',
                'یه خط صاف نیست — بیشتر شبیه ردی از خرده‌های نونه.'
            ),
            'items' => [
                [
                    'period' => $b('2026 — Now', '۲۰۲۶ — اکنون'),
                    'kind' => 'learning',
                    'title' => $b('Teaching myself AI', 'یادگیری خودآموز هوش مصنوعی'),
                    'place' => $b('Courses, notebooks & side quests', 'دوره‌ها، نوت‌بوک‌ها و ماجراهای جانبی'),
                    'description' => $b(
                        'Building small experiments while learning the foundations of machine learning and LLM-powered apps.',
                        'ساختن آزمایش‌های کوچیک هم‌زمان با یادگیری مبانی یادگیری ماشین و اپ‌های مبتنی بر LLM.'
                    ),
                ],
                [
                    'period' => $b('2025 — Now', '۲۰۲۵ — اکنون'),
                    'kind' => 'work',
                    'title' => $b('Building for the web', 'ساختن برای وب'),
                    'place' => $b('Personal projects & small gigs', 'پروژه‌های شخصی و کارهای کوچیک'),
                    'description' => $b(
                        'Turning ideas into small, thoughtful websites and tools — including this one.',
                        'تبدیل ایده‌ها به سایت‌ها و ابزارهای کوچیک و فکرشده — همین سایت هم یکیشونه.'
                    ),
                ],
                [
                    'period' => $b('2024 — Now', '۲۰۲۴ — اکنون'),
                    'kind' => 'education',
                    'title' => $b('Student life', 'زندگی دانشجویی'),
                    'place' => $b('University', 'دانشگاه'),
                    'description' => $b(
                        'Studying the fundamentals, asking too many questions, and spending long evenings in the lab.',
                        'درس خوندن مبانی، زیاد سؤال پرسیدن و گذروندن شب‌های طولانی توی آزمایشگاه.'
                    ),
                ],
                [
                    'period' => $b('2024', '۲۰۲۴'),
                    'kind' => 'milestone',
                    'title' => $b('My first line of code that did something', 'اولین خط کدی که یه کاری کرد'),
                    'place' => $b('A very confused HTML file', 'یه فایل HTML خیلی گیج'),
                    'description' => $b(
                        "A tiny button, a big feeling. I've been building ever since.",
                        'یه دکمه‌ی کوچیک، یه حس بزرگ. از اون موقع تا حالا دارم می‌سازم.'
                    ),
                ],
            ],
        ],
        'contact' => [
            'key' => 'contact',
            'type' => 'core',
            'enabled' => true,
            'order' => 5,
            'title' => $b('Say hello', 'سلام بگو'),
            'nav' => $b('Contact', 'ارتباط'),
            'eyebrow' => $b('Pigeon post, but faster', 'پست کبوتری، ولی سریع‌تر'),
            'intro' => $b(
                'Have a project idea, a question, or just want to talk about the web and AI? My inbox is open.',
                'یه ایده پروژه داری، سؤالی داری، یا فقط دلت می‌خواد درباره وب و هوش مصنوعی حرف بزنیم؟ صندوق پیامم بازه.'
            ),
            'email' => 'hello@webmirza.dev',
            'form_enabled' => true,
            'note' => $b('I usually reply within a couple of days.', 'معمولاً ظرف یکی دو روز جواب می‌دم.'),
            'socials' => [
                ['label' => 'GitHub', 'url' => 'https://github.com/webmirza', 'icon' => 'github'],
                ['label' => 'LinkedIn', 'url' => 'https://www.linkedin.com/in/webmirza', 'icon' => 'linkedin'],
                ['label' => 'Telegram', 'url' => 'https://t.me/webmirza', 'icon' => 'send'],
            ],
        ],
    ],
    'custom_sections' => [
        [
            'id' => 'custom-field-notes',
            'type' => 'cards',
            'enabled' => true,
            'order' => 1,
            'title' => $b('Field notes', 'یادداشت‌های میدانی'),
            'nav' => $b('Notes', 'یادداشت‌ها'),
            'eyebrow' => $b('From the notebook', 'از لابه‌لای دفترچه'),
            'intro' => $b(
                'Half-formed thoughts and small discoveries from the workshop.',
                'فکرهای نیمه‌جویده و کشف‌های کوچیک کارگاه.'
            ),
            'body' => $b('', ''),
            'items' => [
                [
                    'title' => $b('Learning in public', 'یادگیری جلوی چشم همه'),
                    'subtitle' => $b('', ''),
                    'body' => $b(
                        "I'm keeping notes as I learn AI. Some posts will be wrong a month later — that's part of the deal.",
                        'وقتی هوش مصنوعی یاد می‌گیرم، یادداشت‌هام رو هم می‌نویسم. بعضی‌شون یه ماه بعد اشتباه از آب درمیان — و این بخشی از ماجراست.'
                    ),
                    'url' => '',
                ],
                [
                    'title' => $b('This site is an experiment', 'این سایت خودش یه آزمایشه'),
                    'subtitle' => $b('', ''),
                    'body' => $b(
                        'The island, the room and the tiny operating system are all one big excuse to practice creative coding.',
                        'جزیره، اتاق و سیستم‌عامل کوچیک، همشون یه بهانه‌ی بزرگ برای تمرین کدنویسی خلاقانه‌ان.'
                    ),
                    'url' => '',
                ],
                [
                    'title' => $b('Open to small collaborations', 'آماده همکاری‌های کوچیک'),
                    'subtitle' => $b('', ''),
                    'body' => $b(
                        'If you have a fun web idea and need another pair of hands, send a pigeon.',
                        'اگه یه ایده‌ی باحال وب داری و یه جفت دست دیگه لازم داری، یه کبوتر بفرست.'
                    ),
                    'url' => '',
                ],
            ],
        ],
    ],
    'projects' => [
        [
            'id' => 'prj-little-universe',
            'slug' => 'little-universe',
            'title' => $b('Little Universe', 'دنیای کوچک'),
            'summary' => $b(
                'This portfolio — a hand-built mini universe of islands, rooms and tiny interactions.',
                'همین نمونه‌کار — یه دنیای کوچیک دست‌ساز از جزیره‌ها، اتاق‌ها و تعامل‌های ریز.'
            ),
            'description' => $b(
                "Little Universe is my personal corner of the internet: a floating island, a cosy workshop, and a small operating system for browsing projects.\n\nThe scene is built directly with Three.js and lives on top of a plain PHP + MySQL backend. Every word, project and colour can be managed from a custom admin panel, so the world can keep growing without touching the code.\n\nEverything is designed to stay light: no heavy models, no game engine, just a handful of well-behaved polygons and rather a lot of love.",
                "دنیای کوچک، گوشه‌ی شخصی من توی اینترنته: یه جزیره شناور، یه کارگاه دنج و یه سیستم‌عامل کوچیک برای دیدن پروژه‌ها.\n\nصحنه مستقیم با Three.js ساخته شده و روی یه بک‌اند ساده‌ی PHP و MySQL اجرا می‌شه. هر متن، پروژه و رنگی از پنل مدیریت اختصاصی قابل تغییره، برای همین این دنیا بدون دست زدن به کد هم می‌تونه بزرگ‌تر بشه.\n\nهمه‌چیز طوری طراحی شده که سبک بمونه: بدون مدل‌های سنگین، بدون موتور بازی؛ فقط یه مشت چندضلعی خوش‌رفتار و کلی عشق."
            ),
            'folder' => 'web',
            'status' => 'live',
            'year' => '2026',
            'tech' => ['PHP 8', 'MySQL', 'Three.js', 'GSAP'],
            'cover' => '/assets/img/projects/little-universe.svg',
            'demo_url' => '/',
            'github_url' => '',
            'featured' => true,
            'visible' => true,
            'sort' => 1,
        ],
        [
            'id' => 'prj-study-buddy-ai',
            'slug' => 'study-buddy-ai',
            'title' => $b('Study Buddy AI', 'هم‌درس هوش مصنوعی'),
            'summary' => $b(
                'A little AI study companion that turns messy notes into friendly flashcards.',
                'یه همراه درس‌خوانی کوچیک که یادداشت‌های شلخته رو به فلش‌کارت‌های خوش‌رفتار تبدیل می‌کنه.'
            ),
            'description' => $b(
                "Study Buddy AI is an experiment in making studying feel a little less lonely. Paste in a pile of notes and it gently turns them into short questions, flashcards and mini quizzes.\n\nThe project is still growing. Right now I'm playing with prompt design, simple spaced-repetition logic and a calm interface that doesn't shout at you.\n\nIt is equal parts study tool and excuse to learn how LLM-powered apps are put together.",
                "هم‌درس هوش مصنوعی یه آزمایش برای اینه که درس خوندن یه کم کمتر تنهایی حس بده. یه مشت یادداشت رو می‌دی و اون آروم‌آروم تبدیلشون می‌کنه به سؤال‌های کوتاه، فلش‌کارت و آزمون‌های کوچیک.\n\nاین پروژه هنوز در حال رشده. این روزها دارم روی طراحی پرامپت، یه منطق ساده برای مرور فاصله‌دار و یه رابط آروم که داد نمی‌زنه کار می‌کنم.\n\nنصفش ابزار درسه، نصفش بهانه‌ای برای یاد گرفتن اینکه اپ‌های مبتنی بر LLM چطور سر هم می‌شن."
            ),
            'folder' => 'ai',
            'status' => 'wip',
            'year' => '2026',
            'tech' => ['JavaScript', 'Python', 'LLM APIs'],
            'cover' => '/assets/img/projects/study-buddy.svg',
            'demo_url' => '',
            'github_url' => '',
            'featured' => true,
            'visible' => true,
            'sort' => 2,
        ],
        [
            'id' => 'prj-pocket-toolbox',
            'slug' => 'pocket-toolbox',
            'title' => $b('Pocket Toolbox', 'جعبه‌ابزار جیبی'),
            'summary' => $b(
                'Tiny browser tools for everyday fiddling: colour palettes, a JSON prettifier and a pomodoro timer.',
                'ابزارهای کوچیک مرورگر برای کارهای روزمره: پالت رنگ، مرتب‌کننده JSON و تایمر پومودورو.'
            ),
            'description' => $b(
                "Pocket Toolbox is a collection of small utilities that I kept needing and could never find in one place. It started with a colour contrast checker and quietly grew a few drawers.\n\nEverything runs in the browser, saves your last settings locally, and is built to be quick to open and quick to forget about.",
                "جعبه‌ابزار جیبی مجموعه‌ای از ابزارهای کوچیکه که همیشه لازمشون داشتم و هیچ‌وقت یه‌جا پیدا نمی‌کردم. با یه بررسی‌کننده‌ی کنتراست رنگ شروع شد و آروم‌آروم چند تا کشوی دیگه هم بهش اضافه شد.\n\nهمه‌چیز توی مرورگر اجرا می‌شه، آخرین تنظیماتت رو لوکال نگه می‌داره و طوری ساخته شده که سریع باز بشه و سریع هم فراموشش کنی."
            ),
            'folder' => 'web',
            'status' => 'live',
            'year' => '2025',
            'tech' => ['JavaScript', 'CSS', 'LocalStorage'],
            'cover' => '/assets/img/projects/pocket-toolbox.svg',
            'demo_url' => '',
            'github_url' => '',
            'featured' => false,
            'visible' => true,
            'sort' => 3,
        ],
        [
            'id' => 'prj-first-ai-notes',
            'slug' => 'first-ai-notes',
            'title' => $b('First AI Notes', 'اولین یادداشت‌های هوش مصنوعی'),
            'summary' => $b(
                'My learning log for AI: small notebooks, silly mistakes and slow aha-moments.',
                'دفتر یادگیری هوش مصنوعی: نوت‌بوک‌های کوچیک، اشتباه‌های بامزه و لحظه‌های آرومِ «آها!».'
            ),
            'description' => $b(
                "A public-ish notebook where I collect what I learn about AI: linear algebra intuitions, first neural networks, prompt experiments and the occasional dead end.\n\nIt isn't a polished product. It is a place to think out loud and keep track of how the picture slowly becomes clearer.",
                "یه دفترچه‌ی نیمه‌عمومی که توش چیزهایی که درباره هوش مصنوعی یاد می‌گیرم رو جمع می‌کنم: شهودهای جبر خطی، اولین شبکه‌های عصبی، آزمایش‌های پرامپت و گاهی هم یه بن‌بست تمام‌عیار.\n\nاین یه محصول پولیش‌شده نیست. جاییه برای بلند فکر کردن و دیدن اینکه تصویر چطور آروم‌آروم واضح‌تر می‌شه."
            ),
            'folder' => 'experiments',
            'status' => 'wip',
            'year' => '2026',
            'tech' => ['Python', 'NumPy', 'Jupyter'],
            'cover' => '/assets/img/projects/first-ai-notes.svg',
            'demo_url' => '',
            'github_url' => '',
            'featured' => false,
            'visible' => true,
            'sort' => 4,
        ],
        [
            'id' => 'prj-hello-world-2023',
            'slug' => 'hello-world-2023',
            'title' => $b('My First Portfolio', 'اولین نمونه‌کارم'),
            'summary' => $b(
                'A 2023 static HTML portfolio. Kept in the drawer for nostalgia.',
                'یه نمونه‌کار استاتیک HTML از ۲۰۲۳. برای دلتنگی توی کشو نگهش داشتم.'
            ),
            'description' => $b(
                "Three HTML files, one stylesheet, zero responsive breakpoints. It had a marquee tag, a visitor counter, and a photo of a cat that wasn't even mine.\n\nI keep it in the archive because progress is easier to notice when you can look back at where you started.",
                "سه فایل HTML، یه استایل‌شیت، صفر بریک‌پوینت ریسپانسیو. یه تگ marquee داشت، یه شمارنده بازدید و عکس یه گربه که حتی مال خودم نبود.\n\nنگهش داشتم توی بایگانی چون وقتی می‌تونی برگردی و از کجا شروع کردی رو ببینی، تشخیص پیشرفت راحت‌تره."
            ),
            'folder' => 'experiments',
            'status' => 'archived',
            'year' => '2023',
            'tech' => ['HTML', 'CSS', 'Nostalgia'],
            'cover' => '/assets/img/projects/first-portfolio.svg',
            'demo_url' => '',
            'github_url' => '',
            'featured' => false,
            'visible' => true,
            'sort' => 5,
        ],
    ],
];
