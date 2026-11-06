import { branches } from "./branches";

export type EnquiryDetails = { branch: keyof typeof branches; symptom: string; make: string; model: string; details: string; service?:string };
export function createEnquiryMessage(values: EnquiryDetails, t: (key: string) => string) {
  const vehicle = [t(values.make), values.model.trim()].filter(Boolean).join(" ");
  const lines = [t("Hello, I would like to ask about my car."), `${t("Workshop")}: ${t(branches[values.branch].name)}`];
  if (values.symptom) lines.push(`${t("Concern")}: ${t(values.symptom)}`);
  if (values.service) lines.push(`${t("Service")}: ${t(values.service)}`);
  if (vehicle) lines.push(`${t("Vehicle")}: ${vehicle}`);
  if (values.details.trim()) lines.push(`${t("Details")}: ${values.details.trim()}`);
  return lines.join("\n");
}
export function createWhatsAppUrl(branch: keyof typeof branches, message: string) {
  return `https://wa.me/${branches[branch].phone}?text=${encodeURIComponent(message)}`;
}
