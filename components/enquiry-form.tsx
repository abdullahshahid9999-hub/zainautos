"use client";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { serviceGroups,serviceItems } from "../lib/service-guides";
import { T, useLanguage } from "./language-provider";
import { branches, primaryBranch } from "../lib/branches";
import { createEnquiryMessage, createWhatsAppUrl } from "../lib/enquiry-message";
import { Icon } from "./icon";
import { vehicleMakes } from "../lib/vehicle-makes";

const symptoms=["AC is not cooling","Cooling changes while driving","Airflow feels weak","Electrical issue","Mechanical repair enquiry","Tuning enquiry","Winter maintenance enquiry","Summer maintenance enquiry","Something else"];
const inputStyle="h-12 min-w-0 rounded-md border border-line bg-elevated px-3 text-base text-ink placeholder:text-muted focus:border-brand focus:outline-none";

export function EnquiryForm(){
  const {t}=useLanguage();
  const [symptom,setSymptom]=useState("");
  const [branch,setBranch]=useState<keyof typeof branches>(primaryBranch);
  const [make,setMake]=useState("");
  const [model,setModel]=useState("");
  const [details,setDetails]=useState("");
  const [error,setError]=useState("");
  const [selectedService,setSelectedService]=useState("");
  useEffect(()=>{
    const id=new URLSearchParams(window.location.search).get("concern");
    const item=serviceItems.find(item=>item.id===id);
    if(item){setSelectedService(item.id);setSymptom(item.id.startsWith("mechanical")?"Mechanical repair enquiry":item.id.startsWith("winter")?"Winter maintenance enquiry":"Summer maintenance enquiry");}
  },[]);
  const firstSymptom=useRef<HTMLButtonElement>(null);
  const message=createEnquiryMessage({branch,symptom,make,model,details,service:serviceItems.find(item=>item.id===selectedService)?.title.en},t);
  const url=createWhatsAppUrl(branch,message);
  function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();if(!symptom){setError("Choose a concern to continue.");firstSymptom.current?.focus();return;}window.open(url,"_blank","noopener,noreferrer");}
  return <form onSubmit={submit} className="rounded-xl border border-line bg-surface p-5 sm:p-8">
    <div className="flex items-center gap-3"><span className="grid h-7 w-7 place-items-center rounded-full bg-[color:var(--brand-soft)] text-xs font-bold text-brand">1</span><h2 className="text-base font-bold"><T text="Choose a concern"/></h2></div>
    <div className="mt-5 grid gap-2 sm:grid-cols-2" role="group" aria-label={t("Choose a concern")}>{symptoms.map((item,index)=><button ref={index===0?firstSymptom:undefined} key={item} type="button" aria-pressed={symptom===item} onClick={()=>{setSymptom(item);setError("");}} className={"focus-ring min-h-12 rounded-md border p-3 text-start text-base font-medium transition "+(symptom===item?"border-brand bg-[color:var(--brand-soft)] text-brand":"border-line text-muted hover:border-brand")}><T text={item}/></button>)}</div>
    {error&&<p className="mt-3 text-base text-red-400" role="alert"><T text={error}/></p>}
    <div className="mt-7 grid gap-4 sm:grid-cols-2">
      <label className="grid gap-2 text-base font-medium sm:col-span-2"><T text="Service or symptom (optional)"/><select name="service" value={selectedService} onChange={event=>{const id=event.target.value;setSelectedService(id);if(id){setSymptom(id.startsWith("mechanical")?"Mechanical repair enquiry":id.startsWith("winter")?"Winter maintenance enquiry":"Summer maintenance enquiry");setError("");}}} className={inputStyle}><option value="">{t("Select a service")}</option>{serviceGroups.map(group=><optgroup key={group.id} label={t(group.title.en)}>{group.items.map(item=><option value={item.id} key={item.id}>{t(item.title.en)}</option>)}</optgroup>)}</select></label>
      <label className="grid gap-2 text-base font-medium"><T text="Vehicle make"/><select name="make" value={make} onChange={event=>setMake(event.target.value)} className={inputStyle}><option value="">{t("Select make")}</option>{vehicleMakes.map(item=><option key={item} value={item}>{t(item)}</option>)}</select></label>
      <label className="grid gap-2 text-base font-medium"><T text="Model / year"/><input name="model" dir="auto" maxLength={60} value={model} onChange={event=>setModel(event.target.value)} placeholder={t("e.g. Sonata 2022")} className={inputStyle}/></label>
      <label className="grid gap-2 text-base font-medium sm:col-span-2"><span><T text="Anything else to share?"/> <span className="font-normal text-muted"><T text="(optional)"/></span></span><input name="details" dir="auto" maxLength={180} value={details} onChange={event=>setDetails(event.target.value)} placeholder={t("Add a short note")} className={inputStyle}/></label>
    </div>
    <div className="mt-8 flex items-center gap-3"><span className="grid h-7 w-7 place-items-center rounded-full bg-[color:var(--brand-soft)] text-xs font-bold text-brand">2</span><h2 className="text-base font-bold"><T text="Choose your workshop"/></h2></div>
    <div className="mt-4 grid gap-2 sm:grid-cols-2" role="group" aria-label={t("Choose your workshop")}>{(Object.keys(branches) as Array<keyof typeof branches>).map(key=><button type="button" key={key} onClick={()=>setBranch(key)} aria-pressed={branch===key} className={"focus-ring rounded-md border p-4 text-start "+(branch===key?"border-brand bg-[color:var(--brand-soft)]":"border-line hover:border-brand")}><span className="float-end text-brand" aria-hidden="true">{branch===key?"✓":""}</span><b className="block text-base"><T text={branches[key].title}/></b><span className="mt-1 block text-xs text-muted"><T text={branches[key].country}/></span></button>)}</div>
    <details className="mt-6 border-y border-line py-4"><summary className="cursor-pointer text-base font-bold text-brand"><T text="Review your message"/></summary><pre dir="auto" className="mt-4 whitespace-pre-wrap break-words font-[inherit] text-base leading-7 text-muted">{message}</pre></details>
    <div className="mt-6">{symptom?<a className="primary-button w-full" href={url} target="_blank" rel="noopener noreferrer"><T text="Continue to WhatsApp"/><span className="directional-arrow"><Icon name="arrow" size={17}/></span></a>:<button type="submit" className="primary-button w-full"><T text="Continue to WhatsApp"/><span className="directional-arrow"><Icon name="arrow" size={17}/></span></button>}<p className="mt-4 text-xs leading-6 text-muted"><T text="Your message opens in WhatsApp for review. Sending it does not confirm an appointment."/></p></div>
  </form>;
}
