import Image from "next/image";

export function BrandLogo({priority=false}:{priority?:boolean}){
  return <Image src="/images/logo-blue.webp" alt="Zain Auto Service — زين لخدمات السيارات" width={1518} height={437} priority={priority} sizes="(max-width:370px) 125px, (max-width:640px) 155px, 235px" className="brand-logo"/>;
}
