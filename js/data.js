/* Serein — content model (EN / AR) */
const DATA = {
  cats: [
    { id: 'all',    en: 'All',    ar: 'الكل' },
    { id: 'face',   en: 'Face',   ar: 'الوجه' },
    { id: 'hair',   en: 'Hair',   ar: 'الشعر' },
    { id: 'body',   en: 'Body',   ar: 'الجسم' },
    { id: 'nails',  en: 'Nails',  ar: 'الأظافر' },
    { id: 'bridal', en: 'Bridal', ar: 'العروس' }
  ],

  treatments: [
    {
      id: 'signature-facial', cat: 'face', img: 'assets/img/treat-facial.jpg', dur: 60, price: 1450,
      name: { en: 'Signature Facial', ar: 'تنظيف الوجه — التوقيع' },
      short: { en: 'A clean, calm reset for tired skin.', ar: 'إعادة ضبط هادئة للبشرة المتعبة.' },
      desc: {
        en: 'A cleanse, a gentle exfoliation and a mask chosen for your skin that day, finished with a slow facial massage and SPF. Nothing rushed, nothing extra.',
        ar: 'تنظيف وتقشير لطيف وماسك يُختار لبشرتك في اليوم نفسه، وينتهي بمساج بطيء للوجه وواقٍ شمسي. بلا استعجال وبلا إضافات زائدة.'
      },
      includes: {
        en: ['Skin read and cleanse', 'Enzyme exfoliation', 'Mask chosen for the day', 'Facial massage', 'SPF finish'],
        ar: ['قراءة البشرة والتنظيف', 'تقشير إنزيمي', 'ماسك مختار لليوم', 'مساج للوجه', 'لمسة واقٍ شمسي']
      }
    },
    {
      id: 'hydration-facial', cat: 'face', img: 'assets/img/treat-skin.jpg', dur: 75, price: 1750,
      name: { en: 'Deep Hydration Facial', ar: 'ترطيب عميق للوجه' },
      short: { en: 'For skin that feels tight and tired.', ar: 'للبشرة المشدودة والمتعبة.' },
      desc: {
        en: 'Layered hydration with a serum infusion, a cooling gel mask and a lymph-draining massage. The one to book before a wedding, a shoot or a long week.',
        ar: 'ترطيب متعدد الطبقات مع سيروم ومرطّب بارد ومساج لتصريف الليمف. الأنسب قبل فرح أو تصوير أو أسبوع طويل.'
      },
      includes: {
        en: ['Double cleanse', 'Serum infusion', 'Cooling gel mask', 'Lymphatic face massage', 'Eye treatment'],
        ar: ['تنظيف مزدوج', 'إدخال سيروم', 'ماسك جيل بارد', 'مساج ليمفاوي للوجه', 'علاج لمنطقة العين']
      }
    },
    {
      id: 'brow-architecture', cat: 'face', img: 'assets/img/treat-brows.jpg', dur: 30, price: 450,
      name: { en: 'Brow Architecture', ar: 'رسم وتشكيل الحواجب' },
      short: { en: 'Measured, mapped, then shaped.', ar: 'قياس ورسم ثم تشكيل.' },
      desc: {
        en: 'Your brows mapped against your features with a fine brush before anything is removed, then shaped by thread or wax and tinted if you want it.',
        ar: 'تُرسم حواجبك على قياس ملامحك بفرشاة رفيعة قبل أي إزالة، ثم تُشكَّل بالخيط أو الشمع مع صبغة إن رغبت.'
      },
      includes: {
        en: ['Brow mapping', 'Thread or wax shaping', 'Optional tint', 'Finishing gel'],
        ar: ['رسم الحواجب', 'تشكيل بالخيط أو الشمع', 'صبغة اختيارية', 'جل للتثبيت']
      }
    },
    {
      id: 'lash-lift', cat: 'face', img: 'assets/img/treat-lashes.jpg', dur: 60, price: 700,
      name: { en: 'Lash Lift & Tint', ar: 'رفع وتلوين الرموش' },
      short: { en: 'Open eyes, no extensions.', ar: 'عين مفتوحة بلا رموش صناعية.' },
      desc: {
        en: 'A lift that curls your own lashes from the root and a tint that lasts weeks. No glue, no extensions, nothing to maintain at home.',
        ar: 'رفع يثني رموشك الطبيعية من الجذر مع صبغة تدوم أسابيع. بلا لصق وبلا رموش صناعية وبلا صيانة في البيت.'
      },
      includes: {
        en: ['Patch test on request', 'Lash lift', 'Tint', 'Nourishing serum'],
        ar: ['اختبار حساسية عند الطلب', 'رفع الرموش', 'صبغة', 'سيروم مغذٍّ']
      }
    },
    {
      id: 'hair-gloss', cat: 'hair', img: 'assets/img/treat-hair.jpg', dur: 75, price: 1250,
      name: { en: 'Hair Gloss & Blowout', ar: 'لمعة الشعر وسشوار' },
      short: { en: 'Shine, movement, a good finish.', ar: 'لمعة وحركة ونهاية نظيفة.' },
      desc: {
        en: 'A clear or tinted gloss to close the cuticle, a scalp wash with a long massage, then a blowout shaped to how you actually wear your hair.',
        ar: 'جلوس شفاف أو ملوّن لغلق مسام الشعرة، وغسيل مع مساج طويل للفروة، ثم سشوار على شكل الشعر اللي بتعمليه فعلًا.'
      },
      includes: {
        en: ['Consultation', 'Gloss treatment', 'Scalp wash and massage', 'Blowout or soft waves'],
        ar: ['استشارة', 'علاج اللمعة', 'غسيل ومساج للفروة', 'سشوار أو موجات ناعمة']
      }
    },
    {
      id: 'scalp-ritual', cat: 'hair', img: 'assets/img/treat-scalp.jpg', dur: 90, price: 1900,
      name: { en: 'Scalp Ritual & Repair', ar: 'طقس الفروة وإصلاح الشعر' },
      short: { en: 'For thinning, flaking or stress.', ar: 'للخفّة والقشرة والتوتر.' },
      desc: {
        en: 'A close look at your scalp, a clay cleanse, a warm oil massage and a steam, then a bond-repair mask through the lengths. Quiet, warm, unhurried.',
        ar: 'فحص دقيق للفروة، تنظيف بالطين، مساج بزيت دافئ وبخار، ثم ماسك لإصلاح روابط الشعر على الأطوال. هدوء ودفء وبلا عجلة.'
      },
      includes: {
        en: ['Scalp assessment', 'Clay cleanse', 'Warm oil massage', 'Steam', 'Bond-repair mask'],
        ar: ['تقييم الفروة', 'تنظيف بالطين', 'مساج بزيت دافئ', 'بخار', 'ماسك إصلاح الروابط']
      }
    },
    {
      id: 'hammam', cat: 'body', img: 'assets/img/treat-hammam.jpg', dur: 90, price: 1600,
      name: { en: 'Hammam Ritual', ar: 'طقس الحمام المغربي' },
      short: { en: 'Steam, black soap, a proper scrub.', ar: 'بخار وصابون بلدي وتقشير حقيقي.' },
      desc: {
        en: 'The old ritual, done slowly: steam, black soap, a kessa scrub, a rhassoul clay mask and a cool rinse in the marble room.',
        ar: 'الطقس القديم على مهل: بخار، صابون بلدي، تقشير بالكيس، ماسك طين الغاسول، وشطف بارد في قاعة الرخام.'
      },
      includes: {
        en: ['Steam room', 'Black soap cleanse', 'Kessa scrub', 'Rhassoul mask', 'Cool rinse and tea'],
        ar: ['غرفة البخار', 'تنظيف بالصابون البلدي', 'تقشير بالكيس', 'ماسك الغاسول', 'شطف بارد وشاي']
      }
    },
    {
      id: 'hot-stone', cat: 'body', img: 'assets/img/treat-massage.jpg', dur: 60, price: 1500,
      name: { en: 'Hot Stone Massage', ar: 'مساج الأحجار الساخنة' },
      short: { en: 'Warmth that gets into the shoulders.', ar: 'دفء يوصل للكتفين.' },
      desc: {
        en: 'Warm basalt stones worked along the back, shoulders and neck with oil, then a short stretch. Best for desk shoulders and long weeks.',
        ar: 'أحجار بازلت دافئة تعمل على الظهر والكتفين والرقبة مع زيت، ثم إطالة قصيرة. الأنسب لكتف المكتب والأسابيع الطويلة.'
      },
      includes: {
        en: ['Pressure check', 'Back and shoulder work', 'Hot stones', 'Neck stretch', 'Rest with tea'],
        ar: ['تحديد الضغط المناسب', 'عمل على الظهر والكتفين', 'أحجار ساخنة', 'إطالة للرقبة', 'راحة مع شاي']
      }
    },
    {
      id: 'body-polish', cat: 'body', img: 'assets/img/treat-body.jpg', dur: 75, price: 1550,
      name: { en: 'Body Polish & Wrap', ar: 'تقشير وتغليف الجسم' },
      short: { en: 'Salt, oil, then a warm wrap.', ar: 'ملح وزيت ثم تغليف دافئ.' },
      desc: {
        en: 'A sea-salt and oil polish over the whole body, a rinse, then a warm wrap while you rest. Skin comes out soft and slightly glowing.',
        ar: 'تقشير بملح البحر والزيت لكل الجسم، شطف، ثم تغليف دافئ وأنت مرتاحة. تخرج البشرة ناعمة ومشرقة قليلًا.'
      },
      includes: {
        en: ['Dry brushing', 'Salt and oil polish', 'Rinse', 'Warm wrap', 'Body oil finish'],
        ar: ['تفريش جاف', 'تقشير بالملح والزيت', 'شطف', 'تغليف دافئ', 'لمسة زيت للجسم']
      }
    },
    {
      id: 'gel-manicure', cat: 'nails', img: 'assets/img/treat-nails.jpg', dur: 45, price: 550,
      name: { en: 'Gel Manicure', ar: 'مانيكير جيل' },
      short: { en: 'Clean shape, three weeks of colour.', ar: 'شكل نظيف وثلاثة أسابيع لون.' },
      desc: {
        en: 'Cuticle work done properly, a shape that suits your hands, then gel colour cured thin so it lasts without lifting.',
        ar: 'عناية صحيحة بالجليدة، شكل يناسب يدك، ثم لون جيل بطبقة رقيقة يدوم بدون تقشير.'
      },
      includes: {
        en: ['Shape and cuticle care', 'Buff', 'Gel colour of your choice', 'Cuticle oil'],
        ar: ['تشكيل وعناية بالجليدة', 'تلميع', 'لون جيل من اختيارك', 'زيت للجليدة']
      }
    },
    {
      id: 'spa-pedicure', cat: 'nails', img: 'assets/img/treat-pedicure.jpg', dur: 60, price: 650,
      name: { en: 'Spa Pedicure', ar: 'باديكير سبا' },
      short: { en: 'A soak, a scrub, feet that feel new.', ar: 'نقع وتقشير وقدمان كأنهما جديدتان.' },
      desc: {
        en: 'A warm soak, a salt scrub, hard-skin work, a leg massage and polish if you want it. The quietest hour in the house.',
        ar: 'نقع دافئ، تقشير بالملح، عناية بالجلد الجاف، مساج للساقين وطلاء إن رغبت. أهدأ ساعة في البيت.'
      },
      includes: {
        en: ['Warm soak', 'Salt scrub', 'Hard-skin care', 'Leg massage', 'Optional polish'],
        ar: ['نقع دافئ', 'تقشير بالملح', 'عناية بالجلد الجاف', 'مساج للساقين', 'طلاء اختياري']
      }
    },
    {
      id: 'bridal-session', cat: 'bridal', img: 'assets/img/treat-bridal.jpg', dur: 180, price: 4500,
      name: { en: 'Bridal Beauty Session', ar: 'جلسة عروس' },
      short: { en: 'Hair, makeup and calm, on the day.', ar: 'شعر ومكياج وهدوء في اليوم نفسه.' },
      desc: {
        en: 'Three hours on the wedding day: hair, makeup, lashes and a touch-up kit, with a trial booked separately so nothing is a surprise.',
        ar: 'ثلاث ساعات يوم الفرح: شعر ومكياج ورموش وحقيبة تجديد، مع تجربة تُحجز منفصلة حتى لا يكون هناك مفاجآت.'
      },
      includes: {
        en: ['Hair styling', 'Makeup', 'Lashes', 'Touch-up kit', 'Dressing-room support'],
        ar: ['تسريحة شعر', 'مكياج', 'رموش', 'حقيبة تجديد', 'مساعدة في غرفة التجهيز']
      }
    }
  ],

  packages: [
    {
      id: 'half-day', img: 'assets/img/pkg-ritual.jpg', price: 4200, dur: '3.5 hours',
      name: { en: 'The Half Day', ar: 'نصف يوم' },
      desc: {
        en: 'One afternoon, three treatments and nowhere else to be. The house holds a quiet room for you between them.',
        ar: 'بعد ظهر واحد، ثلاثة علاجات ولا مكان آخر تذهبين إليه. البيت يحتفظ لك بغرفة هادئة بينها.'
      },
      includes: {
        en: ['Hammam ritual (90 min)', 'Hot stone massage (60 min)', 'Signature facial (60 min)', 'Tea and fruit in the quiet room'],
        ar: ['طقس الحمام (٩٠ دقيقة)', 'مساج الأحجار الساخنة (٦٠ دقيقة)', 'تنظيف الوجه التوقيع (٦٠ دقيقة)', 'شاي وفاكهة في الغرفة الهادئة']
      }
    },
    {
      id: 'bridal-journey', img: 'assets/img/pkg-bridal.jpg', price: 9800, dur: '3 sessions',
      name: { en: 'Bridal Journey', ar: 'رحلة العروس' },
      desc: {
        en: 'Three appointments across the month before the wedding, then the day itself. Hair, skin and nerves, in that order.',
        ar: 'ثلاث مواعيد على مدار الشهر قبل الفرح، ثم اليوم نفسه. الشعر والبشرة والأعصاب، بهذا الترتيب.'
      },
      includes: {
        en: ['Trial hair and makeup', 'Brow and lash prep', 'A facial in the week before', 'Wedding-day hair and makeup', 'Touch-up kit to take with you'],
        ar: ['تجربة شعر ومكياج', 'تحضير الحواجب والرموش', 'جلسة وجه في الأسبوع الأخير', 'شعر ومكياج يوم الفرح', 'حقيبة تجديد تأخذينها معك']
      }
    },
    {
      id: 'quiet-hour', img: 'assets/img/pkg-quiet.jpg', price: 1900, dur: '90 min',
      name: { en: 'The Quiet Hour', ar: 'الساعة الهادئة' },
      desc: {
        en: 'For the week that took too much: a scalp ritual, a neck and shoulder massage and tea, with the phone face down.',
        ar: 'للأسبوع اللي خد منك كتير: طقس للفروة ومساج للرقبة والكتفين وشاي، والموبايل مقلوب.'
      },
      includes: {
        en: ['Scalp ritual (45 min)', 'Neck and shoulder massage (30 min)', 'Tea in the quiet room', 'No talking required'],
        ar: ['طقس الفروة (٤٥ دقيقة)', 'مساج الرقبة والكتفين (٣٠ دقيقة)', 'شاي في الغرفة الهادئة', 'بلا كلام إن أردت']
      }
    }
  ],

  team: [
    {
      id: 'nour', img: 'assets/img/team-1.jpg', off: [1],
      name: { en: 'Nour El-Sayed', ar: 'نور السيد' },
      role: { en: 'Creative director · hair', ar: 'المديرة الإبداعية · الشعر' },
      tags: { en: ['Cutting', 'Colour', 'Blowouts'], ar: ['قص', 'صبغة', 'سشوار'] }
    },
    {
      id: 'farida', img: 'assets/img/team-2.jpg', off: [0],
      name: { en: 'Farida Hassan', ar: 'فريدة حسن' },
      role: { en: 'Lead skin therapist', ar: 'أخصائية البشرة الأولى' },
      tags: { en: ['Facials', 'Hammam', 'Peels'], ar: ['تنظيف الوجه', 'الحمام', 'تقشير'] }
    },
    {
      id: 'malak', img: 'assets/img/team-3.jpg', off: [2],
      name: { en: 'Malak Adel', ar: 'ملك عادل' },
      role: { en: 'Nail artist', ar: 'فنانة الأظافر' },
      tags: { en: ['Gel', 'Nail art', 'Pedicure'], ar: ['جيل', 'رسم أظافر', 'باديكير'] }
    },
    {
      id: 'yasmine', img: 'assets/img/team-4.jpg', off: [3],
      name: { en: 'Yasmine Kamal', ar: 'ياسمين كمال' },
      role: { en: 'Makeup & bridal artist', ar: 'فنانة المكياج والعروس' },
      tags: { en: ['Bridal', 'Makeup', 'Lashes'], ar: ['عروس', 'مكياج', 'رموش'] }
    }
  ],

  gallery: [
    { img: 'assets/img/gal-1.jpg', cap: { en: 'The styling floor', ar: 'قاعة التصفيف' } },
    { img: 'assets/img/gal-2.jpg', cap: { en: 'A treatment room', ar: 'غرفة علاج' } },
    { img: 'assets/img/treat-hammam.jpg', cap: { en: 'The hammam', ar: 'الحمام' } },
    { img: 'assets/img/gal-3.jpg', cap: { en: 'Reception, second floor', ar: 'الاستقبال، الدور الثاني' } },
    { img: 'assets/img/gal-4.jpg', cap: { en: 'The product shelf', ar: 'رف المنتجات' } },
    { img: 'assets/img/hero.jpg', cap: { en: 'The pool corridor', ar: 'ممر البسين' } },
    { img: 'assets/img/treat-bridal.jpg', cap: { en: 'The dressing room', ar: 'غرفة التجهيز' } }
  ],

  reviews: [
    {
      who: 'S. M.', meta: { en: 'Signature facial', ar: 'تنظيف الوجه التوقيع' },
      text: {
        en: 'I came in for a facial and left feeling like I had been away for a weekend. Nobody tried to sell me anything, which is the whole reason I booked again.',
        ar: 'دخلت لجلسة وجه وخرجت كأني أخدت أجازة ويكند. ولا حد حاول يبيعني أي حاجة، وده بالظبط سبب إني حجزت تاني.'
      }
    },
    {
      who: 'N. A.', meta: { en: 'Hammam ritual', ar: 'طقس الحمام' },
      text: {
        en: 'The hammam is the real thing — steam, kessa, rhassoul, and a cool rinse that makes you feel new. Go when you have nowhere else to be after.',
        ar: 'الحمام حقيقي: بخار وكيس وغاسول وشطف بارد يخليك تحسي إنك جديدة. اعمليها في يوم مفيهوش حاجة بعدها.'
      }
    },
    {
      who: 'H. K.', meta: { en: 'Bridal journey', ar: 'رحلة العروس' },
      text: {
        en: 'We did the trial a month early and changed two things about the hair. On the day itself it took forty minutes and I was calm the whole time.',
        ar: 'عملنا التجربة قبلها بشهر وغيّرنا حاجتين في الشعر. يوم الفرح خد أربعين دقيقة وكنت هادية طول الوقت.'
      }
    }
  ],

  tiers: [
    {
      id: 'essential', price: 1800,
      name: { en: 'Essential', ar: 'الأساسية' },
      list: {
        en: ['One 60-minute treatment each month', '5% off additional treatments', 'Booking up to two weeks ahead'],
        ar: ['علاج واحد ٦٠ دقيقة شهريًا', 'خصم ٥٪ على العلاجات الإضافية', 'حجز حتى أسبوعين مقدمًا']
      }
    },
    {
      id: 'ritual', price: 3600, feat: true,
      name: { en: 'Ritual', ar: 'الطقس' },
      list: {
        en: ['Two treatments each month', '10% off everything in the house', 'Priority booking, same week', 'One guest pass each quarter'],
        ar: ['علاجان شهريًا', 'خصم ١٠٪ على كل شيء في البيت', 'أولوية في الحجز خلال الأسبوع', 'دعوة ضيفة كل ثلاثة أشهر']
      }
    },
    {
      id: 'atelier', price: 6500,
      name: { en: 'Atelier', ar: 'الأتيليه' },
      list: {
        en: ['Four treatments each month', '15% off everything, including packages', 'First pick of bridal dates', 'Two guest passes each month'],
        ar: ['أربعة علاجات شهريًا', 'خصم ١٥٪ على كل شيء بما فيه الباقات', 'أولوية في مواعيد العروس', 'دعوتان للضيوف شهريًا']
      }
    }
  ],

  i18n: {
    en: {
      'nav.treatments': 'Treatments', 'nav.rituals': 'Rituals', 'nav.booking': 'Booking', 'nav.team': 'Team',
      'nav.gallery': 'Gallery', 'nav.membership': 'Membership', 'nav.visit': 'Visit', 'nav.book': 'Book a visit',
      'menu.hours': 'Open daily · Sat–Thu 10:00–22:00 · Fri 12:00–22:00',
      'hero.eyebrow': 'Beauty house & spa · Zamalek, Cairo',
      'hero.line1': 'Beauty as a', 'hero.line2': 'slow ritual.',
      'hero.sub': 'Faces, hair, hammam, massage, nails and bridal beauty — in a quiet house on the Nile, by appointment only.',
      'hero.cta1': 'Book an appointment', 'hero.cta2': 'See treatments',
      'hero.fact1': 'Today', 'hero.fact1v': '10:00 – 22:00',
      'hero.fact2': 'Specialists', 'hero.fact2v': '4 in house',
      'hero.fact3': 'Booking', 'hero.fact3v': 'Same-day when free',
      'hero.chip': 'Open today until 22:00',
      'treat.title': 'Treatments', 'treat.titleEm': '& prices',
      'treat.sub': 'Every appointment starts with a short consultation. Prices are in Egyptian pounds and include the time shown.',
      'treat.note': 'Prices are illustrative for this concept site. A real house would confirm them at booking.',
      'treat.book': 'Book', 'treat.details': 'Details', 'treat.from': 'from',
      'rituals.title': 'Rituals', 'rituals.titleEm': 'in one sitting',
      'rituals.sub': 'Longer packages that pair treatments with tea, a quiet room and time to come back to yourself.',
      'rituals.reserve': 'Reserve this', 'rituals.sessions': 'sessions',
      'book.title': 'Book a visit',
      'book.sub': 'Pick a treatment, a specialist, then a day and a time. It takes a minute and you get a reference you can keep.',
      'book.step1': 'Treatment', 'book.step2': 'Specialist', 'book.step3': 'Date & time', 'book.step4': 'Details',
      'book.p1title': 'What would you like to book?', 'book.p2title': 'Who would you like to see?',
      'book.p3title': 'Choose a day and a time', 'book.p4title': 'Your details',
      'book.slotNote': 'Times are in Cairo time. Greyed times are taken or outside this specialist’s hours.',
      'book.name': 'Full name', 'book.phone': 'Mobile number', 'book.email': 'Email (optional)',
      'book.notes': 'Anything we should know? (optional)', 'book.back': 'Back', 'book.confirm': 'Confirm booking',
      'book.formNote': 'This concept site stores your booking in this browser only. Nothing is sent anywhere.',
      'book.doneTitle': 'You’re booked.',
      'book.doneSub': 'We’ve held the time. Keep the reference below — you can find this booking again from “My bookings”.',
      'book.ics': 'Add to calendar', 'book.mine': 'My bookings', 'book.again': 'Book another',
      'book.sideNote': 'Need to change something? Open “My bookings” and cancel — the time is released straight away.',
      'book.anyone': 'Any specialist', 'book.anyoneRole': 'First free',
      'book.next': 'Continue', 'book.pick': 'Select',
      'book.errName': 'Please write your name.', 'book.errPhone': 'Please write a mobile number we can reach.',
      'book.errEmail': 'That email looks incomplete.', 'book.errTime': 'Pick a time to continue.',
      'book.choose': 'Choose', 'book.chosen': 'Selected',
      'side.service': 'Treatment', 'side.specialist': 'Specialist', 'side.when': 'When', 'side.duration': 'Duration',
      'side.price': 'Price', 'side.total': 'Total', 'side.empty': 'Nothing chosen yet. Start with a treatment.',
      'team.title': 'The team', 'team.sub': 'Four specialists, one house. Book any of them directly.',
      'team.book': 'Book with',
      'gallery.title': 'Inside the house', 'gallery.sub': 'Treatment rooms, the hammam, the quiet corner. Photographed as a set for this concept.',
      'member.title': 'Membership', 'member.sub': 'A standing appointment with yourself. Three tiers, monthly, cancel any month.',
      'member.note': 'Membership is arranged at the desk in a real house. On this concept site, “Choose” opens a booking so the visit is held.',
      'member.month': 'EGP / month', 'member.choose': 'Choose', 'member.popular': 'Most chosen',
      'rev.title': 'In their words', 'rev.sub': 'Sample reviews written for this concept site — not real client quotes.',
      'rev.sample': 'Sample review',
      'visit.title': 'Visit', 'visit.sub': 'A quiet street in Zamalek, five minutes from the Opera metro stop.',
      'visit.hoursTitle': 'Opening hours', 'visit.satThu': 'Saturday – Thursday', 'visit.fri': 'Friday',
      'visit.last': 'Last appointment', 'visit.hoursNote': 'By appointment. The house closes for the last hour of cleaning.',
      'visit.whereTitle': 'Where', 'visit.addr1': '14 Shagaret El Dor St.', 'visit.addr2': 'Zamalek, Cairo 11211', 'visit.whereNote': 'Second floor, ring the brass bell marked Serein. Street parking after 6 pm.',
      'visit.phone': 'Phone', 'visit.phoneNote': 'Demo line for this concept — not a working number.',
      'visit.msgTitle': 'Send a note', 'visit.fName': 'Name', 'visit.fMsg': 'Message', 'visit.fSend': 'Send',
      'visit.fNote': 'This form is a demo: it shows a confirmation here and sends nothing.',
      'visit.fOk': 'Thank you — in a real house this would reach the desk.',
      'visit.errName': 'Please write your name.', 'visit.errMsg': 'Please write a short message.',
      'foot.tag': 'Beauty house & spa. Zamalek, Cairo.',
      'foot.hours': 'Sat–Thu 10:00–22:00 · Fri 12:00–22:00',
      'foot.note': 'Serein is a fictional beauty house created as a design concept. All imagery is AI-generated, and every price, name and hour here is illustrative.',
      'foot.made': 'Concept site · English & Arabic',
      'mb.title': 'My bookings', 'mb.empty': 'No bookings in this browser yet.',
      'mb.cancel': 'Cancel', 'mb.cancelled': 'Cancelled',
      'drawer.includes': 'What’s included', 'drawer.duration': 'Duration', 'drawer.price': 'Price',
      'drawer.book': 'Book this treatment', 'drawer.close': 'Close',
      'unit.min': 'min', 'unit.egp': 'EGP', 'unit.hr': 'h',
      'marquee': ['Signature facial', 'Hammam ritual', 'Hair gloss', 'Hot stone massage', 'Brow architecture', 'Gel manicure', 'Bridal beauty', 'Scalp ritual']
    },
    ar: {
      'nav.treatments': 'العلاجات', 'nav.rituals': 'الباقات', 'nav.booking': 'الحجز', 'nav.team': 'الفريق',
      'nav.gallery': 'المعرض', 'nav.membership': 'العضوية', 'nav.visit': 'الزيارة', 'nav.book': 'احجزي موعدًا',
      'menu.hours': 'يوميًا · السبت–الخميس من ١٠:٠٠ إلى ٢٢:٠٠ · الجمعة من ١٢:٠٠ إلى ٢٢:٠٠',
      'hero.eyebrow': 'بيت جمال وسبا · الزمالك، القاهرة',
      'hero.line1': 'الجمال طقسٌ', 'hero.line2': 'بطيء.',
      'hero.sub': 'وجه وشعر وحمام ومساج وأظافر وعروس — في بيت هادئ على النيل، بموعد مسبق فقط.',
      'hero.cta1': 'احجزي موعدك', 'hero.cta2': 'شوفي العلاجات',
      'hero.fact1': 'اليوم', 'hero.fact1v': '١٠:٠٠ – ٢٢:٠٠',
      'hero.fact2': 'الفريق', 'hero.fact2v': '٤ أخصائيات',
      'hero.fact3': 'الحجز', 'hero.fact3v': 'نفس اليوم لو متاح',
      'hero.chip': 'مفتوح اليوم حتى ٢٢:٠٠',
      'treat.title': 'العلاجات', 'treat.titleEm': 'والأسعار',
      'treat.sub': 'كل موعد يبدأ باستشارة قصيرة. الأسعار بالجنيه المصري وتشمل المدة المكتوبة.',
      'treat.note': 'الأسعار توضيحية لهذا الموقع التعريفي. البيت الحقيقي يؤكدها عند الحجز.',
      'treat.book': 'احجزي', 'treat.details': 'التفاصيل', 'treat.from': 'من',
      'rituals.title': 'باقات', 'rituals.titleEm': 'في جلسة واحدة',
      'rituals.sub': 'باقات أطول تجمع العلاجات مع شاي وغرفة هادئة ووقت ترجعي فيه لنفسك.',
      'rituals.reserve': 'احجزي الباقة', 'rituals.sessions': 'جلسات',
      'book.title': 'احجزي زيارة',
      'book.sub': 'اختاري العلاج، ثم الأخصائية، ثم اليوم والوقت. دقيقة واحدة ويصلك رقم مرجعي تحتفظي به.',
      'book.step1': 'العلاج', 'book.step2': 'الأخصائية', 'book.step3': 'اليوم والوقت', 'book.step4': 'بياناتك',
      'book.p1title': 'تحبي تحجزي إيه؟', 'book.p2title': 'تحبي تشوفي مين؟',
      'book.p3title': 'اختاري اليوم والوقت', 'book.p4title': 'بياناتك',
      'book.slotNote': 'الأوقات بتوقيت القاهرة. الأوقات الباهتة محجوزة أو خارج مواعيد الأخصائية.',
      'book.name': 'الاسم بالكامل', 'book.phone': 'رقم الموبايل', 'book.email': 'الإيميل (اختياري)',
      'book.notes': 'حاجة تحبي نقولها؟ (اختياري)', 'book.back': 'رجوع', 'book.confirm': 'تأكيد الحجز',
      'book.formNote': 'هذا الموقع التعريفي يحفظ حجزك في هذا المتصفح فقط. لا يُرسل شيء لأي مكان.',
      'book.doneTitle': 'تم الحجز.',
      'book.doneSub': 'الوقت محفوظ لك. احتفظي بالرقم المرجعي — تقدري ترجعي للحجز من «حجوزاتي».',
      'book.ics': 'أضيفي للتقويم', 'book.mine': 'حجوزاتي', 'book.again': 'حجز آخر',
      'book.sideNote': 'تحبي تغيّري حاجة؟ افتحي «حجوزاتي» وألغي — الوقت يتحرر فورًا.',
      'book.anyone': 'أي أخصائية', 'book.anyoneRole': 'الأولى المتاحة',
      'book.next': 'كملي', 'book.pick': 'اختاري',
      'book.errName': 'اكتبي اسمك من فضلك.', 'book.errPhone': 'اكتبي رقم موبايل نوصلك عليه.',
      'book.errEmail': 'الإيميل يبدو ناقصًا.', 'book.errTime': 'اختاري وقتًا للاستمرار.',
      'book.choose': 'اختاري', 'book.chosen': 'مختار',
      'side.service': 'العلاج', 'side.specialist': 'الأخصائية', 'side.when': 'الموعد', 'side.duration': 'المدة',
      'side.price': 'السعر', 'side.total': 'الإجمالي', 'side.empty': 'لسه مفيش اختيار. ابدئي بعلاج.',
      'team.title': 'الفريق', 'team.sub': 'أربع أخصائيات في بيت واحد. احجزي مع أي منهن مباشرة.',
      'team.book': 'احجزي مع',
      'gallery.title': 'من داخل البيت', 'gallery.sub': 'غرف العلاج والحمام والركن الهادئ. صُوّرت كمجموعة لهذا التصور.',
      'member.title': 'العضوية', 'member.sub': 'موعد ثابت مع نفسك. ثلاث درجات، شهريًا، وإلغاء في أي شهر.',
      'member.note': 'العضوية تُرتَّب في البيت الحقيقي. في هذا الموقع التعريفي «اختاري» تفتح حجزًا لتثبيت الزيارة.',
      'member.month': 'جنيه / شهر', 'member.choose': 'اختاري', 'member.popular': 'الأكثر اختيارًا',
      'rev.title': 'بكلماتهم', 'rev.sub': 'نماذج آراء مكتوبة لهذا الموقع التعريفي — ليست اقتباسات حقيقية.',
      'rev.sample': 'رأي نموذجي',
      'visit.title': 'الزيارة', 'visit.sub': 'شارع هادئ في الزمالك، خمس دقائق من مترو الأوبرا.',
      'visit.hoursTitle': 'مواعيد العمل', 'visit.satThu': 'السبت – الخميس', 'visit.fri': 'الجمعة',
      'visit.last': 'آخر موعد', 'visit.hoursNote': 'بموعد مسبق. البيت يغلق في الساعة الأخيرة للتنظيف.',
      'visit.whereTitle': 'المكان', 'visit.addr1': '١٤ شارع شجرت الدر', 'visit.addr2': 'الزمالك، القاهرة ١١٢١١', 'visit.whereNote': 'الدور الثاني، اضغطي جرس النحاس المكتوب عليه سيرين. باركينج الشارع بعد السادسة.',
      'visit.phone': 'تليفون', 'visit.phoneNote': 'رقم تجريبي لهذا التصور — ليس رقمًا فعليًا.',
      'visit.msgTitle': 'ابعتي رسالة', 'visit.fName': 'الاسم', 'visit.fMsg': 'الرسالة', 'visit.fSend': 'إرسال',
      'visit.fNote': 'هذا النموذج تجريبي: يظهر تأكيدًا هنا ولا يرسل شيئًا.',
      'visit.fOk': 'شكرًا — في بيت حقيقي كانت الرسالة ستصل للمكتب.',
      'visit.errName': 'اكتبي اسمك من فضلك.', 'visit.errMsg': 'اكتبي رسالة قصيرة.',
      'foot.tag': 'بيت جمال وسبا. الزمالك، القاهرة.',
      'foot.hours': 'السبت–الخميس من ١٠:٠٠ إلى ٢٢:٠٠ · الجمعة من ١٢:٠٠ إلى ٢٢:٠٠',
      'foot.note': 'سيرين علامة خيالية أُنشئت كنموذج تصميم. كل الصور مُولَّدة بالذكاء الاصطناعي، وكل سعر واسم وموعد هنا توضيحي.',
      'foot.made': 'موقع تصوري · عربي وإنجليزي',
      'mb.title': 'حجوزاتي', 'mb.empty': 'لا توجد حجوزات في هذا المتصفح بعد.',
      'mb.cancel': 'إلغاء', 'mb.cancelled': 'ملغي',
      'drawer.includes': 'ما يشمله', 'drawer.duration': 'المدة', 'drawer.price': 'السعر',
      'drawer.book': 'احجزي هذا العلاج', 'drawer.close': 'إغلاق',
      'unit.min': 'دقيقة', 'unit.egp': 'جنيه', 'unit.hr': 'ساعة',
      'marquee': ['تنظيف الوجه', 'طقس الحمام', 'لمعة الشعر', 'مساج الأحجار', 'رسم الحواجب', 'مانيكير جيل', 'جمال العروس', 'طقس الفروة']
    }
  }
};
