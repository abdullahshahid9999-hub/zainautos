import { branches } from "./branches";

export type EmergencyDetails = {
  branch: keyof typeof branches;
  make: string;
  vehicle: string;
  problem: string;
  location: string;
};

export function createEmergencyMessage(values: EmergencyDetails, t: (key: string) => string) {
  return [
    t("Emergency vehicle enquiry"),
    t("Hello, I need urgent help with my car."),
    "",
    `${t("Workshop")}: ${t(branches[values.branch].name)}`,
    `${t("Car details")}: ${[t(values.make), values.vehicle.trim()].filter(Boolean).join(" — ")}`,
    `${t("Problem details")}: ${values.problem.trim()}`,
    `${t("Location")}: ${values.location.trim()}`,
  ].join("\n");
}
