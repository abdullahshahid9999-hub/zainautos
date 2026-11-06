import type { Locale } from "./translations";
export type ServiceCopy=Record<Locale,string>;
export type ServiceGroup={id:string;title:ServiceCopy;intro:ServiceCopy;items:{id:string;title:ServiceCopy;description:ServiceCopy}[]};
export const serviceGroups:ServiceGroup[]=[
  {
    "id": "winter",
    "title": {
      "en": "Winter Car Maintenance & Repair",
      "ar": "صيانة وإصلاح السيارات في الشتاء",
      "ur": "سردیوں میں گاڑی کی دیکھ بھال اور مرمت"
    },
    "intro": {
      "en": "Starting trouble, a cold cabin, or a misted windscreen? Find the concern that sounds familiar and tell us what you notice.",
      "ar": "صعوبة في التشغيل، مقصورة باردة، أو ضباب على الزجاج؟ اختر المشكلة الأقرب لما تلاحظه وأخبرنا بالتفاصيل.",
      "ur": "اسٹارٹ میں دقت، ٹھنڈا کیبن یا شیشے پر دھند؟ اپنے مسئلے سے ملتا موضوع منتخب کریں اور ہمیں تفصیل بتائیں۔"
    },
    "items": [
      {
        "id": "winter-1",
        "title": {
          "en": "Weak Battery & Starting Problems",
          "ar": "ضعف البطارية ومشاكل التشغيل",
          "ur": "کمزور بیٹری اور اسٹارٹ کے مسائل"
        },
        "description": {
          "en": "Slow cranking or repeated jump-starts? Tell us when starting became difficult and ask about a battery inspection.",
          "ar": "هل يدور المحرك ببطء أو تحتاج إلى اشتراك متكرر؟ أخبرنا متى بدأت المشكلة واسأل عن فحص البطارية.",
          "ur": "کیا انجن آہستہ گھومتا ہے یا بار بار جمپ اسٹارٹ چاہیے؟ مسئلہ کب شروع ہوا بتائیں اور بیٹری کے معائنے کے بارے میں پوچھیں۔"
        }
      },
      {
        "id": "winter-2",
        "title": {
          "en": "Engine Hard Starting & No Start Issues",
          "ar": "صعوبة تشغيل المحرك وعدم التشغيل",
          "ur": "انجن مشکل سے اسٹارٹ ہونا یا بالکل اسٹارٹ نہ ہونا"
        },
        "description": {
          "en": "Does the engine take several attempts to start, or not start at all? Describe the sound and whether the problem occurs when cold.",
          "ar": "هل يحتاج المحرك لمحاولات عدة أو لا يعمل إطلاقاً؟ صف الصوت وما إذا كانت المشكلة تظهر وهو بارد.",
          "ur": "کیا انجن کئی کوششوں کے بعد یا بالکل بھی اسٹارٹ نہیں ہوتا؟ آواز اور ٹھنڈے انجن کے وقت کی حالت بتائیں۔"
        }
      },
      {
        "id": "winter-3",
        "title": {
          "en": "Diesel Glow Plug Problems",
          "ar": "مشاكل شمعات التسخين لمحركات الديزل",
          "ur": "ڈیزل گلو پلگ کے مسائل"
        },
        "description": {
          "en": "For a diesel vehicle with cold-start trouble, share the model and any glow-plug warning. Ask the workshop about the available inspection.",
          "ar": "لسيارة ديزل يصعب تشغيلها باردة، اذكر الطراز وأي تنبيه لشمعات التسخين واسأل عن الفحص المتاح.",
          "ur": "ڈیزل گاڑی ٹھنڈ میں مشکل سے اسٹارٹ ہو تو ماڈل اور گلو پلگ کی وارننگ بتائیں اور دستیاب معائنے کے بارے میں پوچھیں۔"
        }
      },
      {
        "id": "winter-4",
        "title": {
          "en": "Car Heater Not Working",
          "ar": "تعطل تدفئة السيارة",
          "ur": "گاڑی کا ہیٹر کام نہ کرنا"
        },
        "description": {
          "en": "Is the cabin staying cold even with the heater selected? Tell us whether airflow is normal and when the heating stopped.",
          "ar": "هل تبقى المقصورة باردة عند تشغيل التدفئة؟ أخبرنا بقوة تدفق الهواء ومتى توقفت التدفئة.",
          "ur": "ہیٹر چلانے پر بھی کیبن ٹھنڈا ہے؟ ہوا کی رفتار اور ہیٹر کب بند ہوا، یہ بتائیں۔"
        }
      },
      {
        "id": "winter-5",
        "title": {
          "en": "Engine Overcooling & Thermostat Issues",
          "ar": "انخفاض حرارة المحرك ومشاكل الثرموستات",
          "ur": "انجن زیادہ ٹھنڈا رہنا اور تھرموسٹیٹ کے مسائل"
        },
        "description": {
          "en": "If the temperature gauge stays unusually low, describe the reading and driving conditions when you contact the team.",
          "ar": "إذا بقي مؤشر الحرارة منخفضاً بشكل غير معتاد، صف القراءة وظروف القيادة عند التواصل مع الفريق.",
          "ur": "درجہ حرارت کا میٹر غیر معمولی طور پر کم رہے تو اس کی ریڈنگ اور ڈرائیونگ کی حالت ٹیم کو بتائیں۔"
        }
      },
      {
        "id": "winter-6",
        "title": {
          "en": "Coolant Leakage & Low Coolant Level",
          "ar": "تسرب سائل التبريد وانخفاض مستواه",
          "ur": "کولنٹ لیک ہونا اور اس کی سطح کم ہونا"
        },
        "description": {
          "en": "Noticing a falling coolant level or marks beneath the vehicle? Share what you see and ask about locating the leak.",
          "ar": "هل ينخفض مستوى سائل التبريد أو تظهر آثار أسفل السيارة؟ أخبرنا بما تراه واسأل عن تحديد مصدر التسرب.",
          "ur": "کولنٹ کی سطح کم ہو رہی ہے یا گاڑی کے نیچے نشان ہیں؟ جو نظر آ رہا ہے بتائیں اور لیک کی جانچ کے بارے میں پوچھیں۔"
        }
      },
      {
        "id": "winter-7",
        "title": {
          "en": "Windshield Defogger & Demister Problems",
          "ar": "مشاكل إزالة الضباب عن الزجاج",
          "ur": "ونڈ اسکرین ڈی فوگر اور ڈی مسٹر کے مسائل"
        },
        "description": {
          "en": "If the windscreen remains misted, tell us which demisting controls you use and whether the airflow reaches the glass.",
          "ar": "إذا استمر الضباب على الزجاج، أخبرنا بإعدادات إزالة الضباب وما إذا كان الهواء يصل إليه.",
          "ur": "شیشے کی دھند دور نہ ہو تو استعمال ہونے والی سیٹنگ اور شیشے تک ہوا پہنچنے کی حالت بتائیں۔"
        }
      },
      {
        "id": "winter-8",
        "title": {
          "en": "Weak Battery Charging & Alternator Issues",
          "ar": "ضعف شحن البطارية ومشاكل الدينمو",
          "ur": "کمزور بیٹری چارجنگ اور آلٹرنیٹر کے مسائل"
        },
        "description": {
          "en": "A charging warning or a battery that repeatedly loses charge? Share the warning and recent battery history with the workshop.",
          "ar": "هل يظهر تنبيه للشحن أو تفقد البطارية شحنتها مراراً؟ شارك التنبيه وتاريخ البطارية مع الورشة.",
          "ur": "چارجنگ وارننگ آتی ہے یا بیٹری بار بار خالی ہوتی ہے؟ وارننگ اور بیٹری کی حالیہ تفصیل ورکشاپ کو بتائیں۔"
        }
      }
    ]
  },
  {
    "id": "summer",
    "title": {
      "en": "Summer Car Maintenance & Repair",
      "ar": "صيانة وإصلاح السيارات في الصيف",
      "ur": "گرمیوں میں گاڑی کی دیکھ بھال اور مرمت"
    },
    "intro": {
      "en": "Cooling matters in the Saudi summer. Explore AC and cooling concerns, then speak with the workshop about your vehicle.",
      "ar": "التبريد مهم في صيف السعودية. تعرّف على مشاكل المكيف والتبريد ثم تحدث مع الورشة عن سيارتك.",
      "ur": "سعودی گرمیوں میں کولنگ اہم ہے۔ اے سی اور کولنگ کے مسائل دیکھیں اور اپنی گاڑی کے بارے میں ورکشاپ سے بات کریں۔"
    },
    "items": [
      {
        "id": "summer-1",
        "title": {
          "en": "Car AC Cooling Problems",
          "ar": "مشاكل تبريد مكيف السيارة",
          "ur": "کار اے سی کی کولنگ کے مسائل"
        },
        "description": {
          "en": "Warm air or cooling that changes while driving? Tell us when it happens and whether it affects every air vent.",
          "ar": "هل يخرج هواء دافئ أو يتغير التبريد أثناء القيادة؟ أخبرنا متى يحدث ذلك وما إذا كان يشمل جميع الفتحات.",
          "ur": "گرم ہوا آتی ہے یا چلتے ہوئے کولنگ بدلتی ہے؟ یہ کب ہوتا ہے اور کیا ہر وینٹ پر یہی مسئلہ ہے، بتائیں۔"
        }
      },
      {
        "id": "summer-2",
        "title": {
          "en": "AC Compressor & Condenser Issues",
          "ar": "مشاكل كمبروسر ومكثف المكيف",
          "ur": "اے سی کمپریسر اور کنڈینسر کے مسائل"
        },
        "description": {
          "en": "Unusual sounds when AC is selected or inconsistent cooling? Describe the symptoms and ask about AC component inspection.",
          "ar": "هل تظهر أصوات غير معتادة عند تشغيل المكيف أو يتذبذب التبريد؟ صف الأعراض واسأل عن فحص مكونات المكيف.",
          "ur": "اے سی چلانے پر غیر معمولی آواز یا بدلتی کولنگ ہے؟ علامات بتائیں اور اے سی کے حصوں کے معائنے کے بارے میں پوچھیں۔"
        }
      },
      {
        "id": "summer-3",
        "title": {
          "en": "Engine Overheating Problems",
          "ar": "مشاكل ارتفاع حرارة المحرك",
          "ur": "انجن زیادہ گرم ہونے کے مسائل"
        },
        "description": {
          "en": "Share any temperature warning and when it appears. The team can discuss a cooling-system inspection for your vehicle.",
          "ar": "شارك أي تنبيه لارتفاع الحرارة ومتى يظهر. يمكن للفريق مناقشة فحص نظام تبريد سيارتك.",
          "ur": "درجہ حرارت کی وارننگ اور اس کے آنے کا وقت بتائیں۔ ٹیم سے گاڑی کے کولنگ سسٹم کے معائنے پر بات کریں۔"
        }
      },
      {
        "id": "summer-4",
        "title": {
          "en": "Radiator & Cooling Fan Problems",
          "ar": "مشاكل الرديتر ومروحة التبريد",
          "ur": "ریڈی ایٹر اور کولنگ فین کے مسائل"
        },
        "description": {
          "en": "Tell us about temperature changes, fan behaviour, or visible radiator damage so the workshop can understand the concern.",
          "ar": "أخبرنا بتغير الحرارة أو سلوك المروحة أو أي تلف ظاهر في الرديتر لفهم المشكلة.",
          "ur": "درجہ حرارت میں تبدیلی، پنکھے کی حالت یا ریڈی ایٹر کے ظاہری نقصان کی تفصیل بتائیں۔"
        }
      },
      {
        "id": "summer-5",
        "title": {
          "en": "Coolant Leakage & Cooling System Repair",
          "ar": "تسرب سائل التبريد وإصلاح نظام التبريد",
          "ur": "کولنٹ لیک اور کولنگ سسٹم کی مرمت"
        },
        "description": {
          "en": "If coolant needs frequent topping up, share the frequency and any visible leakage when arranging an inspection.",
          "ar": "إذا احتجت لإضافة سائل التبريد باستمرار، اذكر معدل الإضافة وأي تسرب ظاهر عند طلب الفحص.",
          "ur": "اگر کولنٹ بار بار ڈالنا پڑتا ہے تو کتنی بار اور کہاں لیک نظر آتا ہے، یہ معائنے کے لیے بتائیں۔"
        }
      },
      {
        "id": "summer-6",
        "title": {
          "en": "Weak Battery & Charging Problems",
          "ar": "ضعف البطارية ومشاكل الشحن",
          "ur": "کمزور بیٹری اور چارجنگ کے مسائل"
        },
        "description": {
          "en": "Describe starting difficulties, a battery warning, or repeated loss of charge. Include the battery age if you know it.",
          "ar": "صف صعوبة التشغيل أو تنبيه البطارية أو فقدان الشحن المتكرر، واذكر عمر البطارية إن كنت تعرفه.",
          "ur": "اسٹارٹ میں دقت، بیٹری وارننگ یا بار بار چارج ختم ہونے کی تفصیل دیں۔ بیٹری کی عمر معلوم ہو تو بتائیں۔"
        }
      },
      {
        "id": "summer-7",
        "title": {
          "en": "AC Gas Leakage & Refilling",
          "ar": "تسرب غاز المكيف وإعادة التعبئة",
          "ur": "اے سی گیس لیک اور ری فلنگ"
        },
        "description": {
          "en": "If cooling has faded after a previous refill, mention that history. Ask about leak inspection and the appropriate refrigerant service.",
          "ar": "إذا ضعف التبريد بعد تعبئة سابقة، اذكر ذلك واسأل عن فحص التسرب وخدمة غاز التبريد المناسبة.",
          "ur": "پہلے گیس بھروانے کے بعد کولنگ کم ہوئی ہو تو یہ بتائیں اور لیک کی جانچ اور مناسب گیس سروس کے بارے میں پوچھیں۔"
        }
      },
      {
        "id": "summer-8",
        "title": {
          "en": "AC Filter & Evaporator Cleaning",
          "ar": "تنظيف فلتر ومبخر المكيف",
          "ur": "اے سی فلٹر اور ایواپوریٹر کی صفائی"
        },
        "description": {
          "en": "Weak airflow or an unwanted smell from the vents? Tell us what changed and ask about filter and evaporator cleaning.",
          "ar": "هل تدفق الهواء ضعيف أو تخرج رائحة غير مرغوبة؟ أخبرنا بالتغير واسأل عن تنظيف الفلتر والمبخر.",
          "ur": "ہوا کم ہے یا وینٹس سے بو آتی ہے؟ تبدیلی بتائیں اور فلٹر اور ایواپوریٹر کی صفائی کے بارے میں پوچھیں۔"
        }
      }
    ]
  },
  {
    "id": "mechanical",
    "title": {
      "en": "Mechanical Repair & Maintenance",
      "ar": "الإصلاح والصيانة الميكانيكية",
      "ur": "مکینیکل مرمت اور دیکھ بھال"
    },
    "intro": {
      "en": "From engine concerns to routine maintenance, describe the work you need. Availability, inspection and estimates are confirmed directly by the chosen workshop.",
      "ar": "من مشاكل المحرك إلى الصيانة الدورية، أخبرنا بالعمل المطلوب. تؤكد الورشة المختارة توفر الخدمة والفحص والتكلفة مباشرة.",
      "ur": "انجن کے مسئلے سے معمول کی سروس تک، مطلوبہ کام بتائیں۔ دستیابی، معائنہ اور تخمینہ منتخب ورکشاپ براہ راست طے کرے گی۔"
    },
    "items": [
      {
        "id": "mechanical-1",
        "title": {
          "en": "Engine Repair & Maintenance",
          "ar": "إصلاح وصيانة المحرك",
          "ur": "انجن کی مرمت اور دیکھ بھال"
        },
        "description": {
          "en": "Describe unusual running, noises, warning lights or maintenance needs, with your vehicle's make and model.",
          "ar": "صف أي تشغيل غير معتاد أو أصوات أو لمبات تحذير أو صيانة مطلوبة مع نوع السيارة وطرازها.",
          "ur": "انجن کی غیر معمولی کارکردگی، آواز، وارننگ یا سروس کی ضرورت کے ساتھ گاڑی کا میک اور ماڈل بتائیں۔"
        }
      },
      {
        "id": "mechanical-2",
        "title": {
          "en": "Transmission & Gearbox Repair",
          "ar": "إصلاح ناقل الحركة والقير",
          "ur": "ٹرانسمیشن اور گیئر باکس کی مرمت"
        },
        "description": {
          "en": "Difficulty changing gear or an unusual response when selecting drive? Share when it happens and ask about gearbox inspection.",
          "ar": "هل يصعب تبديل السرعات أو يظهر سلوك غير معتاد عند التعشيق؟ أخبرنا متى يحدث ذلك واسأل عن فحص القير.",
          "ur": "گیئر بدلنے یا ڈرائیو لگانے پر غیر معمولی حالت ہو تو وقت اور کیفیت بتائیں اور گیئر باکس کے معائنے کے بارے میں پوچھیں۔"
        }
      },
      {
        "id": "mechanical-3",
        "title": {
          "en": "Suspension & Shock Absorber Repair",
          "ar": "إصلاح التعليق والمساعدات",
          "ur": "سسپنشن اور شاک ابزاربر کی مرمت"
        },
        "description": {
          "en": "Knocks, an unsettled ride or a suspension concern? Describe the road conditions and the part of the vehicle involved.",
          "ar": "هل توجد طقطقة أو عدم راحة في الركوب أو مشكلة بالتعليق؟ صف الطريق والجهة التي يظهر منها الأمر.",
          "ur": "کھٹکھٹاہٹ، غیر آرام دہ سواری یا سسپنشن کا مسئلہ ہے؟ سڑک کی حالت اور گاڑی کی متاثرہ جانب بتائیں۔"
        }
      },
      {
        "id": "mechanical-4",
        "title": {
          "en": "Brake System Repair & Maintenance",
          "ar": "إصلاح وصيانة نظام الفرامل",
          "ur": "بریک سسٹم کی مرمت اور دیکھ بھال"
        },
        "description": {
          "en": "Tell us about brake sounds, pedal feel or a warning light, and discuss an inspection with the workshop.",
          "ar": "أخبرنا بأصوات الفرامل أو إحساس الدواسة أو لمبة التحذير وناقش الفحص مع الورشة.",
          "ur": "بریک کی آواز، پیڈل کی کیفیت یا وارننگ لائٹ بتائیں اور ورکشاپ سے معائنے پر بات کریں۔"
        }
      },
      {
        "id": "mechanical-5",
        "title": {
          "en": "Radiator & Cooling System Repair",
          "ar": "إصلاح الرديتر ونظام التبريد",
          "ur": "ریڈی ایٹر اور کولنگ سسٹم کی مرمت"
        },
        "description": {
          "en": "Describe temperature changes or visible coolant loss and ask about radiator and cooling-system work.",
          "ar": "صف تغير الحرارة أو فقدان سائل التبريد واسأل عن أعمال الرديتر ونظام التبريد.",
          "ur": "درجہ حرارت میں تبدیلی یا کولنٹ کی کمی بتائیں اور ریڈی ایٹر اور کولنگ سسٹم کے کام کے بارے میں پوچھیں۔"
        }
      },
      {
        "id": "mechanical-6",
        "title": {
          "en": "Steering System Repair",
          "ar": "إصلاح نظام التوجيه",
          "ur": "اسٹیئرنگ سسٹم کی مرمت"
        },
        "description": {
          "en": "A steering noise, heavy feel or unusual response? Tell us what happens and when you first noticed it.",
          "ar": "هل توجد أصوات أو ثقل أو استجابة غير معتادة في التوجيه؟ أخبرنا بما يحدث ومتى بدأ.",
          "ur": "اسٹیئرنگ میں آواز، بھاری پن یا غیر معمولی ردعمل ہے؟ کیا ہوتا ہے اور کب شروع ہوا، بتائیں۔"
        }
      },
      {
        "id": "mechanical-7",
        "title": {
          "en": "Engine Oil & Filter Replacement",
          "ar": "تغيير زيت المحرك والفلتر",
          "ur": "انجن آئل اور فلٹر کی تبدیلی"
        },
        "description": {
          "en": "Share your make, model, mileage and last service details to discuss the appropriate oil and filter service.",
          "ar": "اذكر نوع السيارة وطرازها والمسافة المقطوعة وآخر صيانة لمناقشة خدمة الزيت والفلتر المناسبة.",
          "ur": "مناسب آئل اور فلٹر سروس پر بات کرنے کے لیے میک، ماڈل، مائلیج اور پچھلی سروس کی تفصیل دیں۔"
        }
      },
      {
        "id": "mechanical-8",
        "title": {
          "en": "Belt & Hose Replacement",
          "ar": "تغيير السيور والخراطيم",
          "ur": "بیلٹ اور ہوز کی تبدیلی"
        },
        "description": {
          "en": "Mention any visible belt wear, hose damage or related concern, and ask about inspection and replacement availability.",
          "ar": "اذكر أي تآكل ظاهر في السير أو تلف بالخرطوم واسأل عن الفحص وتوفر الاستبدال.",
          "ur": "بیلٹ کا گھسنا، ہوز کا نقصان یا متعلقہ مسئلہ بتائیں اور معائنے اور تبدیلی کی دستیابی پوچھیں۔"
        }
      },
      {
        "id": "mechanical-9",
        "title": {
          "en": "Water Pump & Thermostat Replacement",
          "ar": "تغيير مضخة المياه والثرموستات",
          "ur": "واٹر پمپ اور تھرموسٹیٹ کی تبدیلی"
        },
        "description": {
          "en": "Tell the team about any previous diagnosis or cooling concern when asking about water-pump or thermostat replacement.",
          "ar": "أخبر الفريق بأي تشخيص سابق أو مشكلة تبريد عند السؤال عن تغيير مضخة المياه أو الثرموستات.",
          "ur": "واٹر پمپ یا تھرموسٹیٹ کی تبدیلی پوچھتے ہوئے پچھلی تشخیص یا کولنگ کے مسئلے کی تفصیل بتائیں۔"
        }
      },
      {
        "id": "mechanical-10",
        "title": {
          "en": "General Mechanical Inspection",
          "ar": "فحص ميكانيكي عام",
          "ur": "عمومی مکینیکل معائنہ"
        },
        "description": {
          "en": "Not sure where the concern belongs? Describe what you notice and ask the workshop about a general mechanical inspection.",
          "ar": "لست متأكداً من نوع المشكلة؟ صف ما تلاحظه واسأل الورشة عن فحص ميكانيكي عام.",
          "ur": "معلوم نہیں مسئلہ کس حصے میں ہے؟ جو محسوس ہو رہا ہے بتائیں اور عمومی مکینیکل معائنے کے بارے میں پوچھیں۔"
        }
      }
    ]
  }
];
export const serviceItems=serviceGroups.flatMap(group=>group.items);
