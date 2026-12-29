/* =====================================================================
   ملف المحتوى — هون بتعبّي كل أعمالك ومعلوماتك.
   - أي نص ممكن يكون "كلام" عادي، أو {ar:'عربي', en:'English'} إذا بدك الموقع بلغتين.
   - الصور: حط الصورة بالمسار المكتوب (مثلًا assets/social/brand-1/01.webp).
     إذا الصورة مش موجودة، الموقع بيعرض مربع مكانها مكتوب عليه شو لازم ينحط.
   - بتقدر تزيد أو تشيل أي عنصر من أي قائمة [ ... ] والموقع بيرتّب حاله.
   ===================================================================== */
window.SITE = {

  /* ---------- معلوماتك ---------- */
  name:  { ar: 'وليد الجيلاني', en: 'Waleed Al-Jilani' },
  role:  { ar: 'مصمم جرافيك أول', en: 'Senior Graphic Designer' },
  email: 'waleedaljilani5@gmail.com',
  phone: '+962790847787',             // واتساب واتصال
  year:  2026,

  /* ---------- فتحة الموقع (بتطلع مرة وحدة كل زيارة) ---------- */
  intro: {
    enabled: true,                     // false = بدون فتحة
    duration: 4,                       // مدة الفتحة بالثواني
    sound: false                       // بدون أصوات
  },

  /* ---------- الواجهة ---------- */
  hero: {
    word:   'Portfolio',               // الكلمة الكبيرة
    script: 'Waleed',                  // الكلمة بخط اليد فوقها
    scriptImg: 'assets/waleed-sign.webp', // توقيعك كصورة (إذا ما في صورة بينكتب script بخط يد)
    tag1:   'Senior Graphic',          // السطر الصغير (أبيض)
    tag2:   'Designer',                // السطر الصغير (أحمر)
    sub: { ar: 'مصمم جرافيك بحوّل الأفكار لهويات بصرية، سوشال ميديا، وفيديو بالذكاء الاصطناعي، كلها بمكان واحد',
           en: 'A graphic designer turning ideas into identities, social media and AI video — all in one place' },
    photo: 'assets/me.webp',           // صورتك بخلفية شفافة
    mark: 'assets/mark.webp',         // اللوغو الشخصي (أبيض) — بالشريط فوق والقائمة
    logo: 'assets/logo.webp',          // اللوغو محفوظ هون لنستخدمه لاحقًا (مش ظاهر حاليًا)
    headY: 0.24,
    ringR: 0.32,                       // حجم الحلقة نسبةً للصورة                       // ارتفاع الحلقة على الصورة (0 = فوق، 1 = تحت) — عدّله إذا بدك الحلقة أعلى أو أوطى
    reel: '#reel',                    // زر "شاهد الشوريل" وين بيودي
    reelVideo: 'assets/showreel.mp4', reelPreview: 'assets/showreel-preview.mp4', reelPoster: 'assets/showreel.webp',   // فيديو الشوريل
    badge: 'GRAPHIC DESIGNER • VISUAL STORIES •',
    /* لما تنزل من الواجهة: صورتك بتضل ثابتة والكلام بيطلع فوقها */
    scroll: {
      eyebrow: { ar: 'فلسفتي', en: 'My approach' },
      lines:   { ar: ['تصميم يلفت', 'هوية تُرسّخ', 'أثر يدوم'], en: ['Design that stands out', 'Identity that sticks', 'Impact that lasts'] },
      sections: []   // بطاقات الخدمات حوالين الصورة: فاضية = بدون بطاقات
    },
    noteLeft:  { title: { ar: 'من الفكرة<br>للهوية الكاملة', en: 'From idea<br>to full identity' }, text: { ar: 'شعار، ألوان،<br>وتطبيقات', en: 'Logo, colour<br>and applications' } },
    noteRight: { title: { ar: 'متاح لمشاريع<br>جديدة', en: 'Available for<br>new projects' }, text: { ar: 'عمّان، الأردن<br>متاح لمشاريع جديدة', en: 'Amman, Jordan<br>Available for new projects' } },
    motto: { ar: 'فكرة أوضح<br>تصميم أجمل', en: 'Clearer idea<br>Better design' },
    proof: { ar: 'اسحب الحلقة<br>ولفّ الأعمال حوالين الصورة', en: 'Drag the ring<br>to spin the work around' },
    /* البطاقات اللي بتلف حوالين راسك: بطاقة كلام {section,title,text} أو بطاقة صورة {img} */
    cardRatio: 1.25,                   // نسبة البطاقات اللي بتلف: 1.25 = طولية 4:5
    orbit: [
      { video: 'assets/orbit/v1.mp4', poster: 'assets/orbit/v1.webp', section: 'video' },
      { img: 'assets/orbit/i1.webp', section: 'social' },
      { video: 'assets/orbit/v2.mp4', poster: 'assets/orbit/v2.webp', section: 'video' },
      { img: 'assets/orbit/i2.webp', section: 'identity' },
      { video: 'assets/orbit/v3.mp4', poster: 'assets/orbit/v3.webp', section: 'motion' },
      { img: 'assets/orbit/i3.webp', section: 'identity' }
    ]
  },

  /* ---------- عنّي ---------- */
  about: {
    /* الجملة الكبيرة اللي كلماتها بتضوي وانت نازل */
    manifesto: { ar: 'أصمّم الهويات البصرية والحملات الإعلانية وأصنع المحتوى المرئي، لكن التصميم بالنسبة إلي مش مجرد تنفيذ فكرة، بل فهمها وتطويرها وتحويلها إلى تجربة بصرية لها معنى وهدف. أؤمن أن كل تفصيل يصنع فرقاً، وأن التصميم الناجح لا يكتفي بجذب الانتباه، بل يترك أثراً.',
                 en: 'I design visual identities and advertising campaigns and create visual content — but to me, design is never just executing an idea. It is understanding it, developing it and turning it into a visual experience with meaning and purpose. I believe every detail makes a difference, and that great design does not stop at catching the eye — it leaves a mark.' },
    /* النبذة: <br><br> = فقرة جديدة */
    text: { ar: 'مصمم جرافيك متخصص في بناء الهويات البصرية والحملات الإعلانية، والموشن جرافيك وصناعة الفيديوهات بالذكاء الاصطناعي. أجمع بين الإبداع والفكر التسويقي لتقديم حلول بصرية مبتكرة ومؤثرة.<br><br>أحوّل الأفكار إلى تجارب بصرية متكاملة تجمع بين التصميم والحركة والتقنيات الحديثة، بهوية واضحة ورسالة تترك أثراً.',
            en: 'A graphic designer specialising in visual identities, advertising campaigns, motion graphics and AI-generated video. I combine creativity with marketing thinking to deliver innovative, effective visual solutions.<br><br>I turn ideas into complete visual experiences that bring together design, motion and modern technology — with a clear identity and a message that leaves a mark.' },
    signature: 'Waleed',
    location: { ar: 'عمّان، الأردن', en: 'Amman, Jordan' },
    languages: [{ ar: 'عربي', en: 'Arabic' }, { ar: 'إنجليزي', en: 'English' }],
    years: 5,                                   // سنوات الخبرة
    projects: 57,                               // عدد المشاريع
    clients: 19,                                // عدد العملاء والعلامات
    disciplines: 5,                             // عدد التخصصات
    cv: 'assets/cv.pdf',
    skills: [
      { ar: 'هوية بصرية', en: 'Visual identity' }, { ar: 'حملات إعلانية', en: 'Ad campaigns' },
      { ar: 'سوشال ميديا', en: 'Social media' }, { ar: 'موشن جرافيك', en: 'Motion graphics' },
      { ar: 'فيديو بالذكاء الاصطناعي', en: 'AI video' }, { ar: 'تغليف', en: 'Packaging' },
      { ar: 'هندسة البرومبت', en: 'Prompt engineering' }, { ar: 'إخراج فني', en: 'Art direction' }
    ],
    /* البرامج: [اختصار، الاسم] — زيد أو شيل براحتك */
    tools: [['Ps','Photoshop'],['Ai','Illustrator'],['Ae','After Effects'],['Pr','Premiere'],['Mj','Midjourney'],['Rw','Runway'],['GPT','ChatGPT'],['Cl','Claude'],['AS','Google AI Studio']],
    /* المسيرة: الأحدث أول */
    timeline: [
      { yr: 'Now',             title: { ar: 'مؤسس ومدير إبداعي', en: 'Founder & Creative Lead' }, org: { ar: 'Nfinity — Branding & AI', en: 'Nfinity — Branding & AI' } },
      { yr: '06/2025 — 07/2026', title: { ar: 'مصمم جرافيك أول', en: 'Senior Graphic Designer' }, org: { ar: 'بانا للاستشارات الدوائية', en: 'Bana Pharmaceutical Consultancy' } },
      { yr: '02/2024 — 03/2025', title: { ar: 'مصمم جرافيك', en: 'Graphic Designer' }, org: { ar: 'Blue Lens — الكويت', en: 'Blue Lens — Kuwait' } },
      { yr: '2021 — Now',      title: { ar: 'مصمم جرافيك مستقل', en: 'Freelance Graphic Designer' }, org: { ar: 'هويات، حملات، سوشال، موشن وفيديو AI', en: 'Identities, campaigns, social, motion & AI video' } },
      { yr: '2018 — 2021',     title: { ar: 'قبل التصميم: خدمة العملاء', en: 'Before design: customer care' }, org: { ar: 'Aramex · Futuretec', en: 'Aramex · Futuretec' }, small: true }
    ],
    /* الدراسة والدورات */
    education: [
      { yr: 'Now',  title: { ar: 'الاحترافية في الموشن جرافيك', en: 'Professional Motion Graphics' }, org: { ar: 'علي سكجها', en: 'Ali Sakkijha' }, link: 'https://www.instagram.com/sakkijhaorb', now: true },
      { yr: '',     title: { ar: 'فوتوشوب، إليستريتر، أفتر إفكتس، بريمير', en: 'Photoshop, Illustrator, After Effects, Premiere' }, org: { ar: 'سعيد الكرمي', en: 'Saeed Al-Karmi' }, link: 'https://www.instagram.com/saeedalkarmi' },
      { yr: '',     title: { ar: 'أساسيات التصميم الجرافيكي', en: 'Graphic design fundamentals' }, org: { ar: 'مؤسسة الزكاة الأمريكية', en: 'American Zakat Foundation' } },
      { yr: '2017', title: { ar: 'بكالوريوس إدارة فنادق', en: "Bachelor's in Hotel Management" }, org: { ar: 'الجامعة الهاشمية', en: 'The Hashemite University' } }
    ]
  },

  /* ---------- تواصل ---------- */
  links: [
    { name: 'Instagram', url: 'https://www.instagram.com/waleed_al_jilani' },
    { name: 'Behance',   url: 'https://www.behance.net/WaleedGFXDesign' },
    { name: 'LinkedIn',  url: 'https://www.linkedin.com/in/waleed-aljilani-7175b6452' }
  ],

  /* =================================================================
     الأقسام — ترتيبها هون هو ترتيبها بالموقع.
     type بيحدد شكل الصفحة: social | identity | video | layout | characters | drawing | prompt
     ================================================================= */
  sections: [

    /* ---------- 01 سوشال ميديا ---------- */
    {
      id: 'social', type: 'social', color: '#ff4f8b', icon: 'phone',
      nav: { ar: 'سوشال ميديا', en: 'Social' },       // الاسم المختصر بالشريط فوق
      title: { ar: 'سوشال ميديا', en: 'Social media' },
      lead:  { ar: 'تصاميم بتوقّف المتصفّح، وبتعرّف بالعلامة من أول نظرة', en: 'Designs that stop the scroll' },
      focus: { ar: 'كل علامة إلها هويتها', en: 'Every brand its own voice' },
      brands: [   // handle = اليوزر نيم · logoBg = خلفية اللوغو بالدائرة ('cover' = اللوغو بيعبّي الدائرة)
        { name: 'Panthera Alba', handle: 'panthera.alba', industry: { ar: 'مجوهرات فاخرة', en: 'Luxury jewellery' }, logo: 'assets/social/panthera/logo.webp', logoBg: 'cover', images: ['assets/social/panthera/01.webp','assets/social/panthera/02.webp','assets/social/panthera/03.webp','assets/social/panthera/04.webp','assets/social/panthera/05.webp','assets/social/panthera/06.webp','assets/social/panthera/07.webp','assets/social/panthera/08.webp','assets/social/panthera/09.webp'] },
        { name: 'RAVV', handle: 'ravv.juice', industry: { ar: 'عصائر طبيعية', en: 'Fresh juices' }, logo: 'assets/social/raw/logo.webp', logoBg: '#ffffff', images: ['assets/social/raw/01.webp','assets/social/raw/02.webp','assets/social/raw/03.webp','assets/social/raw/04.webp','assets/social/raw/05.webp','assets/social/raw/06.webp','assets/social/raw/07.webp','assets/social/raw/08.webp','assets/social/raw/09.webp'] },
        { name: 'ألبان وأجبان كاميليا', handle: 'camelia.dairy', industry: { ar: 'ألبان وأجبان', en: 'Dairy & cheese' }, logo: 'assets/social/camelia/logo.webp', logoBg: '#ffffff', images: ['assets/social/camelia/01.webp','assets/social/camelia/02.webp','assets/social/camelia/03.webp','assets/social/camelia/04.webp','assets/social/camelia/05.webp','assets/social/camelia/06.webp','assets/social/camelia/07.webp','assets/social/camelia/08.webp','assets/social/camelia/09.webp'] },
        { name: 'Taj', handle: 'taj.clothing', industry: { ar: 'ملابس', en: 'Fashion' }, logo: 'assets/social/taj/logo.webp', logoBg: '#0f1d20', images: ['assets/social/taj/01.webp','assets/social/taj/02.webp','assets/social/taj/03.webp','assets/social/taj/04.webp','assets/social/taj/05.webp','assets/social/taj/06.webp'] },
        { name: 'رمال تورز', handle: 'rimal.tours', industry: { ar: 'سياحة وسفر', en: 'Travel & tourism' }, logo: 'assets/social/remal/logo.webp', logoBg: '#ffffff', images: ['assets/social/remal/01.webp','assets/social/remal/02.webp','assets/social/remal/03.webp','assets/social/remal/04.webp','assets/social/remal/05.webp','assets/social/remal/06.webp'] },
        { name: 'Trunks Games', handle: 'trunks.games', industry: { ar: 'ألعاب وجيمنج', en: 'Gaming' }, logo: 'assets/social/trunks/logo.webp', logoBg: '#0d0d0f', images: ['assets/social/trunks/01.webp','assets/social/trunks/02.webp','assets/social/trunks/03.webp','assets/social/trunks/04.webp','assets/social/trunks/05.webp','assets/social/trunks/06.webp'] },
        { name: 'Nfinity', handle: 'nfinity', industry: { ar: 'Branding & AI', en: 'Branding & AI' }, logo: 'assets/social/nfinity/logo.webp', logoBg: 'cover', images: ['assets/social/nfinity/01.webp','assets/social/nfinity/02.webp','assets/social/nfinity/03.webp','assets/social/nfinity/04.webp','assets/social/nfinity/05.webp','assets/social/nfinity/06.webp','assets/social/nfinity/07.webp','assets/social/nfinity/08.webp','assets/social/nfinity/09.webp'] }
      ]
    },

    /* ---------- 02 هويات بصرية ---------- */
    {
      id: 'identity', type: 'identity', color: '#6f5cff', icon: 'pen',
      nav: { ar: 'هويات', en: 'Identity' },       // الاسم المختصر بالشريط فوق
      title: { ar: 'هويات بصرية', en: 'Visual identity' },
      lead:  { ar: 'من الفكرة لدليل الهوية الكامل', en: 'From idea to brand guidelines' },
      focus: { ar: 'من الفكرة لدليل الهوية', en: 'Idea to guidelines' },
      /* كل هوية = مجلد. pages = أرقام الصور جوّا assets/identity/<id>/ بالترتيب */
      projects: [
        { id: 'safriyeh', name: 'Safriyeh', sector: { ar: 'مجوهرات', en: 'Jewellery' }, color: '#13248a', layout: 'ver',   // layout: car = كاروسيل جنب بعض · ver = صفحات فوق بعض
          intro: { ar: 'هوية فاخرة مستوحاة من التراث', en: 'A luxury identity inspired by heritage' },
          colors: ['#0e1f86', '#070d3a', '#eceae4', '#d49b3a'], links: { behance: 'https://www.behance.net/gallery/212678055/SAFRIYEH-Jewelry-Brand-identity', instagram: 'https://www.instagram.com/reel/DIrH8U7gyAR/' },
          logo: 'assets/identity/safriyeh/mark.webp', cover: 'assets/identity/safriyeh/cover.webp',
          pages: ['01','02','03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24','25'] },
        { id: 'fusion', name: 'Fusion Sushi', sector: { ar: 'مطعم سوشي', en: 'Sushi restaurant' }, color: '#9e2a26', layout: 'ver',   // layout: car = كاروسيل جنب بعض · ver = صفحات فوق بعض
          intro: { ar: 'مطعم ياباني بهوية مستوحاة من التراث العربي', en: 'A Japanese restaurant with an identity inspired by Arab heritage' },
          colors: ['#b3261e', '#ede3cf', '#1a1a1a', '#8c6a57'], links: { behance: 'https://www.behance.net/gallery/243330581/Fusion-sushi', instagram: 'https://www.instagram.com/p/DUeafjSDPNl/' },
          logo: 'assets/identity/fusion/mark.webp', cover: 'assets/identity/fusion/cover.webp',
          pages: ['01','02','03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24','25','26','27','28'] },
        { id: 'abaq', name: 'Abaq Al-Rasha', sector: { ar: 'شموع', en: 'Candles' }, color: '#b8875e', layout: 'car',   // layout: car = كاروسيل جنب بعض · ver = صفحات فوق بعض
          intro: { ar: 'هوية فاخرة مستوحاة من التراث', en: 'A luxury identity inspired by heritage' },
          colors: ['#c1916a', '#5b463a', '#e4dfd2', '#2a211b'], links: { instagram: 'https://www.instagram.com/p/DOeKtFCDCyK/' },
          logo: 'assets/identity/abaq/mark.webp', cover: 'assets/identity/abaq/cover.webp',
          pages: ['01','02','03','04','05','06','07','08'] },
        { id: 'greenlo', name: 'Greenlo', sector: { ar: 'مأكولات صحية', en: 'Healthy food' }, color: '#1f6b33', layout: 'car',   // layout: car = كاروسيل جنب بعض · ver = صفحات فوق بعض
          intro: { ar: 'هوية مستوحاة من الصحة والرياضة', en: 'An identity inspired by health and sport' },
          colors: ['#1f6b33', '#f39a1d', '#f1f0e6', '#a8926b'], links: { instagram: 'https://www.instagram.com/p/DT0FoMPDMw9/' },
          logo: 'assets/identity/greenlo/mark.webp', cover: 'assets/identity/greenlo/cover.webp',
          pages: ['01','02','03','04','05','06','07','08','09','10'] },
        { id: 'elayan', name: 'Elayan Group', sector: { ar: 'تصميم داخلي', en: 'Interior design' }, color: '#0f4a3a', layout: 'ver',   // layout: car = كاروسيل جنب بعض · ver = صفحات فوق بعض
          intro: { ar: 'مزيج بين التراث العربي والإبداع', en: 'A blend of Arab heritage and creativity' },
          colors: ['#004d40', '#1b221d', '#eaeae9', '#5d7c6f'], links: {  },
          logo: 'assets/identity/elayan/mark.webp', cover: 'assets/identity/elayan/cover.webp',
          pages: ['01','02','03','04','05','06','07','08','09','10','11','12','13','14','15','16','17'] },
        { id: 'assembla', name: 'Assembla', sector: { ar: 'أمن سيبراني', en: 'Cyber security' }, color: '#2b2b35', layout: 'car',   // layout: car = كاروسيل جنب بعض · ver = صفحات فوق بعض
          intro: { ar: 'هوية مستوحاة من الإبداع', en: 'An identity inspired by creativity' },
          colors: ['#18181c', '#8f86c9', '#8a8a91', '#ffffff'], links: { instagram: 'https://www.instagram.com/p/DAgX8BOMNXX/' },
          logo: 'assets/identity/assembla/mark.webp', cover: 'assets/identity/assembla/cover.webp',
          pages: ['01','02','03','04','05','06','07','08','09'] },
        { id: 'terra', name: 'Terra Tours', sector: { ar: 'سياحة وسفر', en: 'Travel agency' }, color: '#1f3d30', layout: 'ver',   // layout: car = كاروسيل جنب بعض · ver = صفحات فوق بعض
          intro: { ar: 'هوية مستوحاة من طائر الصقر', en: 'An identity inspired by the falcon' },
          colors: ['#102e28', '#c9a24a', '#eeefef', '#525e5d'], links: {  },
          logo: 'assets/identity/terra/mark.webp', cover: 'assets/identity/terra/cover.webp',
          pages: ['01'] }
      ]
    },

    /* ---------- 03 فيديو بالذكاء الاصطناعي ---------- */
    {
      id: 'video', type: 'video', color: '#8b5cf6', icon: 'film',
      nav: { ar: 'فيديو AI', en: 'AI video' },       // الاسم المختصر بالشريط فوق
      title: { ar: 'فيديو بالذكاء الاصطناعي', en: 'AI video' },
      lead:  { ar: 'إخراج، اختيار، ومونتاج', en: 'Direction, selection, editing' },
      focus: { ar: 'إخراج، اختيار، مونتاج', en: 'Direct, select, edit' },
      videos: [   // ratio: 16:9 عرضي · 9:16 طولي
        { title: { ar: 'النشامى', en: 'Al-Nashama' }, ratio: '16:9', duration: '1:16',
          desc: { ar: 'فيديو تشويقي للمنتخب الأردني يمزج بين لقطات حقيقية من الملاعب ومشاهد مولّدة بالذكاء الاصطناعي، في قصة واحدة تشحن الحماس قبل المباراة.', en: 'A teaser for Jordan’s national football team that blends real match footage with AI-generated scenes into one story built to fire up the fans.' },
          src: 'assets/video/nashama.mp4', poster: 'assets/video/nashama.webp',
          pipeline: ['ChatGPT', 'Google Veo', 'After Effects'], instagram: 'https://www.instagram.com/reel/DZZ8VUnAzEl/' },
        { title: { ar: 'الملاح الصامت', en: 'The Silent Navigator' }, ratio: '9:16', duration: '1:26',
          desc: { ar: 'فيلم تثقيفي قصير عن طائر الحمام وقدرته المدهشة على إيجاد طريق العودة، بأسلوب بصري سينمائي وتعليق صوتي مولّد بالذكاء الاصطناعي.', en: 'A short educational film about the pigeon and its remarkable ability to find its way home, told with cinematic visuals and an AI-generated voice-over.' },
          src: 'assets/video/navigator.mp4', poster: 'assets/video/navigator.webp',
          pipeline: ['ChatGPT', 'Google Veo', 'Nabarati', 'After Effects'], instagram: 'https://www.instagram.com/reel/DWCm0-WDJWM/' },
        { title: { ar: 'الإدمان والصلاة', en: 'Addiction & Prayer' }, ratio: '16:9', duration: '1:24',
          desc: { ar: 'فيلم توعوي يرافق رحلة شاب من ظلمة الإدمان إلى نور الصلاة، برسالة إنسانية هادئة عن الحماية من الإدمان والتقرّب إلى الله.', en: 'An awareness film that follows a young man from the darkness of addiction to the light of prayer — a calm, human message about protection and faith.' },
          src: 'assets/video/addiction.mp4', poster: 'assets/video/addiction.webp',
          pipeline: ['ChatGPT', 'Google Veo', 'Nabarati', 'After Effects'], instagram: 'https://www.instagram.com/reel/DXDQozgDIjB/' },
        { title: { ar: 'بن غاطي', en: 'Binghatti' }, ratio: '9:16', duration: '1:17',
          desc: { ar: 'إعلان عقاري يستعرض المشروع من الواجهة حتى أدق تفاصيل الداخل، بإيقاع فاخر يبيع أسلوب الحياة قبل المساحة.', en: 'A real-estate ad that moves from the façade to the finest interior details, with a premium rhythm that sells the lifestyle before the square metres.' },
          src: 'assets/video/binghatti.mp4', poster: 'assets/video/binghatti.webp',
          pipeline: ['ChatGPT', 'Google Veo', 'Nabarati', 'After Effects'], instagram: 'https://www.instagram.com/reel/DVRy1KijCER/' },
        { title: { ar: 'السيارة الطائرة', en: 'The Flying Car' }, ratio: '9:16', duration: '0:14',
          desc: { ar: 'تصوّر سينمائي لسيارة تسلا الطائرة، يقدّم فكرة مستقبلية بأسلوب واقعي كأنها لقطة حقيقية.', en: 'A cinematic concept of Tesla’s flying car, presenting a future idea as if it were real footage.' },
          src: 'assets/video/spark.mp4', poster: 'assets/video/spark.webp',
          pipeline: ['ChatGPT', 'Seedance'], instagram: 'https://www.instagram.com/reel/Dejxb_EAQxT/' },
        { title: { ar: 'السبارك الطائفة', en: 'The Floating Spark' }, ratio: '16:9', duration: '0:14',
          desc: { ar: 'فيديو طريف يقلب ترند السيارات الفاخرة والسباقات رأساً على عقب، ويضع سيارة سبارك الصغيرة في دور البطولة، لأن الإبداع أحياناً يكفي.', en: 'A playful take that flips the luxury-car and racing trend on its head and makes a tiny Spark the hero — because sometimes creativity is enough.' },
          src: 'assets/video/flying.mp4', poster: 'assets/video/flying.webp',
          pipeline: ['ChatGPT', 'Google Veo', 'After Effects'], instagram: 'https://www.instagram.com/reel/DVrMOXvjNzA/' }
      ]
    },

    /* ---------- 04 موشن جرافيك ---------- */
    {
      id: 'motion', type: 'motion', color: '#f08a3c', icon: 'motion',
      nav: { ar: 'موشن', en: 'Motion' },       // الاسم المختصر بالشريط فوق
      title: { ar: 'موشن جرافيك', en: 'Motion graphics' },
      lead:  { ar: 'تصاميم بتتحرك وبتحكي القصة بثواني', en: 'Design that moves and tells the story in seconds' },
      focus: { ar: 'لوغو أنيميشن، إعلانات، وسوشال', en: 'Logo animation, ads, social' },
      /* format: '16:9' أو '9:16' أو '1:1' */
      videos: [
        { title: { ar: 'شكراً 2026 — أهلاً 2027', en: 'Thanks 2026 — Hello 2027' }, client: { ar: 'ملخص سنة من شغلي', en: 'My year in work' }, year: '2026', length: '0:14', format: '16:9', breakdown: { ar: "شكراً 2026 — أهلاً 2027\nالمدة   0:14  ·  16:9  ·  30fps\nالأدوات فيديو AI · Claude\n────────────────\nأنا على مكتبي بالليل،\nوشغل السنة كله طاير حواليّ بالغرفة:\nهويات، تغليف، حملات وفيديوهات.\nبتختفي وحدة وحدة، بتمدد،\nوبتتبدل السنة.\n\nالفكرة: السنة مش رقم،\nالسنة هي الشغل اللي ضل منها.", en: "Thanks 2026 — Hello 2027\nlength  0:14  ·  16:9  ·  30fps\ntools   AI video · Claude\n────────────────\nMe at my desk at night, with a year\nof work floating around the room:\nidentities, packaging, campaigns, films.\nThe pieces fade one by one, I stretch,\nand the year changes.\n\nIdea: a year is not a number —\nit is the work that stays from it." }, src: 'assets/motion/thanks-2026.mp4', poster: 'assets/motion/thanks-2026.webp', tools: ['AI Video', 'Claude'] },
        { title: { ar: 'هويتي — من الحبر للزجاج', en: 'My brand — ink to glass' }, client: { ar: 'لوغو أنيميشن ثلاثي الأبعاد', en: '3D logo reveal' }, year: '2026', length: '0:24', format: '9:16', breakdown: { ar: "من الحبر للزجاج — لوغو أنيميشن 3D\nالمدة   0:24  ·  9:16  ·  24fps\nالأدوات Blender · Claude\n────────────────\nاسمي بينكتب بالحبر على الورق،\nوالكاميرا بتغطس جوا الخط وبتطلع عليه\nزجاج أحمر، أسود لامع، أبيض وكروم،\nوبعدها بتمر على شغلي وبتدخل جواه.\n\nالفكرة: الخط العربي مش مسطّح،\nهو جسم إله وزن وضو وخامة.", en: "Ink to glass — 3D logo reveal\nlength  0:24  ·  9:16  ·  24fps\ntools   Blender · Claude\n────────────────\nMy name is written in ink on paper,\nthen the camera dives into the stroke\nand finds it in red glass, black lacquer,\nplaster and chrome, before flying\nthrough my own work.\n\nIdea: Arabic calligraphy is not flat —\nit has weight, light and material." }, src: 'assets/motion/brand-reveal.mp4', poster: 'assets/motion/brand-reveal.webp', tools: ['Blender', 'Claude'] },
        { title: { ar: 'Synaps — إطلاق المنتج', en: 'Synaps — Product launch' }, client: 'Synaps', year: '2025', length: '1:20', format: '16:9', breakdown: { ar: "فيلم إطلاق — Synaps\nالمدة   1:20  ·  16:9  ·  30fps\nالأدوات After Effects · Illustrator\n────────────────\nفيلم إطلاق لتطبيق Synaps للتصميم:\nواجهات تتحرك، أشكال ثلاثية الأبعاد لامعة،\nومونتاج سريع يقدّم المنتج خطوة بخطوة\nحتى لحظة «Ready to vibe-design».\n\nالفكرة: نخلي الواجهة نفسها تحكي القصة،\nكل انتقال بيكشف ميزة جديدة.", en: "Launch film — Synaps\nlength  1:20  ·  16:9  ·  30fps\ntools   After Effects · Illustrator\n────────────────\nA launch film for the Synaps design app:\nmoving UI, glossy 3D forms and a fast\nedit that walks through the product\nup to the “Ready to vibe-design” reveal.\n\nIdea: let the interface tell the story —\nevery transition unlocks a new feature." }, src: 'assets/motion/synaps.mp4', poster: 'assets/motion/synaps.webp', tools: ['After Effects'] },
        { title: { ar: 'الذكاء الاصطناعي', en: 'The AI era' }, client: { ar: 'تايبوغرافي متحرك', en: 'Kinetic typography' }, year: '2025', length: '1:03', format: '9:16', breakdown: { ar: "الذكاء الاصطناعي — تايبوغرافي متحرك\nالمدة   1:03  ·  9:16  ·  30fps\nالأدوات After Effects\n────────────────\nريل تايبوغرافي متحرك بيبلش بسؤال\n«Wanna hear something crazy?»\nوبيحكي عن 3 أنواع من الناس\nبعصر الذكاء الاصطناعي.\n\nالكلمة هي البطل: إيقاع، أحجام وقصّات\nمتزامنة مع الصوت.", en: "The AI era — kinetic typography\nlength  1:03  ·  9:16  ·  30fps\ntools   After Effects\n────────────────\nA kinetic-type reel that opens with\n“Wanna hear something crazy?” and\nwalks through three kinds of people\nin the age of AI.\n\nThe words are the hero: rhythm, scale\nand cuts locked to the voice-over." }, src: 'assets/motion/ai.mp4', poster: 'assets/motion/ai.webp', tools: ['After Effects'] },
        { title: { ar: 'Ready to Grow', en: 'Ready to Grow' }, client: { ar: 'فيديو تعريفي لمنتج', en: 'Product explainer' }, year: '2025', length: '0:47', format: '16:9', breakdown: { ar: "Ready to Grow — فيديو تعريفي\nالمدة   0:47  ·  16:9  ·  30fps\nالأدوات After Effects\n────────────────\nفيديو تعريفي لمنتج بدرجات الأخضر،\nعناصر بتنبت وبتتحرك بنعومة\nلحد الجملة «All crafted to move».\n\nالفكرة: حركة عضوية هادية\nبتعكس معنى النمو.", en: "Ready to Grow — product explainer\nlength  0:47  ·  16:9  ·  30fps\ntools   After Effects\n────────────────\nA product explainer in shades of green,\nshapes that sprout and move softly\nup to “All crafted to move”.\n\nIdea: calm, organic motion that\nechoes the meaning of growth." }, src: 'assets/motion/grow.mp4', poster: 'assets/motion/grow.webp', tools: ['After Effects'] },
        { title: { ar: 'رمال تورز', en: 'Rimal Tours' }, client: { ar: 'إعلان سوشال', en: 'Social ad' }, year: '2025', length: '0:25', format: '9:16', breakdown: { ar: "رمال تورز — إعلان سوشال\nالمدة   0:25  ·  9:16  ·  30fps\nالأدوات After Effects\n────────────────\nإعلان قصير لشركة رمال تورز للسياحة\nبيعرض الوجهات والعروض بإيقاع سريع\nمناسب للريلز والستوري.\n\nالفكرة: أول 3 ثواني توقّف السكرول،\nوالباقي يبيع الرحلة.", en: "Rimal Tours — social ad\nlength  0:25  ·  9:16  ·  30fps\ntools   After Effects\n────────────────\nA short ad for Rimal Tours that shows\ndestinations and offers at a quick pace,\nbuilt for reels and stories.\n\nIdea: the first 3 seconds stop the\nscroll, the rest sells the trip." }, src: 'assets/motion/rimal.mp4', poster: 'assets/motion/rimal.webp', tools: ['After Effects'] }
      ]
    },

    /* ---------- 05 تصاميم التغليف ---------- */
    {
      id: 'packaging', type: 'packaging', color: '#8a9a5b', icon: 'box',
      nav: { ar: 'تغليف', en: 'Packaging' },       // الاسم المختصر بالشريط فوق
      title: { ar: 'تصاميم التغليف', en: 'Packaging design' },
      lead:  { ar: 'علبة بتبيع المنتج قبل ما ينفتح', en: 'A box that sells the product before it is opened' },
      focus: { ar: 'علب، ملصقات، ومجسّمات', en: 'Boxes, labels, mockups' },
      projects: [
        { name: { ar: 'عبق الرشا', en: 'Abaq Al-Rasha' }, brand: { ar: 'عبق الرشا', en: 'Abaq Al-Rasha' }, product: { ar: 'شموع وعطور', en: 'Candles & fragrance' }, year: '',
          intro: { ar: 'علبة على شكل قوس تحتضن الشمعة والعطر، تكمّل هوية عبق الرشا الفاخرة المستوحاة من التراث، بتجربة فتح تليق بالمنتج.', en: 'An arch-shaped case that cradles the candle and the fragrance — an extension of Abaq Al-Rasha’s heritage-inspired luxury identity, with an unboxing worthy of the product.' },
          views: [
            { src: 'assets/packaging/abaq/v01.webp', o: [-4,0], ax: 'y', t: { ar: "الواجهة", en: "Front" }, d: { ar: "علبة على شكل قوس بلون الرمل، شعار عبق الرشا بالأبيض والبرتقالي ورسمة أغصان ناعمة بالزاوية.", en: "An arch-shaped case in sand, with the Abaq Al-Rasha mark in white and orange and a soft botanical sketch in the corner." } },
            { src: 'assets/packaging/abaq/v02.webp', o: [-10,-36], ax: 'y', t: { ar: "زاوية", en: "Three-quarter view" }, d: { ar: "الإطار الزيتي الجلدي بيحتضن الواجهة، والمقبض الحبلي بيخلي العلبة تنحمل زي الشنطة.", en: "An olive leather-look rim frames the front, and the rope handle lets the case be carried like a bag." } },
            { src: 'assets/packaging/abaq/v03.webp', o: [-8,68], ax: 'y', t: { ar: "الجانب", en: "Side" }, d: { ar: "جانب زيتي ناعم بنقشة الجلد، مع شريط المقبض اللي بيقفل العلبة.", en: "A smooth olive side with a leather grain, and the strap that closes the case." } },
            { src: 'assets/packaging/abaq/v04.webp', o: [-4,180], ax: 'y', t: { ar: "الخلف", en: "Back" }, d: { ar: "الخلف بالأسود مع شعار كبير ولسان برتقالي — وجه تاني للعلبة بنفس الهوية.", en: "The back flips to black with a large mark and an orange tab — a second face with the same identity." } },
            { src: 'assets/packaging/abaq/v05.webp', o: [-8,-68], ax: 'y', t: { ar: "الجانب الآخر", en: "Other side" }, d: { ar: "تناظر كامل بين الجهتين، والدرز الرفيع حول الحواف بيعطي إحساس الصناعة اليدوية.", en: "Full symmetry on both sides; the fine stitching along the edges feels handmade." } },
            { src: 'assets/packaging/abaq/v06.webp', o: [-82,0], ax: 'x', t: { ar: "من فوق", en: "Top" }, d: { ar: "من فوق بيبيّن الشكل البيضاوي والمقبض بالنص، والعلبة ثابتة وما بتنقلب.", en: "From above you see the oval footprint and the centred handle — stable and hard to tip." } },
            { src: 'assets/packaging/abaq/v07.webp', o: [82,0], ax: 'x', t: { ar: "القاعدة", en: "Base" }, d: { ar: "قاعدة مبطّنة بلون الرمل بتحمي السطح اللي بتنحط عليه العلبة.", en: "A padded sand-coloured base protects whatever surface the case sits on." } },
            { src: 'assets/packaging/abaq/v08.webp', o: [-55,-25], ax: 'x', t: { ar: "نايمة", en: "Laid down" }, d: { ar: "حتى وهي نايمة، الشعار والرسمة بيضلوا بطل التصميم.", en: "Even lying down, the mark and illustration stay the heroes of the design." } },
            { src: 'assets/packaging/abaq/v09.webp', ax: 'y', t: { ar: "الفتح", en: "Opening" }, d: { ar: "العلبة بتنفتح زي الكتاب على تجويف مبطّن مفصّل على قياس الشمعة.", en: "The case opens like a book onto a padded cavity cut to fit the candle." } },
            { src: 'assets/packaging/abaq/v10.webp', ax: 'y', t: { ar: "البطاقة", en: "The card" }, d: { ar: "بطاقة صغيرة بنفس رسمة الأغصان بتستنى بالقاعدة — لمسة شخصية للهدية.", en: "A small card with the same botanical sketch waits at the base — a personal touch for gifting." } },
            { src: 'assets/packaging/abaq/v11.webp', ax: 'y', t: { ar: "الشمعة", en: "The candle" }, d: { ar: "شمعة بكاسة عنبرية وغطا ذهبي، مثبّتة بمكانها بدون ما تتحرك.", en: "An amber-glass candle with a gold lid, held firmly in place." } },
            { src: 'assets/packaging/abaq/v12.webp', ax: 'y', t: { ar: "التجربة كاملة", en: "The full set" }, d: { ar: "الشمعة والغطا والبطاقة كل وحدة بمكانها: تجربة فتح متكاملة بتليق بالهدية.", en: "Candle, lid and card each in place — a complete unboxing that suits a gift." } },
            { src: 'assets/packaging/abaq/v13.webp', ax: 'y', t: { ar: "جاهزة للإهداء", en: "Ready to gift" }, d: { ar: "العلبة والشمعة جنب بعض بيحكوا نفس القصة: هوية واحدة من الغلاف للمنتج.", en: "Case and candle side by side tell one story: a single identity from the pack to the product." } }
          ],
          glow: '#e8892c', model: { type: 'ext', w: 273, h: 364, d: 124, sideImg: 'assets/packaging/abaq/f-side.webp', front: 'assets/packaging/abaq/f-front.webp', back: 'assets/packaging/abaq/f-back.webp', side: '#6c7440' }, main: 'assets/packaging/abaq/01.webp', dieline: 'assets/packaging/abaq/dieline.webp',
          specs: [[{ ar: 'المادة', en: 'Material' }, { ar: 'كرتون مقوّى 1500g مغلّف بورق مُنقّش', en: '1500g rigid board wrapped in textured paper' }], [{ ar: 'المقاس', en: 'Size' }, { ar: 'الشمعة 10 × 7 × 14 سم · العطر 11 × 6 × 16 سم', en: 'Candle 10 × 7 × 14 cm · Fragrance 11 × 6 × 16 cm' }], [{ ar: 'الطباعة', en: 'Print' }, { ar: 'أوفست CMYK + بصمة نافرة + مقبض جلد', en: 'Offset CMYK + embossing + leather tab' }], [{ ar: 'الأدوات', en: 'Tools' }, { ar: 'Illustrator · Photoshop', en: 'Illustrator · Photoshop' }]],
          colors: ['#6b7550','#efe6d6','#2b2a28','#c98a52'],
          images: ['assets/packaging/abaq/01.webp','assets/packaging/abaq/02.webp','assets/packaging/abaq/03.webp','assets/packaging/abaq/04.webp','assets/packaging/abaq/05.webp','assets/packaging/abaq/06.webp'] },
        { name: { ar: 'السافرية — كيس المجوهرات', en: 'Safriyeh — Jewellery bag' }, brand: { ar: 'السافرية', en: 'Safriyeh' }, product: { ar: 'مجوهرات', en: 'Jewellery' }, year: '',
          intro: { ar: 'كيس تسوّق فاخر لعلامة السافرية للمجوهرات، بتدرّج زيتوني دافئ ولوغو بارز يحمل روح الهوية إلى يد العميل.', en: 'A luxury shopping bag for Safriyeh Jewellery, with a warm olive gradient and an embossed-style logo that carries the identity into the customer’s hand.' },
          views: [
            { src: 'assets/packaging/safriyeh/v01.webp', o: [-6,0], ax: 'y', t: { ar: "الواجهة", en: "Front" }, d: { ar: "لوغو السافرية بلون ذهبي ناعم على تدرّج من الزيتي للبني الدافئ، ونقشة هندسية نافرة على أسفل الكيس.", en: "The Safriyeh mark in soft gold over an olive-to-warm-brown gradient, with an embossed geometric pattern along the bottom." } },
            { src: 'assets/packaging/safriyeh/v02.webp', o: [-10,-38], ax: 'y', t: { ar: "زاوية", en: "Three-quarter view" }, d: { ar: "الجوانب المطوية بتعطي الكيس عمق وحضور، والحبل الزيتوني المجدول بيكمّل نفس الدرجة.", en: "The folded gussets give the bag depth and presence, and the braided olive rope matches the same tone." } },
            { src: 'assets/packaging/safriyeh/v03.webp', o: [-4,90], ax: 'y', t: { ar: "الجانب", en: "Side gusset" }, d: { ar: "طيّة جانبية نظيفة بتخلي الكيس يوقف لحاله وبتوسع علبة المجوهرات بسهولة.", en: "A clean side gusset lets the bag stand on its own and holds a jewellery box with ease." } },
            { src: 'assets/packaging/safriyeh/v04.webp', o: [-6,180], ax: 'y', t: { ar: "الخلف", en: "Back" }, d: { ar: "الخلف بلوغو أصغر وأهدى، عشان الكيس يتعرّف من كل الجهات بدون ما يزحم.", en: "The back carries a smaller, quieter logo, so the bag is recognisable from every side without feeling busy." } },
            { src: 'assets/packaging/safriyeh/v05.webp', o: [-4,-90], ax: 'y', t: { ar: "الجانب الآخر", en: "Other side" }, d: { ar: "نفس التفاصيل على الجهة التانية: تناظر كامل بيعطي إحساس بالدقة.", en: "The same detail on the other side — full symmetry that reads as precision." } },
            { src: 'assets/packaging/safriyeh/v06.webp', o: [-10,35], ax: 'y', t: { ar: "زاوية أخرى", en: "Another angle" }, d: { ar: "التدرّج اللوني بيتغيّر مع الضوء وزاوية النظر، فالكيس بيبيّن حي وهو بالإيد.", en: "The colour gradient shifts with light and angle, so the bag feels alive in the hand." } },
            { src: 'assets/packaging/safriyeh/v07.webp', o: [80,0], ax: 'x', t: { ar: "القاعدة", en: "Base" }, d: { ar: "قاعدة مقوّاة بطيّات مدروسة بتتحمّل الوزن وبتحافظ على شكل الكيس.", en: "A reinforced base with considered folds carries the weight and keeps the bag’s shape." } },
            { src: 'assets/packaging/safriyeh/v08.webp', ax: 'x', t: { ar: "مسطّح", en: "Laid flat" }, d: { ar: "الكيس بينطوي مسطّح للتخزين والشحن، واللوغو بيضل واضح حتى وهو نايم.", en: "The bag folds flat for storage and shipping, and the logo stays clear even lying down." } },
            { src: 'assets/packaging/safriyeh/v09.webp', o: [-72,0], ax: 'x', t: { ar: "من جوّا", en: "Inside" }, d: { ar: "من الداخل لون زيتي غامق موحّد، وعقد الحبل مخفية بشكل أنيق.", en: "Inside is a solid deep olive, with the rope knots neatly hidden." } },
            { src: 'assets/packaging/safriyeh/v10.webp', o: [-14,-24], ax: 'y', t: { ar: "الحضور الكامل", en: "The full piece" }, d: { ar: "كيس بيحمل هوية السافرية لإيد العميل، وبيكمّل تجربة الشراء لبرّا المحل.", en: "A bag that carries the Safriyeh identity into the customer’s hand and extends the experience beyond the store." } }
          ],
          glow: '#b07a4a', model: { type: 'box', w: 384, h: 338, d: 140, front: 'assets/packaging/safriyeh/f-front.webp', back: 'assets/packaging/safriyeh/f-back.webp', left: 'assets/packaging/safriyeh/f-side1.webp', right: 'assets/packaging/safriyeh/f-side2.webp', bottom: 'assets/packaging/safriyeh/f-bottom.webp', topc: '#25281d', side: '#6e6247' }, main: 'assets/packaging/safriyeh/01.webp', dieline: 'assets/packaging/safriyeh/dieline.webp',
          specs: [[{ ar: 'المادة', en: 'Material' }, { ar: 'ورق آرت 250g بسلوفان مطفي', en: '250g art paper, matte lamination' }], [{ ar: 'المقاس', en: 'Size' }, { ar: '32 × 25 × 11 سم', en: '32 × 25 × 11 cm' }], [{ ar: 'الطباعة', en: 'Print' }, { ar: 'أوفست CMYK + لوغو نافر + مقبض حبل قطني', en: 'Offset CMYK + embossed logo + cotton rope handle' }], [{ ar: 'الأدوات', en: 'Tools' }, { ar: 'Illustrator · Photoshop', en: 'Illustrator · Photoshop' }]],
          colors: ['#5f6b45','#8b6a4f','#efe8dc'],
          images: ['assets/packaging/safriyeh/01.webp','assets/packaging/safriyeh/02.webp','assets/packaging/safriyeh/03.webp'] },
        { name: { ar: 'تاج — علبة الملابس', en: 'TAJ — Apparel mailer' }, brand: { ar: 'تاج', en: 'TAJ' }, product: { ar: 'ملابس', en: 'Apparel' }, year: '',
          intro: { ar: 'علبة شحن لعلامة تاج للملابس، تجربة فتح هادئة بدرجات الأخضر المريمي تجعل القطعة أول ما يراه العميل.', en: 'A mailer box for TAJ apparel — a calm, sage-toned unboxing that puts the garment front and centre.' },
          views: [
            { src: 'assets/packaging/taj/v01.webp', o: [-52,0], t: { ar: "الواجهة", en: "Front" }, d: { ar: "شعار تاج بالأخضر الليموني على غطاء زيتي غامق، وتحته جملة العلامة «It’s now. Or it’s nothing.» — أول انطباع قبل ما تنفتح العلبة.", en: "The TAJ mark in lime green on a deep olive lid, with the line “It’s now. Or it’s nothing.” underneath — the first impression before the box opens." } },
            { src: 'assets/packaging/taj/v02.webp', o: [-28,-38], t: { ar: "زاوية ثلاثية الأبعاد", en: "Three-quarter view" }, d: { ar: "درجتين من الأخضر المريمي: غطاء غامق وجسم فاتح، بيعطوا العلبة عمق وهدوء بدون أي زخرفة زيادة.", en: "Two sage tones — a dark lid and a lighter body — give the box depth and calm without any extra decoration." } },
            { src: 'assets/packaging/taj/v03.webp', o: [-14,78], t: { ar: "الجانب", en: "Side panel" }, d: { ar: "الشعار بيتكرر عالجانب، فالعلبة بتنعرف حتى وهي مصفوفة على الرف أو داخل كرتونة الشحن.", en: "The mark repeats on the side, so the box is recognisable even when it’s stacked on a shelf or packed in a carton." } },
            { src: 'assets/packaging/taj/v04.webp', o: [-6,0], t: { ar: "فتحة الإبهام", en: "Thumb notch" }, d: { ar: "قصّة نص دائرية بالواجهة بتخلي الفتح بإصبع واحد، وبتكسر استقامة الخطوط بلمسة ناعمة.", en: "A half-moon cut on the front lets you open it with one finger and softens the straight lines." } },
            { src: 'assets/packaging/taj/v05.webp', o: [-8,180], t: { ar: "الخلف", en: "Back" }, d: { ar: "ظهر نظيف بلا طباعة؛ التركيز كله بيضل عالواجهة، وبيقلّل تكلفة الإنتاج.", en: "A clean, unprinted back keeps all the focus on the front and keeps production costs down." } },
            { src: 'assets/packaging/taj/v06.webp', o: [-10,-90], t: { ar: "الطرف", en: "End" }, d: { ar: "الأجنحة الجانبية مطوية لجوّا، فبتعطي العلبة حواف قوية بتحمي القطعة خلال الشحن.", en: "The side wings fold inwards, giving strong edges that protect the garment in transit." } },
            { src: 'assets/packaging/taj/v07.webp', o: [78,0], ax: 'x', t: { ar: "القاعدة", en: "Base" }, d: { ar: "طيّات مقفلة بدون لاصق: العلبة بتتركّب بثواني وبتنشحن مسطّحة لتوفير المساحة.", en: "Glue-free locking folds: the box assembles in seconds and ships flat to save space." } },
            { src: 'assets/packaging/taj/v08.webp', ax: 'x', t: { ar: "الفتح", en: "Opening" }, d: { ar: "من جوّا نفس الدرجة الزيتية، مع بطاقة شكر وجيب للفاتورة مثبّتين بالغطاء.", en: "Inside carries the same olive tone, with a thank-you card and an invoice sleeve fixed to the lid." } },
            { src: 'assets/packaging/taj/v09.webp', t: { ar: "القطعة", en: "The garment" }, d: { ar: "التيشيرت مطوي بالنص وحواليه ورق تغليف أخضر، فهو أول اشي بتشوفه العين.", en: "The tee sits folded in the centre, wrapped in green tissue, so it’s the first thing the eye lands on." } },
            { src: 'assets/packaging/taj/v10.webp', t: { ar: "تجربة الفتح كاملة", en: "The full unboxing" }, d: { ar: "من الإغلاق للفتح كل تفصيلة مدروسة، لتصير لحظة الاستلام جزء من هوية تاج.", en: "From closed to open, every detail is considered so the moment of delivery becomes part of the TAJ identity." } }
          ],
          glow: '#a8d13a', model: { type: 'box', w: 30, h: 6.2, d: 22, top: 'assets/packaging/taj/f-top.webp', front: 'assets/packaging/taj/f-front.webp', back: 'assets/packaging/taj/f-back.webp', bottom: 'assets/packaging/taj/f-bottom.webp', side: '#87916b' }, main: 'assets/packaging/taj/01.webp', dieline: 'assets/packaging/taj/dieline.webp',
          specs: [[{ ar: 'المادة', en: 'Material' }, { ar: 'كرتون مضلّع E-flute بسماكة 1.5 مم', en: '1.5 mm E-flute corrugated board' }], [{ ar: 'المقاس', en: 'Size' }, { ar: '30 × 22 × 8 سم', en: '30 × 22 × 8 cm' }], [{ ar: 'الطباعة', en: 'Print' }, { ar: 'لونين Pantone من الخارج والداخل', en: 'Two Pantone colours, inside and out' }], [{ ar: 'الأدوات', en: 'Tools' }, { ar: 'Illustrator · Photoshop', en: 'Illustrator · Photoshop' }]],
          colors: ['#a9b99a','#4f6b45','#f1ede4'],
          images: ['assets/packaging/taj/01.webp','assets/packaging/taj/02.webp','assets/packaging/taj/03.webp'] }
      ]
    },
  ]
};
