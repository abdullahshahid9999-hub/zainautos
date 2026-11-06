// Riyadh is the primary branch; ordering is shared by the enquiry and locations pages.
export const branches = {
  riyadh: {
    id: "riyadh", title: "Riyadh", name: "Riyadh, Saudi Arabia", country: "Saudi Arabia",
    address: "RQAA2369, 2369, 7066 Mugheeb Al Bar, As Saadah, Riyadh 14257, Saudi Arabia",
    phone: "966575632860", displayPhone: "+966 57 563 2860",
    image: "/images/riyadh-front-day.webp", alt: "Daytime entrance to the Riyadh workshop",
    query: "RQAA2369, 7066 Mugheeb Al Bar, Riyadh 14257, Saudi Arabia",
    mapUrl:"https://maps.app.goo.gl/wDcDp5qYmFY6GQ2o7?g_st=iwb",
    embedUrl:"https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3624.650505291479!2d46.8377692!3d24.7045382!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2fa90071b1ad45%3A0x42a33794a10ede39!2z2YPZh9ix2KjYp9im2Yog2LPZitin2LHYp9iqINiy2YrZhiDYqNin2YPYs9iq2KfZhtmJ!5e0!3m2!1sar!2s!4v1793479788108!5m2!1sar!2s",
    latitude:24.7045382,longitude:46.8377692,
  },
  pakistan: {
    id: "lalamusa", title: "Lala Musa", name: "Lala Musa, Pakistan", country: "Punjab, Pakistan",
    address: "PX52+62J, Qazian Road, opposite NADRA Office, Lala Musa, Punjab, Pakistan",
    phone: "923137500356", displayPhone: "+92 313 750 0356",
    image: "/images/pakistan-2.webp", alt: "Car inside the Lalamusa workshop",
    query: "PX52+62J, Qazian Road, Lalamusa, Pakistan",
    mapUrl:"https://maps.app.goo.gl/WmaURN5fctG5jy96A?g_st=iwb",
    embedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3357.166048930856!2d73.9498856!3d32.7082151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f0900584031db%3A0xdf8c9fc8b8246563!2sZain%20Car%20AC%20and%20Tuning%20Center%20Toyota%20and%20Honda%20Lalamusa!5e0!3m2!1sen!2s!4v1793479890370!5m2!1sen!2s",
    latitude:32.7082151,longitude:73.9498856,
  },
} as const;
export const primaryBranch = "riyadh" as const;
