import type { Metadata } from "next";
import { isLocale, type Locale } from "./translations";
import { locales, localizedPath, pagePaths } from "./routing";

const configuredUrl = process.env.SITE_URL?.trim();
export const siteOrigin = configuredUrl ? new URL(configuredUrl).origin : "http://localhost:3000";
export const isIndexable = Boolean(configuredUrl && process.env.SITE_INDEXABLE === "true" && process.env.VERCEL_ENV !== "preview");
export const businessName = "Zain Car AC & Tuning Center";
type SeoCopy = Record<Locale, {title:string;description:string}>;
export const seoCopy: Record<(typeof pagePaths)[number], SeoCopy> = {
  "/emergency":{
    ar:{title:"تواصل عاجل مع ورشة زين",description:"أرسل تفاصيل سيارتك والمشكلة وموقعك عبر واتساب إلى ورشة زين في الرياض أو لالا موسى، أو اتصل بالفرع مباشرة."},
    ur:{title:"زین ورکشاپ سے فوری رابطہ",description:"اپنی گاڑی، مسئلے اور مقام کی تفصیل ریاض یا لالہ موسیٰ کی زین ورکشاپ کو واٹس ایپ پر بھیجیں یا براہ راست کال کریں۔"},
    en:{title:"Emergency Contact | Vehicle Help",description:"Share your car details, problem and location with Zain's Riyadh or Lala Musa workshop through WhatsApp, or call the selected branch directly."}
  },
  "/reviews":{
    ar:{title:"مراجعات عملاء ورشة زين في الرياض",description:"اقرأ مراجعات مختارة من عملاء ورشة زين في الرياض، بالنص الأصلي مع رابط صفحة Google Maps."},
    ur:{title:"ریاض کی زین ورکشاپ کے صارفین کی آرا",description:"ریاض کی زین ورکشاپ کے Google Maps صارفین کے منتخب اصل تبصرے اور لسٹنگ کا لنک دیکھیں۔"},
    en:{title:"Riyadh Customer Reviews",description:"Read selected original customer reviews from Zain's Riyadh Google Maps listing, with source links and the capture date."}
  },
  "/": {
    ar:{title:"تكييف وكهرباء السيارات في الرياض",description:"مركز زين لتكييف وضبط السيارات في حي السعادة، الرياض. تعرّف على الخدمات والفريق، وأرسل تفاصيل سيارتك ومشكلتها عبر واتساب."},
    ur:{title:"ریاض میں کار اے سی اور آٹو الیکٹریکل",description:"ریاض کے السعادہ میں زین کار اے سی اینڈ ٹیوننگ سینٹر۔ خدمات اور ٹیم دیکھیں اور اپنی گاڑی اور مسئلے کی تفصیل واٹس ایپ پر بھیجیں۔"},
    en:{title:"Car AC & Auto Electrical in Riyadh",description:"Visit Zain Car AC & Tuning Center in As Saadah, Riyadh. Explore services, meet the team, and share your vehicle and concern through WhatsApp."}
  },
  "/services": {
    ar:{title:"التكييف والميكانيكا وكهرباء السيارات | الرياض",description:"اكتشف خدمات التكييف والإصلاح الميكانيكي والكهرباء واستفسارات الضبط في الرياض، مع دليل مشاكل الشتاء والصيف. تواصل مع زين بشأن سيارتك."},
    ur:{title:"اے سی، مکینیکل اور برقی خدمات | ریاض",description:"ریاض میں زین کی اے سی، مکینیکل، برقی اور ٹیوننگ خدمات دیکھیں۔ سردیوں اور گرمیوں کے مسائل کے ساتھ اپنی گاڑی کے بارے میں پوچھیں۔"},
    en:{title:"AC, Mechanical & Electrical Services | Riyadh",description:"Explore car AC, mechanical repair, electrical work and tuning enquiries in Riyadh, with winter and summer symptom guides. Contact Zain about your vehicle."}
  },
  "/enquiry": {
    ar:{title:"تواصل مع ورشة زين | استفسار عبر واتساب",description:"اختر مشكلة سيارتك، وأضف التفاصيل، وراجع رسالة واتساب لورشة زين في الرياض. فرع لالا موسى متاح أيضاً. يتم الاتفاق مباشرة مع الفريق."},
    ur:{title:"زین ورکشاپ سے رابطہ | واٹس ایپ انکوائری",description:"گاڑی کا مسئلہ منتخب کریں، تفصیل شامل کریں اور ریاض کی ٹیم کے لیے واٹس ایپ پیغام دیکھیں۔ لالہ موسیٰ برانچ بھی منتخب کر سکتے ہیں۔"},
    en:{title:"Contact the Riyadh Workshop | WhatsApp Enquiry",description:"Describe your car concern and review a WhatsApp message for Zain's Riyadh workshop. Lala Musa is also available. Discuss timing directly with the team."}
  },
  "/locations": {
    ar:{title:"موقع ورشة زين في السعادة، الرياض",description:"احصل على عنوان ورشة زين في حي السعادة، الرياض، واتجاهات الوصول ورقم التواصل. تتوفر أيضاً تفاصيل فرع لالا موسى في باكستان."},
    ur:{title:"زین ورکشاپ کا مقام | السعادہ، ریاض",description:"ریاض کے السعادہ میں زین ورکشاپ کا پتہ، راستہ اور رابطہ نمبر دیکھیں۔ پاکستان میں لالہ موسیٰ برانچ کی تفصیل بھی دستیاب ہے۔"},
    en:{title:"Workshop Location & Directions | As Saadah, Riyadh",description:"Find the Zain workshop in As Saadah, Riyadh, with directions, address, and contact number. Also find our secondary branch in Lala Musa, Pakistan."}
  },
  "/story": {
    ar:{title:"تعرّف على فريق ورشة زين في الرياض",description:"شاهد صاحب المركز وفريق الورشة والأدوات في فرع زين بحي السعادة، الرياض، وتواصل مع الفريق مباشرة بخصوص سيارتك."},
    ur:{title:"ریاض میں زین ورکشاپ کی ٹیم سے ملیں",description:"ریاض کے السعادہ میں زین کے مالک، ٹیم اور ورکشاپ کے آلات دیکھیں۔ اپنی گاڑی کے بارے میں ٹیم سے براہ راست رابطہ کریں۔"},
    en:{title:"Meet the Owner & Workshop Team | Riyadh",description:"Get to know the owner, team, and tools at Zain Car AC & Tuning Center in As Saadah, Riyadh, before speaking directly with the workshop."}
  },
  "/gallery": {
    ar:{title:"صور ورشة زين والفريق | الرياض",description:"شاهد صوراً حقيقية لورشة زين في الرياض، والفريق والمعدات ومدخل الورشة. يمكنك أيضاً استعراض صور فرع لالا موسى."},
    ur:{title:"زین ورکشاپ اور ٹیم کی تصاویر | ریاض",description:"ریاض کی زین ورکشاپ، ٹیم، آلات اور داخلی حصے کی اصل تصاویر دیکھیں۔ لالہ موسیٰ برانچ کی تصاویر بھی موجود ہیں۔"},
    en:{title:"Workshop, Team & Equipment Photos | Riyadh",description:"See real photographs of Zain's Riyadh workshop, team, equipment, and entrance. Filter the gallery to explore our Lala Musa branch too."}
  }
};
export function absoluteUrl(path:string){return new URL(path,siteOrigin).toString();}
export function languageAlternates(path:string){
  return Object.fromEntries([...locales.map(locale=>[locale,absoluteUrl(localizedPath(path,locale))]),["x-default",absoluteUrl(localizedPath(path,"ar"))]]);
}
export function metadataFor(path:(typeof pagePaths)[number],locale:Locale):Metadata{
  const copy=seoCopy[path][locale];
  const title=copy.title+" | "+businessName;
  const url=absoluteUrl(localizedPath(path,locale));
  return {title:{absolute:title},description:copy.description,
    alternates:{canonical:url,languages:languageAlternates(path)},
    openGraph:{type:"website",title,description:copy.description,url,siteName:businessName,locale:{ar:"ar_SA",ur:"ur_PK",en:"en_US"}[locale],alternateLocale:locales.filter(item=>item!==locale).map(item=>({ar:"ar_SA",ur:"ur_PK",en:"en_US"}[item])),images:[{url:absoluteUrl("/social-image"),width:1200,height:630,alt:businessName+" — Riyadh"}]},
    twitter:{card:"summary_large_image",title,description:copy.description,images:[absoluteUrl("/social-image")]}
  };
}
export function pageMetadata(path:(typeof pagePaths)[number]){
  return async({params}:{params:Promise<{locale:string}>}):Promise<Metadata>=>{
    const {locale}=await params;return isLocale(locale)?metadataFor(path,locale):{robots:{index:false,follow:false}};
  };
}
