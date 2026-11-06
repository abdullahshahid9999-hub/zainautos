import { branches } from "../lib/branches";
import { absoluteUrl,businessName } from "../lib/seo";
import { localizedPath } from "../lib/routing";
import type { Locale } from "../lib/translations";

export function BusinessSchema({locale}:{locale:Locale}){
  const data={"@context":"https://schema.org","@graph":[
    {"@type":"WebSite","@id":absoluteUrl("/#website"),name:businessName,url:absoluteUrl(localizedPath("/",locale)),inLanguage:locale},
    ...Object.entries(branches).map(([key,branch])=>({
      "@type":"AutoRepair","@id":absoluteUrl("/#"+branch.id),name:businessName+" — "+branch.title,
      url:absoluteUrl(localizedPath("/locations",locale))+"#"+branch.id,
      telephone:"+"+branch.phone,image:absoluteUrl(branch.image),
      address:{"@type":"PostalAddress",streetAddress:key==="riyadh"?"2369, 7066 Mugheeb Al Bar, As Saadah":"Qazian Road, opposite NADRA Office",addressLocality:branch.title,addressRegion:key==="riyadh"?"Riyadh":"Punjab",addressCountry:key==="riyadh"?"SA":"PK",...(key==="riyadh"?{postalCode:"14257"}:{})},
      hasMap:branch.mapUrl,
      geo:{"@type":"GeoCoordinates",latitude:branch.latitude,longitude:branch.longitude}
    }))
  ]};
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,"\\u003c")}}/>;
}
