export const formatToman = (amount) => {
  const num = Math.round(Number(amount) || 0);
  return `${num.toLocaleString("fa-IR")} تومان`;
};

export const productRows = [
  {
    id: "creatine",
    title: "سری کراتین",
    tagline: "ماتریکس بازسازی ATP سلولی و قدرت انفجاری عضلات",
    items: [
      {
        id: "creatine-5000",
        image: "./creatine-card.jpg",
        title: ["کراتین", "۵۰۰۰"],
        subtitle: "۱۰۰٪ میکرونیزه خالص دارویی",
        tags: ["۵ گرم در هر سرو", "۸۰ سروینگ", "بدون طعم"],
        price: "۲,۴۰۰,۰۰۰ تومان",
        priceNum: 2400000,
        desc: "کراتین مونوهیدرات با گرید دارویی و تاییدیه HPLC مهندسی‌شده برای بازسازی حداکثری ATP، افزایش توان و هیدراتاسیون سریع سلولی درون‌تمرینی.",
        ingredients: "کراتین مونوهیدرات میکرونیزه خالص (مش ۲۰۰)، بدون افزودنی، بدون قند، بدون گلوتن و فاقد مواد نگهدارنده.",
        servingSize: "۵ گرم",
        servingsCount: 80,
        nutrition: [
          { label: "کراتین مونوهیدرات", value: "۵ گرم", sub: "۱۰۰٪ خالص" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "کربوهیدرات", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "قند و چربی", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "خلوص HPLC", value: "۹۹.۹٪", sub: "گرید دارویی" }
        ],
        sizes: [
          { label: "۲۵۰ گرم", servings: 50, multiplier: 0.72 },
          { label: "۴۰۰ گرم", servings: 80, multiplier: 1 },
          { label: "۵۰۰ گرم", servings: 100, multiplier: 1.2 },
          { label: "۱ کیلوگرم", servings: 200, multiplier: 2.1 },
          { label: "۱.۵ کیلوگرم", servings: 300, multiplier: 2.9 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "creatine-hcl",
        image: "./creatine-card.jpg",
        title: ["کراتین", "HCL ۲۰۰۰"],
        subtitle: "هیدروکلراید متمرکز",
        tags: ["۲ گرم در هر سرو", "۷۵ سروینگ", "بدون احتباس آب و نفخ"],
        price: "۲,۳۴۰,۰۰۰ تومان",
        priceNum: 2340000,
        desc: "کراتین هیدروکلراید میکرودوز با حلالیت مولکولی فوق‌العاده بالا و بدون هرگونه ناراحتی گوارشی یا احتباس آب زیرپوستی.",
        ingredients: "کراتین هیدروکلراید خالص (Creatine HCl)، اسید سیتریک طبیعی جهت پایداری pH و جذب سریع‌تر.",
        servingSize: "۲ گرم",
        servingsCount: 75,
        nutrition: [
          { label: "کراتین HCL", value: "۲ گرم", sub: "جذب ۵۹x" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "سدیم", value: "۰ م‌گ", sub: "بدون احتباس آب" },
          { label: "قند کل", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "حلالیت", value: "۱۰۰٪", sub: "میکرودوز" }
        ],
        sizes: [
          { label: "۹۰ گرم", servings: 45, multiplier: 0.7 },
          { label: "۱۵۰ گرم", servings: 75, multiplier: 1 },
          { label: "۲۴۰ گرم", servings: 120, multiplier: 1.45 },
          { label: "۳۶۰ گرم", servings: 180, multiplier: 2.05 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "creatine-creapure",
        image: "./creatine-card.jpg",
        title: ["کرامپور", "گلد آلمان"],
        subtitle: "سنتز خالص دارویی آلمان",
        tags: ["خلوص ۹۹.۹۹٪", "۱۰۰ سروینگ", "ساخت آلمان"],
        price: "۲,۷۰۰,۰۰۰ تومان",
        priceNum: 2700000,
        desc: "خالص‌ترین فرم Creapure در جهان، سنتز شده تحت سخت‌گیرانه‌ترین استانداردهای دارویی برای بارگیری فسفوکراتین فوق خالص.",
        ingredients: "۱۰۰٪ کراتین مونوهیدرات Creapure® تولیدشده در آلمان (AlzChem Trostberg)، تست‌شده برای DCD و DHT.",
        servingSize: "۵ گرم",
        servingsCount: 100,
        nutrition: [
          { label: "کرامپور خالص", value: "۵ گرم", sub: "ساخت آلمان" },
          { label: "خلوص مولکولی", value: "۹۹.۹۹٪", sub: "تاییدیه IFS" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "چربی و قند", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "ناخالصی", value: "۰٪", sub: "فاقد DCD" }
        ],
        sizes: [
          { label: "۲۵۰ گرم", servings: 50, multiplier: 0.65 },
          { label: "۵۰۰ گرم", servings: 100, multiplier: 1 },
          { label: "۱ کیلوگرم", servings: 200, multiplier: 1.85 },
          { label: "۲ کیلوگرم", servings: 400, multiplier: 3.4 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "creatine-chelate",
        image: "./creatine-card.jpg",
        title: ["مگناپاور", "کلات منیزیم"],
        subtitle: "کراتین پیوندخورده با منیزیم",
        tags: ["فرم کلاته", "۶۰ سروینگ", "تقویت الکترولیت"],
        price: "۲,۵۲۰,۰۰۰ تومان",
        priceNum: 2520000,
        desc: "کراتین پتنت‌شده MagnaPower متصل به منیزیم فعال جهت افزایش مسیرهای جذب و انقباضات پرتوان عضلانی.",
        ingredients: "منیزیم کراتین کلات پتنت‌شده (Creatine MagnaPower®)، بدون طعم‌دهنده مصنوعی.",
        servingSize: "۵ گرم",
        servingsCount: 60,
        nutrition: [
          { label: "مگناپاور کلاته", value: "۵ گرم", sub: "فرم پتنت‌شده" },
          { label: "منیزیم فعال", value: "۴۰۰ م‌گ", sub: "۹۵٪ نیاز روزانه" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "کربوهیدرات", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "سنتز ATP", value: "+۴۲٪", sub: "پشتیبانی آنزیمی" }
        ],
        sizes: [
          { label: "۱۵۰ گرم", servings: 30, multiplier: 0.62 },
          { label: "۳۰۰ گرم", servings: 60, multiplier: 1 },
          { label: "۶۰۰ گرم", servings: 120, multiplier: 1.8 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "creatine-complex",
        image: "./creatine-card.jpg",
        title: ["تری-کراتین", "ماتریکس"],
        subtitle: "فوران کراتین سه‌مسیره",
        tags: ["۳ فرم ترکیبی", "۵۰ سروینگ", "حجم‌دهنده سلولی"],
        price: "۲,۷۶۰,۰۰۰ تومان",
        priceNum: 2760000,
        desc: "ماتریکس سینرژیک سه‌فازی کراتین ترکیبی از مونوهیدرات، مالات و نیترات جهت رهایش ارگوژنیک پایدار در طول تمرین.",
        ingredients: "کراتین مونوهیدرات (۳ گرم)، تری-کراتین مالات (۱.۵ گرم)، کراتین نیترات (۱ گرم)، عصاره فلفل سیاه BioPerine®.",
        servingSize: "۵.۵ گرم",
        servingsCount: 50,
        nutrition: [
          { label: "ماتریکس سه‌گانه", value: "۵.۵ گرم", sub: "رهایش چندفازی" },
          { label: "مونوهیدرات", value: "۳ گرم", sub: "پایه سلولی" },
          { label: "تری-مالات", value: "۱.۵ گرم", sub: "چرخه کربس" },
          { label: "کراتین نیترات", value: "۱ گرم", sub: "پمپ عروقی" },
          { label: "بیوپپرین", value: "۵ م‌گ", sub: "افزایش جذب" }
        ],
        sizes: [
          { label: "۱۶۵ گرم", servings: 30, multiplier: 0.68 },
          { label: "۲۷۵ گرم", servings: 50, multiplier: 1 },
          { label: "۵۵۰ گرم", servings: 100, multiplier: 1.82 }
        ],
        defaultSizeIndex: 1
      }
    ]
  },
  {
    id: "whey",
    title: "سری پروتئین وی",
    tagline: "پپتیدهای فیلتر سرد خالص و احتباس سریع نیتروژن",
    items: [
      {
        id: "whey-2000",
        image: "./whey-card.jpg",
        title: ["وی ایزوله", "۲۰۰۰"],
        subtitle: "ایزوله خالص میکروفیلتر سرد",
        tags: ["۲۷ گرم پروتئین", "۶۵ سروینگ", "بدون قند و چربی"],
        price: "۳,۹۰۰,۰۰۰ تومان",
        priceNum: 3900000,
        desc: "پروتئین وی ایزوله خالص میکروفیلتر شده با جریان متقاطع سرد با چربی و لاکتوز نزدیک به صفر و رهایش فوری نیتروژن پس از تمرین.",
        ingredients: "پروتئین وی ایزوله میکروفیلتر سرد (CFM)، لسیتین آفتابگردان، آنزیم‌های گوارشی بروملین و پاپائین، استویا طبیعی.",
        servingSize: "۳۰ گرم",
        servingsCount: 65,
        nutrition: [
          { label: "پروتئین ایزوله", value: "۲۷ گرم", sub: "۵۴٪ نیاز روزانه" },
          { label: "انرژی", value: "۱۱۰ kcal", sub: "۵.۵٪ نیاز روزانه" },
          { label: "کربوهیدرات", value: "۰.۵ گرم", sub: "کمتر از ۱٪" },
          { label: "چربی و قند", value: "۰ گرم", sub: "بدون لاکتوز" },
          { label: "BCAA طبیعی", value: "۶.۲ گرم", sub: "سنتز عضله" }
        ],
        sizes: [
          { label: "۹۰۰ گرم", servings: 30, multiplier: 0.56 },
          { label: "۱.۹۵ کیلوگرم", servings: 65, multiplier: 1 },
          { label: "۲.۷ کیلوگرم", servings: 90, multiplier: 1.32 },
          { label: "۴.۵ کیلوگرم", servings: 150, multiplier: 2.05 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "hydro-whey-2500",
        image: "./whey-card.jpg",
        title: ["هیدرو وی", "۲۵۰۰"],
        subtitle: "هیدرولیز شده آنزیمی",
        tags: ["۳۰ گرم پروتئین", "۵۵ سروینگ", "جذب فوق‌سریع"],
        price: "۴,۲۰۰,۰۰۰ تومان",
        priceNum: 4200000,
        desc: "پیوندهای پپتیدی پیش‌هضم شده آنزیمی که جذب فوری به فیبرهای عضلانی تخلیه‌شده را تضمین می‌کنند.",
        ingredients: "ایزوله وی هیدرولیز شده (Optipep®)، دی و تری‌پپتیدهای فعال، ال-لوسین افزوده، کمپلکس آنزیمی.",
        servingSize: "۳۳ گرم",
        servingsCount: 55,
        nutrition: [
          { label: "پروتئین هیدرولیز", value: "۳۰ گرم", sub: "۶۰٪ نیاز روزانه" },
          { label: "انرژی", value: "۱۲۴ kcal", sub: "۶٪ نیاز روزانه" },
          { label: "لوسین آزاد", value: "۳.۸ گرم", sub: "محرک mTOR" },
          { label: "قند و لاکتوز", value: "۰ گرم", sub: "پیش‌هضم‌شده" },
          { label: "زمان جذب", value: "۱۵ دقیقه", sub: "فوق‌سریع" }
        ],
        sizes: [
          { label: "۱ کیلوگرم", servings: 30, multiplier: 0.6 },
          { label: "۱.۸ کیلوگرم", servings: 55, multiplier: 1 },
          { label: "۳.۶ کیلوگرم", servings: 110, multiplier: 1.85 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "casein-1800",
        image: "./whey-card.jpg",
        title: ["کازئین شبانه", "۱۸۰۰"],
        subtitle: "میسلار با رهایش آهسته ۸ ساعته",
        tags: ["۲۴ گرم پروتئین", "۶۰ سروینگ", "ضد کاتابولیک شبانه"],
        price: "۳,۶۰۰,۰۰۰ تومان",
        priceNum: 3600000,
        desc: "کازئین میسلار طبیعی که رهایش پیوسته و تدریجی اسیدهای آمینه را در طول ۸ ساعت خواب شبانه فراهم می‌سازد.",
        ingredients: "کازئین میسلار خالص فیلترشده، کلسیم طبیعی شیر، ال-گلوتامین، عصاره وانیل ماداگاسکار.",
        servingSize: "۳۲ گرم",
        servingsCount: 60,
        nutrition: [
          { label: "کازئین میسلار", value: "۲۴ گرم", sub: "۴۸٪ نیاز روزانه" },
          { label: "رهایش آمینو", value: "۸ ساعت", sub: "ضد کاتابولیک" },
          { label: "کلسیم طبیعی", value: "۵۰۰ م‌گ", sub: "۵۰٪ نیاز روزانه" },
          { label: "گلوتامین", value: "۵ گرم", sub: "ریکاوری شبانه" },
          { label: "قند افزوده", value: "۰ گرم", sub: "۰٪ نیاز روزانه" }
        ],
        sizes: [
          { label: "۹۶۰ گرم", servings: 30, multiplier: 0.58 },
          { label: "۱.۹۲ کیلوگرم", servings: 60, multiplier: 1 },
          { label: "۳.۸ کیلوگرم", servings: 120, multiplier: 1.88 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "mass-gainer-4500",
        image: "./whey-card.jpg",
        title: ["مس گینر", "۴۵۰۰"],
        subtitle: "کالری پاک از منابع کامل غذایی",
        tags: ["۵۰ گرم پروتئین", "۱۱۰۰ کالری", "کربوهیدرات پاک"],
        price: "۴,۱۴۰,۰۰۰ تومان",
        priceNum: 4140000,
        desc: "گینر تمیز با چگالی بالا متشکل از آرد جو دوسر کامل، پودر سیب‌زمینی شیرین و ایزوله چندمرحله‌ای بدون شکر اضافی.",
        ingredients: "ایزوله وی و کازئین، آرد جو دوسر ارگانیک، پودر سیب‌زمینی شیرین، روغن MCT نارگیل، ۲۴ ویتامین و ماده معدنی.",
        servingSize: "۲۸۰ گرم",
        servingsCount: 20,
        nutrition: [
          { label: "انرژی پاک", value: "۱۱۰۰ kcal", sub: "حجم باکیفیت" },
          { label: "پروتئین چندفازی", value: "۵۰ گرم", sub: "۱۰۰٪ نیاز روزانه" },
          { label: "کربوهیدرات پیچیده", value: "۱۹۵ گرم", sub: "جو دوسر و یام" },
          { label: "چربی MCT", value: "۹ گرم", sub: "انرژی پایدار" },
          { label: "شکر مصنوعی", value: "۰ گرم", sub: "بدون افت قند" }
        ],
        sizes: [
          { label: "۲.۸ کیلوگرم", servings: 10, multiplier: 0.58 },
          { label: "۵.۶ کیلوگرم", servings: 20, multiplier: 1 },
          { label: "۸.۴ کیلوگرم", servings: 30, multiplier: 1.42 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "post-surge-protein",
        image: "./whey-card.jpg",
        title: ["پست سرج", "ماتریکس"],
        subtitle: "فرمول جامع پروتئین و گلیکوژن",
        tags: ["۳۵ گرم پروتئین", "۴۰ گرم کربوهیدرات", "الکترولیت‌ها"],
        price: "۳,۳۰۰,۰۰۰ تومان",
        priceNum: 3300000,
        desc: "فرمول پس از تمرین همه کاره ترکیبی از ایزوله خالص، دکسترین حلقوی خوش‌جذب و پپتیدهای گلوتامین.",
        ingredients: "پروتئین وی ایزوله، دکسترین حلقوی خوشه‌ای (Cluster Dextrin®)، پپتید گلوتامین، الکترولیت‌های سیترات.",
        servingSize: "۸۲ گرم",
        servingsCount: 30,
        nutrition: [
          { label: "پروتئین ایزوله", value: "۳۵ گرم", sub: "۷۰٪ نیاز روزانه" },
          { label: "دکسترین حلقوی", value: "۴۰ گرم", sub: "شارژ گلیکوژن" },
          { label: "گلوتامین", value: "۵ گرم", sub: "ترمیم بافت" },
          { label: "الکترولیت", value: "۸۵۰ م‌گ", sub: "تعادل یونی" },
          { label: "انرژی", value: "۳۰۰ kcal", sub: "پنجره آنابولیک" }
        ],
        sizes: [
          { label: "۱.۲ کیلوگرم", servings: 15, multiplier: 0.58 },
          { label: "۲.۴۶ کیلوگرم", servings: 30, multiplier: 1 },
          { label: "۴.۹ کیلوگرم", servings: 60, multiplier: 1.84 }
        ],
        defaultSizeIndex: 1
      }
    ]
  },
  {
    id: "energy",
    title: "سری پمپ، انرژی و قبل تمرین",
    tagline: "تمرکز ذهنی، گشادکننده عروق اکسید نیتریک و استقامت عضلانی",
    items: [
      {
        id: "pre-workout-300",
        image: "./creatine-orange.jpg",
        title: ["پری-ورک‌اوت", "۳۰۰"],
        subtitle: "ماتریکس تمرکز عصبی لیزری",
        tags: ["۳۰۰ م‌گ کافئین", "۶ گرم سیترولین", "۳۰ سروینگ"],
        price: "۲,۷۰۰,۰۰۰ تومان",
        priceNum: 2700000,
        desc: "کاتالیزور قدرتمند حاوی ۳۰۰ میلی‌گرم کافئین طبیعی، Alpha-GPC، ال-تیروزین و ۶۰۰۰ میلی‌گرم ال-سیترولین خالص برای اوج انرژی.",
        ingredients: "ال-سیترولین خالص، بتا-آلانین CarnoSyn®، کافئین انهیدروس و دی-کافئین مالات، Alpha-GPC، ال-تیروزین.",
        servingSize: "۱۶ گرم",
        servingsCount: 30,
        nutrition: [
          { label: "ال-سیترولین", value: "۶ گرم", sub: "پمپ عروقی" },
          { label: "بتا-آلانین", value: "۳.۲ گرم", sub: "استقامت" },
          { label: "کافئین دوفازی", value: "۳۰۰ م‌گ", sub: "انرژی بدون افت" },
          { label: "Alpha-GPC", value: "۳۰۰ م‌گ", sub: "تمرکز عصبی" },
          { label: "قند و کالری", value: "۰", sub: "۰٪ نیاز روزانه" }
        ],
        sizes: [
          { label: "۲۴۰ گرم", servings: 15, multiplier: 0.58 },
          { label: "۴۸۰ گرم", servings: 30, multiplier: 1 },
          { label: "۹۶۰ گرم", servings: 60, multiplier: 1.85 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "pump-serum-zero",
        image: "./creatine-orange.jpg",
        title: ["پمپ سرم", "زیرو"],
        subtitle: "اکسید نیتریک فاقد محرک",
        tags: ["نیتروسیجین پتنت", "۴۰ سروینگ", "فاقد کافئین"],
        price: "۲,۵۸۰,۰۰۰ تومان",
        priceNum: 2580000,
        desc: "فرمول اتساع عروقی بدون کافئین با Nitrosigine و گلیسرول HydroMax برای پمپ فوق‌العاده و رگ‌سازی عضلانی.",
        ingredients: "Nitrosigine®، گلیسرول HydroMax®، ال-سیترولین مالات، عصاره چغندر قرمز استاندارد شده، ویتامین C.",
        servingSize: "۱۴ گرم",
        servingsCount: 40,
        nutrition: [
          { label: "سیترولین مالات", value: "۶ گرم", sub: "اکسید نیتریک" },
          { label: "گلیسرول پلاس", value: "۳ گرم", sub: "هایپرهیدراتاسیون" },
          { label: "نیتروسیجین", value: "۱.۵ گرم", sub: "رگ‌سازی فوری" },
          { label: "کافئین", value: "۰ م‌گ", sub: "مناسب شب" },
          { label: "ویتامین C", value: "۲۵۰ م‌گ", sub: "۲۷۷٪ نیاز روزانه" }
        ],
        sizes: [
          { label: "۲۸۰ گرم", servings: 20, multiplier: 0.6 },
          { label: "۵۶۰ گرم", servings: 40, multiplier: 1 },
          { label: "۸۴۰ گرم", servings: 60, multiplier: 1.4 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "citrulline-6000",
        image: "./creatine-orange.jpg",
        title: ["سیترولین", "۶۰۰۰"],
        subtitle: "تخمیری مالات ۲:۱",
        tags: ["۶ گرم در هر سرو", "۶۰ سروینگ", "هایپرمیا عضلانی"],
        price: "۲,۱۰۰,۰۰۰ تومان",
        priceNum: 2100000,
        desc: "ال-سیترولین مالات تخمیری با حداکثر دوز برای افزایش سطح آرژنین خون و اکسیژن‌رسانی بهتر به عضلات.",
        ingredients: "۱۰۰٪ ال-سیترولین دی‌ال-مالات نسبت ۲:۱ تخمیر شده از منابع گیاهی.",
        servingSize: "۶ گرم",
        servingsCount: 60,
        nutrition: [
          { label: "سیترولین مالات", value: "۶ گرم", sub: "نسبت ۲:۱" },
          { label: "ال-سیترولین آزاد", value: "۴ گرم", sub: "آرژنین پلاسما" },
          { label: "اسید مالیک", value: "۲ گرم", sub: "تولید ATP" },
          { label: "کافئین و قند", value: "۰", sub: "فاقد محرک" },
          { label: "خلوص", value: "۱۰۰٪", sub: "تخمیر گیاهی" }
        ],
        sizes: [
          { label: "۱۸۰ گرم", servings: 30, multiplier: 0.6 },
          { label: "۳۶۰ گرم", servings: 60, multiplier: 1 },
          { label: "۷۲۰ گرم", servings: 120, multiplier: 1.82 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "beta-alanine-3200",
        image: "./creatine-orange.jpg",
        title: ["بتا-آلانین", "۳۲۰۰"],
        subtitle: "بافر اسید لاکتیک CarnoSyn",
        tags: ["۳.۲ گرم در سرو", "۹۰ سروینگ", "کارنوزین خالص"],
        price: "۱,۹۸۰,۰۰۰ تومان",
        priceNum: 1980000,
        desc: "بتا-آلانین دارای تاییدیه CarnoSyn طراحی‌شده جهت افزایش کارنوزین عضلانی و به تعویق انداختن خستگی در تمرینات پرفشار.",
        ingredients: "۱۰۰٪ بتا-آلانین خالص با گرید بالینی CarnoSyn®، بدون هیچ‌گونه پرکننده.",
        servingSize: "۳.۲ گرم",
        servingsCount: 90,
        nutrition: [
          { label: "بتا-آلانین", value: "۳.۲ گرم", sub: "دوز بالینی" },
          { label: "افزایش کارنوزین", value: "+۶۴٪", sub: "تست بالینی" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "قند و چربی", value: "۰ گرم", sub: "خالص" },
          { label: "گواهینامه", value: "CarnoSyn", sub: "پتنت رسمی" }
        ],
        sizes: [
          { label: "۱۵۰ گرم", servings: 46, multiplier: 0.62 },
          { label: "۲۸۸ گرم", servings: 90, multiplier: 1 },
          { label: "۵۷۶ گرم", servings: 180, multiplier: 1.8 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "carnitine-3000",
        image: "./creatine-orange.jpg",
        title: ["ال-کارنیتین", "۳۰۰۰"],
        subtitle: "محلول انتقال اسیدهای چرب",
        tags: ["۳۰۰۰ میلی‌گرم", "۳۲ سروینگ", "جذب سریع مایع"],
        price: "۱,۶۸۰,۰۰۰ تومان",
        priceNum: 1680000,
        desc: "ال-کارنیتین مایع با قدرت بالا جهت تسهیل انتقال اسیدهای چرب به درون میتوکندری و تبدیل چربی به انرژی پاک.",
        ingredients: "ال-کارنیتین مایع خالص Carnipure®، ویتامین B5 (پانتوتنیک اسید)، عصاره چای سبز، استویا طبیعی.",
        servingSize: "۱۵ میلی‌لیتر",
        servingsCount: 32,
        nutrition: [
          { label: "ال-کارنیتین", value: "۳۰۰۰ م‌گ", sub: "فرم Carnipure" },
          { label: "ویتامین B5", value: "۱۰ م‌گ", sub: "۲۰۰٪ نیاز روزانه" },
          { label: "شکر افزوده", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "کالری", value: "۰", sub: "چربی‌سوز پاک" },
          { label: "جذب مایع", value: "۹۸٪", sub: "فراهمی زیستی" }
        ],
        sizes: [
          { label: "۲۴۰ م‌ل", servings: 16, multiplier: 0.6 },
          { label: "۴۸۰ م‌ل", servings: 32, multiplier: 1 },
          { label: "۹۶۰ م‌ل", servings: 64, multiplier: 1.82 }
        ],
        defaultSizeIndex: 1
      }
    ]
  },
  {
    id: "recovery",
    title: "سری آمینو و ریکاوری",
    tagline: "فراهمی زیستی فوری، مهار کاتابولیسم و سلامت مفاصل",
    items: [
      {
        id: "bcaa-8000",
        image: "./creatine-card.jpg",
        title: ["بی‌سی‌ای‌ای", "۸۰۰۰"],
        subtitle: "تخمیری فوری نسبت ۲:۱:۱",
        tags: ["۸ گرم BCAA", "۵۰ سروینگ", "الکترولیت دریایی"],
        price: "۲,۲۲۰,۰۰۰ تومان",
        priceNum: 2220000,
        desc: "اسیدهای آمینه شاخه‌دار بر پایه تخمیر گیاهی تقویت‌شده با الکترولیت‌های دریایی Aquamin و عصاره آب نارگیل.",
        ingredients: "ال-لوسین (۴ گرم)، ال-ایزولوسین (۲ گرم)، ال-والین (۲ گرم)، کمپلکس مواد معدنی دریایی Aquamin®.",
        servingSize: "۱۲ گرم",
        servingsCount: 50,
        nutrition: [
          { label: "مجموع BCAA", value: "۸ گرم", sub: "نسبت ۲:۱:۱" },
          { label: "ال-لوسین", value: "۴ گرم", sub: "سنتز پروتئین" },
          { label: "الکترولیت دریایی", value: "۵۰۰ م‌گ", sub: "آبرسانی" },
          { label: "قند و کربوهیدرات", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "منبع تخمیر", value: "وگان", sub: "گیاهی خالص" }
        ],
        sizes: [
          { label: "۳۰۰ گرم", servings: 25, multiplier: 0.58 },
          { label: "۶۰۰ گرم", servings: 50, multiplier: 1 },
          { label: "۱.۲ کیلوگرم", servings: 100, multiplier: 1.85 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "eaa-complete-9000",
        image: "./creatine-card.jpg",
        title: ["ماتریکس EAA", "۹۰۰۰"],
        subtitle: "طیف کامل ۹ اسید آمینه ضروری",
        tags: ["۹ آمینواسید کامل", "۴۵ سروینگ", "تخمیر وگان"],
        price: "۲,۴۰۰,۰۰۰ تومان",
        priceNum: 2400000,
        desc: "طیف کامل ۹ اسید آمینه ضروری فرموله شده برای سنتز حداکثری پروتئین عضلانی و جلوگیری از تحلیل عضلات.",
        ingredients: "لوسین، ایزولوسین، والین، لیزین، ترئونین، فنیل‌آلانین، متیونین، هیستیدین، تریپتوفان + ویتامین B6.",
        servingSize: "۱۳ گرم",
        servingsCount: 45,
        nutrition: [
          { label: "آمینو ضروری EAA", value: "۹ گرم", sub: "۹ نوع کامل" },
          { label: "مجموع BCAA", value: "۵.۵ گرم", sub: "درون EAA" },
          { label: "ال-لیزین", value: "۱.۴ گرم", sub: "ترمیم بافت" },
          { label: "ویتامین B6", value: "۵ م‌گ", sub: "۲۹۴٪ نیاز روزانه" },
          { label: "قند", value: "۰ گرم", sub: "فاقد کالری اضافه" }
        ],
        sizes: [
          { label: "۳۲۵ گرم", servings: 25, multiplier: 0.62 },
          { label: "۵۸۵ گرم", servings: 45, multiplier: 1 },
          { label: "۱.۱۷ کیلوگرم", servings: 90, multiplier: 1.85 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "glutamine-1000",
        image: "./whey-card.jpg",
        title: ["ال-گلوتامین", "۱۰۰۰"],
        subtitle: "پپتید ریکاوری تخمیری",
        tags: ["۵ گرم در هر سرو", "۱۰۰ سروینگ", "تقویت سیستم ایمنی"],
        price: "۱,۸۰۰,۰۰۰ تومان",
        priceNum: 1800000,
        desc: "ال-گلوتامین تخمیری فوق خالص حامی ترمیم دیواره روده، بازسازی گلیکوژن و سلامت سیستم دفاعی بدن.",
        ingredients: "۱۰۰٪ ال-گلوتامین میکرونیزه تخمیری گرید دارویی (Kyowa Quality®).",
        servingSize: "۵ گرم",
        servingsCount: 100,
        nutrition: [
          { label: "ال-گلوتامین", value: "۵ گرم", sub: "گرید کیووا" },
          { label: "کالری", value: "۲۰ kcal", sub: "۱٪ نیاز روزانه" },
          { label: "قند و چربی", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "مش ذرات", value: "۲۰۰", sub: "انحلال فوری" },
          { label: "خلوص", value: "۱۰۰٪", sub: "تاییدیه HPLC" }
        ],
        sizes: [
          { label: "۲۵۰ گرم", servings: 50, multiplier: 0.6 },
          { label: "۵۰۰ گرم", servings: 100, multiplier: 1 },
          { label: "۱ کیلوگرم", servings: 200, multiplier: 1.82 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "hmb-1000",
        image: "./creatine-card.jpg",
        title: ["سپر HMB", "۱۰۰۰"],
        subtitle: "متابولیت مهارکننده تحلیل عضلانی",
        tags: ["۱۰۰۰ میلی‌گرم", "۱۲۰ کپسول", "حفظ عضلات خشک"],
        price: "۱,۷۴۰,۰۰۰ تومان",
        priceNum: 1740000,
        desc: "کلسیم بتا-هیدروکسی بتا-متیل‌بوتیرات تایید شده بالینی جهت محافظت از عضلات در دوره‌های کات و رژیم‌های سخت.",
        ingredients: "کلسیم HMB خالص، ویتامین D3 (۱۰۰۰ واحد بین‌المللی)، کپسول گیاهی سلولزی.",
        servingSize: "۲ کپسول",
        servingsCount: 60,
        nutrition: [
          { label: "کلسیم HMB", value: "۱۰۰۰ م‌گ", sub: "ضد کاتابولیسم" },
          { label: "ویتامین D3", value: "۱۰۰۰ IU", sub: "۱۲۵٪ نیاز روزانه" },
          { label: "کلسیم", value: "۱۴۰ م‌گ", sub: "۱۱٪ نیاز روزانه" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "نوع کپسول", value: "گیاهی", sub: "فاقد ژلاتین" }
        ],
        sizes: [
          { label: "۶۰ کپسول", servings: 30, multiplier: 0.58 },
          { label: "۱۲۰ کپسول", servings: 60, multiplier: 1 },
          { label: "۲۴۰ کپسول", servings: 120, multiplier: 1.82 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "electrolyte-fuel",
        image: "./creatine-orange.jpg",
        title: ["الکترولیت", "هیدرا"],
        subtitle: "هیدراتاسیون با املاح اقیانوسی",
        tags: ["۵ ماده معدنی یونی", "۶۰ سروینگ", "آبرسانی سریع"],
        price: "۱,۵۰۰,۰۰۰ تومان",
        priceNum: 1500000,
        desc: "فرمول هیدراتاسیون پیشرفته با الکترولیت‌های یونی اقیانوسی جهت پیشگیری از گرفتگی عضلات، تعادل مایعات و انعطاف مفاصل.",
        ingredients: "پتاسیم سیترات، سدیم دریایی صورتی، منیزیم بیس‌گلیسینات، کلسیم لاکتات، تائورین و ویتامین C.",
        servingSize: "۶.۵ گرم",
        servingsCount: 60,
        nutrition: [
          { label: "پتاسیم یونی", value: "۴۰۰ م‌گ", sub: "۹٪ نیاز روزانه" },
          { label: "سدیم هیمالیا", value: "۳۵۰ م‌گ", sub: "تعادل آب" },
          { label: "منیزیم کلاته", value: "۱۲۰ م‌گ", sub: "۲۹٪ نیاز روزانه" },
          { label: "تائورین", value: "۱۰۰۰ م‌گ", sub: "جلوگیری از کرامپ" },
          { label: "قند", value: "۰ گرم", sub: "۰٪ نیاز روزانه" }
        ],
        sizes: [
          { label: "۱۹۵ گرم", servings: 30, multiplier: 0.6 },
          { label: "۳۹۰ گرم", servings: 60, multiplier: 1 },
          { label: "۷۸۰ گرم", servings: 120, multiplier: 1.8 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "ashwagandha-ksm",
        image: "./creatine-card.jpg",
        title: ["آشواگاندا", "KSM-66"],
        subtitle: "عصاره ریشه کامل ارگانیک",
        tags: ["۶۰۰ میلی‌گرم", "۶۰ کپسول", "تعادل کورتیزول و خواب"],
        price: "۱,۶۲۰,۰۰۰ تومان",
        priceNum: 1620000,
        desc: "عصاره ریشه خالص آشواگاندا KSM-66 استاندارد شده بالینی برای کاهش سطح کورتیزول، استرس و بهبود ریکاوری عصبی.",
        ingredients: "عصاره ریشه آشواگاندا ارگانیک KSM-66® (استاندارد ۵٪ وایتانولید)، عصاره فلفل سیاه BioPerine®.",
        servingSize: "۲ کپسول",
        servingsCount: 30,
        nutrition: [
          { label: "آشواگاندا KSM-66", value: "۶۰۰ م‌گ", sub: "استاندارد ۵٪" },
          { label: "وایتانولید فعال", value: "۳۰ م‌گ", sub: "کاهش کورتیزول" },
          { label: "بیوپپرین", value: "۵ م‌گ", sub: "جذب حداکثری" },
          { label: "گواهی ارگانیک", value: "USDA", sub: "ریشه خالص" },
          { label: "کالری", value: "۰", sub: "فاقد گلوتن" }
        ],
        sizes: [
          { label: "۶۰ کپسول", servings: 30, multiplier: 1 },
          { label: "۱۲۰ کپسول", servings: 60, multiplier: 1.85 },
          { label: "۱۸۰ کپسول", servings: 90, multiplier: 2.6 }
        ],
        defaultSizeIndex: 0
      },
      {
        id: "zma-night-formula",
        image: "./creatine-orange.jpg",
        title: ["زد‌ام‌ای شبانه", "خواب عمیق"],
        subtitle: "کمپلکس آنابولیک ریکاوری",
        tags: ["روی و منیزیم", "۹۰ کپسول", "خواب عمیق REM"],
        price: "۱,۵۰۰,۰۰۰ تومان",
        priceNum: 1500000,
        desc: "روی مونو متیونین، منیزیم آسپارتات و ویتامین B6 جهت ترشح طبیعی هورمون‌های ترمیمی و خواب باکیفیت شبانه.",
        ingredients: "زینک مونومتیونین و آسپارتات، منیزیم آسپارتات، ویتامین B6 (پیریدوکسین HCL)، ال-تیانین.",
        servingSize: "۳ کپسول",
        servingsCount: 30,
        nutrition: [
          { label: "منیزیم آسپارتات", value: "۴۵۰ م‌گ", sub: "۱۰۷٪ نیاز روزانه" },
          { label: "زینک مونو", value: "۳۰ م‌گ", sub: "۲۷۳٪ نیاز روزانه" },
          { label: "ویتامین B6", value: "۱۰.۵ م‌گ", sub: "۶۱۸٪ نیاز روزانه" },
          { label: "ال-تیانین", value: "۱۰۰ م‌گ", sub: "آرامش عصبی" },
          { label: "کالری", value: "۰", sub: "فاقد ملاتونین" }
        ],
        sizes: [
          { label: "۹۰ کپسول", servings: 30, multiplier: 1 },
          { label: "۱۸۰ کپسول", servings: 60, multiplier: 1.82 }
        ],
        defaultSizeIndex: 0
      },
      {
        id: "multivitamin-elite",
        image: "./whey-card.jpg",
        title: ["مولتی الیت", "پرو"],
        subtitle: "پک ریزمغذی‌های ورزشکاران",
        tags: ["۳۲ ماده مغذی", "۶۰ سروینگ", "مواد معدنی کلاته"],
        price: "۱,۹۲۰,۰۰۰ تومان",
        priceNum: 1920000,
        desc: "مولتی‌ویتامین پیشرفته با املاح کلاته با جذب حداکثری جهت شارژ مجدد آنزیم‌های متابولیک و ایمنی بدن.",
        ingredients: "ویتامین‌های گروه B با دوز فعال، ویتامین D3 + K2، املاح کلاته TRAACS®، آنزیم‌های گوارشی و لوتئین.",
        servingSize: "۲ قرص",
        servingsCount: 30,
        nutrition: [
          { label: "مجموع ریزمغذی", value: "۳۲ نوع", sub: "طیف کامل" },
          { label: "ویتامین D3", value: "۲۰۰۰ IU", sub: "۲۵۰٪ نیاز روزانه" },
          { label: "کمپلکس B", value: "۱۰۰٪+", sub: "متابولیسم انرژی" },
          { label: "آنتی‌اکسیدان", value: "۴۵۰ م‌گ", sub: "محافظ سلولی" },
          { label: "املاح کلاته", value: "TRAACS", sub: "جذب بالا" }
        ],
        sizes: [
          { label: "۶۰ قرص", servings: 30, multiplier: 1 },
          { label: "۱۲۰ قرص", servings: 60, multiplier: 1.85 }
        ],
        defaultSizeIndex: 0
      }
    ]
  }
];
