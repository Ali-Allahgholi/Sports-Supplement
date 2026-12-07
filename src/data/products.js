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
    ],
    extraItems: [
      {
        id: "creatine-alkalyn",
        image: "./creatine-card.jpg",
        title: ["کری-آلکالین", "pH ۱۲"],
        subtitle: "کراتین بافرشده بدون تبدیل به کراتینین",
        tags: ["بافر pH ۱۲", "۶۰ سروینگ", "بدون نیاز به بارگیری"],
        price: "۲,۴۶۰,۰۰۰ تومان",
        priceNum: 2460000,
        desc: "فرمول بافرشده Kre-Alkalyn با پایداری کامل در اسید معده و جذب مستقیم بدون نیاز به دوره بارگیری.",
        ingredients: "کراتین مونوهیدرات بافرشده Kre-Alkalyn®، کربنات سدیم دارویی.",
        servingSize: "۳ گرم",
        servingsCount: 60,
        nutrition: [
          { label: "کری-آلکالین", value: "۳ گرم", sub: "پایداری pH ۱۲" },
          { label: "تبدیل به کراتینین", value: "۰٪", sub: "جذب کامل" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "قند و چربی", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "بارگیری", value: "بدون نیاز", sub: "اثرگذاری فوری" }
        ],
        sizes: [
          { label: "۱۸۰ گرم", servings: 60, multiplier: 1 },
          { label: "۳۶۰ گرم", servings: 120, multiplier: 1.85 }
        ],
        defaultSizeIndex: 0
      },
      {
        id: "creatine-ethyl-ester",
        image: "./creatine-card.jpg",
        title: ["کراتین CEE", "اتیل استر"],
        subtitle: "نفوذپذیری سریع غشای سلولی",
        tags: ["۳ گرم در سرو", "۷۰ سروینگ", "جذب سریع"],
        price: "۲,۲۸۰,۰۰۰ تومان",
        priceNum: 2280000,
        desc: "کراتین متصل به گروه اتیل استر برای عبور مستقیم از غشای لیپیدی سلول‌های عضلانی.",
        ingredients: "کراتین اتیل استر هیدروکلراید خالص با گرید آزمایشگاهی.",
        servingSize: "۳ گرم",
        servingsCount: 70,
        nutrition: [
          { label: "کراتین اتیل استر", value: "۳ گرم", sub: "نفوذ لیپیدی" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "کربوهیدرات", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "احتباس آب", value: "حداقل", sub: "عضله خشک" },
          { label: "خلوص", value: "۹۹.۵٪", sub: "تاییدیه HPLC" }
        ],
        sizes: [
          { label: "۲۱۰ گرم", servings: 70, multiplier: 1 },
          { label: "۴۲۰ گرم", servings: 140, multiplier: 1.82 }
        ],
        defaultSizeIndex: 0
      },
      {
        id: "creatine-pyruvate",
        image: "./creatine-card.jpg",
        title: ["کراتین پیرووات", "پاور"],
        subtitle: "ترکیب کراتین و اسید پیروویک",
        tags: ["قدرت + استقامت", "۵۰ سروینگ", "کاتالیزور هوازی"],
        price: "۲,۵۸۰,۰۰۰ تومان",
        priceNum: 2580000,
        desc: "ترکیب سینرژیک کراتین و پیرووات جهت افزایش هم‌زمان توان بی‌هوازی و استقامت هوازی.",
        ingredients: "کراتین پیرووات خالص (۶۰٪ کراتین، ۴۰٪ اسید پیروویک).",
        servingSize: "۵ گرم",
        servingsCount: 50,
        nutrition: [
          { label: "کراتین پیرووات", value: "۵ گرم", sub: "دومسیره" },
          { label: "کراتین فعال", value: "۳ گرم", sub: "انفجار قدرت" },
          { label: "پیرووات", value: "۲ گرم", sub: "انرژی هوازی" },
          { label: "قند", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "انحلال", value: "۱۰۰٪", sub: "فوری" }
        ],
        sizes: [
          { label: "۲۵۰ گرم", servings: 50, multiplier: 1 },
          { label: "۵۰۰ گرم", servings: 100, multiplier: 1.85 }
        ],
        defaultSizeIndex: 0
      },
      {
        id: "creatine-capsules-3000",
        image: "./creatine-card.jpg",
        title: ["کپسول کراتین", "۳۰۰۰"],
        subtitle: "دوز دقیق و حمل آسان",
        tags: ["۱۲۰ کپسول", "۴۰ سروینگ", "بدون نیاز به شیکر"],
        price: "۱,۹۸۰,۰۰۰ تومان",
        priceNum: 1980000,
        desc: "کپسول‌های کراتین مونوهیدرات میکرونیزه با دوز دقیق برای ورزشکاران در سفر و تمرینات خارج از باشگاه.",
        ingredients: "کراتین مونوهیدرات میکرونیزه، کپسول گیاهی HPMC.",
        servingSize: "۴ کپسول",
        servingsCount: 30,
        nutrition: [
          { label: "کراتین مونوهیدرات", value: "۳ گرم", sub: "گرید دارویی" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "نوع کپسول", value: "گیاهی", sub: "حلال و وگان" },
          { label: "قند و چربی", value: "۰ گرم", sub: "خالص" },
          { label: "مش پودر", value: "۲۰۰", sub: "جذب سریع" }
        ],
        sizes: [
          { label: "۱۲۰ کپسول", servings: 30, multiplier: 1 },
          { label: "۲۴۰ کپسول", servings: 60, multiplier: 1.82 }
        ],
        defaultSizeIndex: 0
      },
      {
        id: "creatine-gluconate",
        image: "./creatine-card.jpg",
        title: ["کراتین گلوکونات", "جذب سریع"],
        subtitle: "پیوند مولکولی با گلوکز فعال",
        tags: ["جذب انسولینی", "۶۰ سروینگ", "حجم سلولی"],
        price: "۲,۳۴۰,۰۰۰ تومان",
        priceNum: 2340000,
        desc: "کراتین متصل به مولکول گلوکونات جهت انتقال سریع‌تر به داخل میوسیت‌ها بدون نیاز به قند اضافی.",
        ingredients: "کراتین گلوکونات خالص میکرونیزه، عصاره دارچین جهت حساسیت انسولینی.",
        servingSize: "۵ گرم",
        servingsCount: 60,
        nutrition: [
          { label: "کراتین گلوکونات", value: "۵ گرم", sub: "انتقال سریع" },
          { label: "قند آزاد", value: "۰ گرم", sub: "پیوند مولکولی" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "حلالیت", value: "۹۹٪", sub: "بدون ته‌نشینی" },
          { label: "خلوص", value: "۹۹.۸٪", sub: "آزمایشگاهی" }
        ],
        sizes: [
          { label: "۳۰۰ گرم", servings: 60, multiplier: 1 },
          { label: "۶۰۰ گرم", servings: 120, multiplier: 1.84 }
        ],
        defaultSizeIndex: 0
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
    ],
    extraItems: [
      {
        id: "whey-concentrate-gold",
        image: "./whey-card.jpg",
        title: ["وی کنسانتره", "گلد ۸۰٪"],
        subtitle: "پروتئین کامل با طعم و بافت غنی",
        tags: ["۲۴ گرم پروتئین", "۷۰ سروینگ", "بافت خامه‌ای"],
        price: "۳,۴۲۰,۰۰۰ تومان",
        priceNum: 3420000,
        desc: "پروتئین وی کنسانتره غنی از فاکتورهای رشد طبیعی IGF-1 و ایمونوگلوبولین‌ها با طعم بی‌نظیر.",
        ingredients: "پروتئین وی کنسانتره WPC80، پودر کاکائو هلندی، لسیتین آفتابگردان، آنزیم لاکتاز.",
        servingSize: "۳۲ گرم",
        servingsCount: 70,
        nutrition: [
          { label: "پروتئین وی", value: "۲۴ گرم", sub: "۴۸٪ نیاز روزانه" },
          { label: "انرژی", value: "۱۲۶ kcal", sub: "۶٪ نیاز روزانه" },
          { label: "کربوهیدرات", value: "۲.۵ گرم", sub: "کمتر از ۱٪" },
          { label: "چربی", value: "۱.۸ گرم", sub: "طبیعی شیر" },
          { label: "BCAA", value: "۵.۵ گرم", sub: "ریکاوری" }
        ],
        sizes: [
          { label: "۹۰۰ گرم", servings: 28, multiplier: 0.55 },
          { label: "۲.۲۷ کیلوگرم", servings: 70, multiplier: 1 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "beef-protein-iso",
        image: "./whey-card.jpg",
        title: ["بیف پروتئین", "ایزوله ۳۰۰۰"],
        subtitle: "پروتئین هیدرولیزشده گوشت فاقد لاکتوز",
        tags: ["۲۸ گرم پروتئین", "۶۰ سروینگ", "۱۰۰٪ بدون لبنیات"],
        price: "۳,۷۸۰,۰۰۰ تومان",
        priceNum: 3780000,
        desc: "پروتئین ایزوله و هیدرولیزشده گوشت خالص بدون چربی، کلسترول و لاکتوز، مناسب افراد حساس به لبنیات.",
        ingredients: "پپتیدهای ایزوله گوشت گاو، کراتین طبیعی، اسیدهای آمینه شاخه‌دار.",
        servingSize: "۳۳ گرم",
        servingsCount: 60,
        nutrition: [
          { label: "پروتئین بیف", value: "۲۸ گرم", sub: "۵۶٪ نیاز روزانه" },
          { label: "لاکتوز و لبنیات", value: "۰ گرم", sub: "ضد حساسیت" },
          { label: "چربی و کلسترول", value: "۰ گرم", sub: "پاک و خالص" },
          { label: "انرژی", value: "۱۱۵ kcal", sub: "۵.۷٪ نیاز روزانه" },
          { label: "کراتین طبیعی", value: "۲ گرم", sub: "تقویت توان" }
        ],
        sizes: [
          { label: "۱ کیلوگرم", servings: 30, multiplier: 0.58 },
          { label: "۲ کیلوگرم", servings: 60, multiplier: 1 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "plant-protein-pea",
        image: "./whey-card.jpg",
        title: ["پروتئین گیاهی", "وگان پرو"],
        subtitle: "ترکیب نخود، برنج قهوه‌ای و کینوا",
        tags: ["۲۵ گرم پروتئین", "۱۰۰٪ وگان", "آمینو کامل"],
        price: "۳,۱۸۰,۰۰۰ تومان",
        priceNum: 3180000,
        desc: "پروتئین گیاهی چندمنبعی با پروفایل اسید آمینه کامل مشابه وی و هضم بسیار سبک.",
        ingredients: "ایزوله پروتئین نخود فرنگی زرد، پروتئین برنج قهوه‌ای ارگانیک، کینوا، آنزیم‌های گیاهی.",
        servingSize: "۳۴ گرم",
        servingsCount: 50,
        nutrition: [
          { label: "پروتئین گیاهی", value: "۲۵ گرم", sub: "۵۰٪ نیاز روزانه" },
          { label: "انرژی", value: "۱۲۰ kcal", sub: "۶٪ نیاز روزانه" },
          { label: "فیبر رژیمی", value: "۳ گرم", sub: "سلامت گوارش" },
          { label: "سویا و لبنیات", value: "۰ گرم", sub: "۱۰۰٪ وگان" },
          { label: "آهن طبیعی", value: "۵ م‌گ", sub: "۲۸٪ نیاز روزانه" }
        ],
        sizes: [
          { label: "۸۵۰ گرم", servings: 25, multiplier: 0.58 },
          { label: "۱.۷ کیلوگرم", servings: 50, multiplier: 1 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "clear-whey-juice",
        image: "./whey-card.jpg",
        title: ["کلیر وی", "آیس‌تی"],
        subtitle: "پروتئین شفاف با طعم آبمیوه خنک",
        tags: ["۲۲ گرم پروتئین", "۹۰ کالری", "شفاف و سبک"],
        price: "۳,۶۶۰,۰۰۰ تومان",
        priceNum: 3660000,
        desc: "ایزوله پروتئین شفاف که به‌جای بافت شیری، طعمی شبیه نوشیدنی میوه‌ای خنک و گوارا دارد.",
        ingredients: "وی ایزوله هیدرولیزشده اسیدی (Clear Whey)، طعم‌دهنده طبیعی هلو و چای سبز.",
        servingSize: "۲۶ گرم",
        servingsCount: 40,
        nutrition: [
          { label: "پروتئین شفاف", value: "۲۲ گرم", sub: "۴۴٪ نیاز روزانه" },
          { label: "انرژی", value: "۹۰ kcal", sub: "۴.۵٪ نیاز روزانه" },
          { label: "چربی", value: "۰ گرم", sub: "فاقد چربی" },
          { label: "شکر", value: "۰ گرم", sub: "بدون قند" },
          { label: "بافت نوشیدنی", value: "شفاف", sub: "غیرشیری" }
        ],
        sizes: [
          { label: "۵۲۰ گرم", servings: 20, multiplier: 0.58 },
          { label: "۱.۰۴ کیلوگرم", servings: 40, multiplier: 1 }
        ],
        defaultSizeIndex: 1
      },
      {
        id: "egg-albumin-pure",
        image: "./whey-card.jpg",
        title: ["آلبومین تخم‌مرغ", "خالص ۱۰۰٪"],
        subtitle: "پروتئین با ارزش بیولوژیکی ۱۰۰",
        tags: ["۲۵ گرم پروتئین", "بدون لاکتوز", "رهایش متوسط"],
        price: "۳,۱۲۰,۰۰۰ تومان",
        priceNum: 3120000,
        desc: "پروتئین خالص سفیده تخم‌مرغ پاستوریزه با رهایش ۳ تا ۴ ساعته و غنی از اسیدهای آمینه گوگرددار.",
        ingredients: "پودر خالص سفیده تخم‌مرغ پاستوریزه (Egg Albumin)، لسیتین.",
        servingSize: "۳۰ گرم",
        servingsCount: 50,
        nutrition: [
          { label: "پروتئین آلبومین", value: "۲۵ گرم", sub: "BV ۱۰۰" },
          { label: "انرژی", value: "۱۰۸ kcal", sub: "۵.۴٪ نیاز روزانه" },
          { label: "چربی", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "لاکتوز", value: "۰ گرم", sub: "فاقد شیر" },
          { label: "رهایش آمینو", value: "۴ ساعت", sub: "متوسط" }
        ],
        sizes: [
          { label: "۷۵۰ گرم", servings: 25, multiplier: 0.58 },
          { label: "۱.۵ کیلوگرم", servings: 50, multiplier: 1 }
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
    ],
    extraItems: [
      {
        id: "aakg-arginine-4000",
        image: "./creatine-orange.jpg",
        title: ["آرژنین AAKG", "۴۰۰۰"],
        subtitle: "آلفا-کتوگلوتارات خالص عروقی",
        tags: ["۴۰۰۰ م‌گ", "۶۰ سروینگ", "گشادکننده عروق"],
        price: "۱,۸۶۰,۰۰۰ تومان",
        priceNum: 1860000,
        desc: "ال-آرژنین آلفا-کتوگلوتارات با جذب بالا جهت افزایش تولید اکسید نیتریک و خون‌رسانی به عضلات.",
        ingredients: "۱۰۰٪ ال-آرژنین آلفا-کتوگلوتارات نسبت ۲:۱.",
        servingSize: "۴ گرم",
        servingsCount: 60,
        nutrition: [
          { label: "AAKG خالص", value: "۴ گرم", sub: "نسبت ۲:۱" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "کافئین", value: "۰ م‌گ", sub: "فاقد محرک" },
          { label: "قند", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "پمپ عروقی", value: "بالا", sub: "اکسید نیتریک" }
        ],
        sizes: [
          { label: "۲۴۰ گرم", servings: 60, multiplier: 1 },
          { label: "۴۸۰ گرم", servings: 120, multiplier: 1.85 }
        ],
        defaultSizeIndex: 0
      },
      {
        id: "thermo-burn-extreme",
        image: "./creatine-orange.jpg",
        title: ["ترمو برن", "اکستریم"],
        subtitle: "کاتالیزور متابولیک و چربی‌سوزی",
        tags: ["۲۵۰ م‌گ کافئین", "عصاره چای سبز", "۶۰ کپسول"],
        price: "۲,۱۶۰,۰۰۰ تومان",
        priceNum: 2160000,
        desc: "ترکیب ترموژنیک دقیق با کافئین، عصاره چای سبز EGCG، ال-تیروزین و فلفل کاین جهت افزایش کالری‌سوزی.",
        ingredients: "کافئین طبیعی، عصاره چای سبز (۵۰٪ EGCG)، ال-تیروزین، بیوپپرین، کرومیوم پیکولینات.",
        servingSize: "۲ کپسول",
        servingsCount: 30,
        nutrition: [
          { label: "کمپلکس ترمو", value: "۸۵۰ م‌گ", sub: "افزایش متابولیسم" },
          { label: "کافئین طبیعی", value: "۲۵۰ م‌گ", sub: "انرژی کات" },
          { label: "EGCG چای سبز", value: "۳۰۰ م‌گ", sub: "اکسیداسیون چربی" },
          { label: "کرومیوم", value: "۲۰۰ مک‌گ", sub: "کنترل اشتها" },
          { label: "کالری", value: "۰", sub: "پاک" }
        ],
        sizes: [
          { label: "۶۰ کپسول", servings: 30, multiplier: 1 },
          { label: "۱۲۰ کپسول", servings: 60, multiplier: 1.82 }
        ],
        defaultSizeIndex: 0
      },
      {
        id: "taurine-pure-2000",
        image: "./creatine-orange.jpg",
        title: ["ال-تائورین", "۲۰۰۰"],
        subtitle: "اسید آمینه تمرکز و ضد کرامپ",
        tags: ["۲۰۰۰ م‌گ", "۱۰۰ سروینگ", "پایداری عصبی"],
        price: "۱,۴۴۰,۰۰۰ تومان",
        priceNum: 1440000,
        desc: "تائورین خالص جهت تنظیم فشار اسمزی سلول‌های عضلانی، پیشگیری از گرفتگی و بهبود عملکرد قلبی-عروقی.",
        ingredients: "۱۰۰٪ ال-تائورین میکرونیزه گرید دارویی.",
        servingSize: "۲ گرم",
        servingsCount: 100,
        nutrition: [
          { label: "ال-تائورین", value: "۲ گرم", sub: "گرید دارویی" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "کافئین", value: "۰ م‌گ", sub: "آرامش عصبی" },
          { label: "قند", value: "۰ گرم", sub: "خالص" },
          { label: "خلوص", value: "۹۹.۹٪", sub: "تاییدیه HPLC" }
        ],
        sizes: [
          { label: "۲۰۰ گرم", servings: 100, multiplier: 1 },
          { label: "۴۰۰ گرم", servings: 200, multiplier: 1.8 }
        ],
        defaultSizeIndex: 0
      },
      {
        id: "tyrosine-focus-1500",
        image: "./creatine-orange.jpg",
        title: ["ال-تیروزین", "۱۵۰۰"],
        subtitle: "پشتیبانی دوپامین و تمرکز ذهنی",
        tags: ["۱.۵ گرم در سرو", "۸۰ سروینگ", "ضد خستگی ذهنی"],
        price: "۱,۶۲۰,۰۰۰ تومان",
        priceNum: 1620000,
        desc: "پیش‌ساز مستقیم دوپامین و نوراپی‌نفرین برای حفظ تمرکز بالا و واکنش سریع در تمرینات سنگین.",
        ingredients: "۱۰۰٪ ال-تیروزین تخمیری خالص.",
        servingSize: "۱.۵ گرم",
        servingsCount: 80,
        nutrition: [
          { label: "ال-تیروزین", value: "۱.۵ گرم", sub: "پیش‌ساز دوپامین" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "محرک مصنوعی", value: "۰", sub: "تمرکز پاک" },
          { label: "قند", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "حلالیت", value: "بالا", sub: "میکرونیزه" }
        ],
        sizes: [
          { label: "۱۲۰ گرم", servings: 80, multiplier: 1 },
          { label: "۲۴۰ گرم", servings: 160, multiplier: 1.82 }
        ],
        defaultSizeIndex: 0
      },
      {
        id: "caffeine-tabs-200",
        image: "./creatine-orange.jpg",
        title: ["قرص کافئین", "۲۰۰ م‌گ"],
        subtitle: "انرژی خالص و سریع پیش از تمرین",
        tags: ["۲۰۰ م‌گ خالص", "۱۰۰ قرص", "بدون کالری"],
        price: "۱,۱۴۰,۰۰۰ تومان",
        priceNum: 1140000,
        desc: "قرص‌های کافئین انهیدروس با دوز استاندارد ۲۰۰ میلی‌گرم برای افزایش هوشیاری، چربی‌سوزی و توان تمرینی.",
        ingredients: "کافئین انهیدروس دارویی (۲۰۰ م‌گ)، دی‌کلسیم فسفات.",
        servingSize: "۱ قرص",
        servingsCount: 100,
        nutrition: [
          { label: "کافئین خالص", value: "۲۰۰ م‌گ", sub: "دوز استاندارد" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "قند", value: "۰ گرم", sub: "۰٪ نیاز روزانه" },
          { label: "زمان اثر", value: "۲۰ دقیقه", sub: "جذب سریع" },
          { label: "تعداد سرو", value: "۱۰۰", sub: "به‌صرفه" }
        ],
        sizes: [
          { label: "۱۰۰ قرص", servings: 100, multiplier: 1 },
          { label: "۲۰۰ قرص", servings: 200, multiplier: 1.75 }
        ],
        defaultSizeIndex: 0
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
    ],
    extraItems: [
      {
        id: "omega3-ultra-2000",
        image: "./whey-card.jpg",
        title: ["امگا ۳ اولترا", "۲۰۰۰"],
        subtitle: "روغن ماهی تصفیه‌شده مولکولی",
        tags: ["EPA/DHA بالا", "۹۰ سافت‌ژل", "ضد التهاب مفاصل"],
        price: "۱,۸۶۰,۰۰۰ تومان",
        priceNum: 1860000,
        desc: "اسیدهای چرب ضروری EPA و DHA با تصفیه مولکولی جهت سلامت قلب، کاهش التهاب مفاصل و ریکاوری سریع‌تر.",
        ingredients: "روغن ماهی آب‌های سرد اقیانوسی، توکوفرول طبیعی (ویتامین E)، پوشش ضد برگشت بوی ماهی.",
        servingSize: "۲ سافت‌ژل",
        servingsCount: 45,
        nutrition: [
          { label: "روغن ماهی خالص", value: "۲۰۰۰ م‌گ", sub: "تصفیه مولکولی" },
          { label: "EPA فعال", value: "۸۰۰ م‌گ", sub: "ضد التهاب" },
          { label: "DHA فعال", value: "۶۰۰ م‌گ", sub: "عملکرد مغز" },
          { label: "ویتامین E", value: "۲۰ IU", sub: "آنتی‌اکسیدان" },
          { label: "جیوه و فلزات", value: "۰", sub: "تست آزمایشگاهی" }
        ],
        sizes: [
          { label: "۹۰ سافت‌ژل", servings: 45, multiplier: 1 },
          { label: "۱۸۰ سافت‌ژل", servings: 90, multiplier: 1.82 }
        ],
        defaultSizeIndex: 0
      },
      {
        id: "joint-flex-collagen",
        image: "./creatine-card.jpg",
        title: ["جوینت فلکس", "کلاژن پلاس"],
        subtitle: "کمپلکس ترمیم تاندون و غضروف",
        tags: ["گلوکوزامین + MSM", "کلاژن نوع II", "۳۰ سروینگ"],
        price: "۲,۳۴۰,۰۰۰ تومان",
        priceNum: 2340000,
        desc: "فرمول جامع محافظت از مفاصل با کلاژن هیدرولیزشده، گلوکوزامین، کندرویتین، MSM و اسید هیالورونیک.",
        ingredients: "پپتیدهای کلاژن نوع I و II، گلوکوزامین سولفات، کندرویتین، MSM، ویتامین C.",
        servingSize: "۱۰ گرم",
        servingsCount: 30,
        nutrition: [
          { label: "کلاژن هیدرولیز", value: "۵ گرم", sub: "ترمیم تاندون" },
          { label: "گلوکوزامین", value: "۱۵۰۰ م‌گ", sub: "سلامت غضروف" },
          { label: "MSM خالص", value: "۱۰۰۰ م‌گ", sub: "کاهش درد" },
          { label: "کندرویتین", value: "۸۰۰ م‌گ", sub: "روان‌سازی مفصل" },
          { label: "ویتامین C", value: "۲۰۰ م‌گ", sub: "سنتز کلاژن" }
        ],
        sizes: [
          { label: "۳۰۰ گرم", servings: 30, multiplier: 1 },
          { label: "۶۰۰ گرم", servings: 60, multiplier: 1.85 }
        ],
        defaultSizeIndex: 0
      },
      {
        id: "magnesium-bisglycinate",
        image: "./creatine-orange.jpg",
        title: ["منیزیم کلاته", "بیس‌گلیسینات"],
        subtitle: "جذب حداکثری بدون ناراحتی گوارشی",
        tags: ["۴۰۰ م‌گ المنتال", "۹۰ کپسول", "آرامش عضلانی"],
        price: "۱,۵۶۰,۰۰۰ تومان",
        priceNum: 1560000,
        desc: "خالص‌ترین فرم منیزیم کلاته TRAACS برای بهبود کیفیت خواب، رفع گرفتگی عضلات و پشتیبانی از سیستم عصبی.",
        ingredients: "منیزیم بیس‌گلیسینات کلاته TRAACS®، ویتامین B6 فعال (P-5-P).",
        servingSize: "۲ کپسول",
        servingsCount: 45,
        nutrition: [
          { label: "منیزیم المنتال", value: "۴۰۰ م‌گ", sub: "۹۵٪ نیاز روزانه" },
          { label: "فرم کلاته", value: "TRAACS", sub: "جذب ۴ برابری" },
          { label: "ویتامین B6", value: "۵ م‌گ", sub: "فرم P-5-P" },
          { label: "کالری", value: "۰", sub: "۰٪ نیاز روزانه" },
          { label: "گوارش", value: "بسیار ملایم", sub: "بدون اثر ملینی" }
        ],
        sizes: [
          { label: "۹۰ کپسول", servings: 45, multiplier: 1 },
          { label: "۱۸۰ کپسول", servings: 90, multiplier: 1.8 }
        ],
        defaultSizeIndex: 0
      }
    ]
  }
];
