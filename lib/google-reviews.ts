// Manually read in the integrated browser from the owner's supplied Google Maps listing.
// Captured 2026-11-01; not a live feed. Signed-out Google exposes a limited selection.
export type GoogleReview={id:string;author:string;rating:number;age:string;language:string;text:string;excerpt?:boolean;response?:string};
export const reviewSnapshot={rating:4.8,count:22,checked:"2026-11-01",sourceUrl:"https://maps.app.goo.gl/wDcDp5qYmFY6GQ2o7?g_st=iwb"};
export const googleReviews:GoogleReview[]=[
  {
    "id": "hassan-mostafa",
    "author": "Hassan Mostafa",
    "rating": 5,
    "age": "3 months ago at capture",
    "language": "ar",
    "text": "كويس ومناسب لاكن لازم تركز معاه"
  },
  {
    "id": "faisal-kanaan",
    "author": "Faisal Kanaan",
    "rating": 1,
    "age": "2 months ago at capture",
    "language": "ar",
    "text": "هذا نصاب حسبي الله ونعم الوكيل.. ما يفهم بالكهرباء و عطب المكيف و ما اعترف انه هو الي سبب عطل المكيف لا انصح بالتعامل معه",
    "response": "من هو؟ هل له اسم؟ أخبرني بمشكلتك يا أخي، راسلني على واتساب على الرقم 0575632860!"
  },
  {
    "id": "yahya-moh",
    "author": "Yahya moh",
    "rating": 5,
    "age": "3 months ago at capture",
    "language": "ar",
    "text": "ممتاز واسعارة معقولة"
  },
  {
    "id": "ahmad-almutairi",
    "author": "أحمد المطيري",
    "rating": 5,
    "age": "3 months ago at capture",
    "language": "ar",
    "text": "كهربائي مكيفات ممتاز جدا جدا 🫡",
    "excerpt": true
  },
  {
    "id": "awaisraza-raza",
    "author": "Awaisraza Raza",
    "rating": 5,
    "age": "4 months ago at capture",
    "language": "en",
    "text": "Zain ul abedeen is nice person"
  },
  {
    "id": "maan-bajwa",
    "author": "Maan Bajwa",
    "rating": 5,
    "age": "1 month ago at capture",
    "language": "en",
    "text": "Very good work and very nice person"
  },
  {
    "id": "muhammad-abubakar",
    "author": "Muhammad Abubakar",
    "rating": 5,
    "age": "4 months ago at capture",
    "language": "en",
    "text": "Masha Allah very nice work"
  },
  {
    "id": "m-azeem",
    "author": "M Azeem",
    "rating": 5,
    "age": "3 months ago at capture",
    "language": "en",
    "text": "Zain Bhai is Very Experienced person"
  },
  {
    "id": "ahmad-reza",
    "author": "Ahmad Reza love u",
    "rating": 5,
    "age": "1 month ago at capture",
    "language": "en",
    "text": "Professional services"
  }
];
