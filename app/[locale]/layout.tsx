import { notFound } from "next/navigation";
import { isLocale } from "../../lib/translations";
import { BusinessSchema } from "../../components/business-schema";
export default async function LocaleLayout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){
  const {locale}=await params;
  if(!isLocale(locale))notFound();
  return <><BusinessSchema locale={locale}/>{children}</>;
}
