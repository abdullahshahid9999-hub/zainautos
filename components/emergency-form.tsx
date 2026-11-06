"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { branches, primaryBranch } from "../lib/branches";
import { createEmergencyMessage } from "../lib/emergency-message";
import { createWhatsAppUrl } from "../lib/enquiry-message";
import { T, useLanguage } from "./language-provider";
import { Icon } from "./icon";
import { vehicleMakes } from "../lib/vehicle-makes";

type Field = "make" | "vehicle" | "problem" | "location";
const inputClass = "emergency-input";

export function EmergencyForm() {
  const { t } = useLanguage();
  const [branch, setBranch] = useState<keyof typeof branches>(primaryBranch);
  const [values, setValues] = useState({ make: "", vehicle: "", problem: "", location: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [locating, setLocating] = useState(false);
  const [locationStatus, setLocationStatus] = useState("");
  const [locationFailed, setLocationFailed] = useState(false);
  const vehicleRef = useRef<HTMLInputElement>(null);
  const makeRef = useRef<HTMLSelectElement>(null);
  const problemRef = useRef<HTMLTextAreaElement>(null);
  const locationRef = useRef<HTMLTextAreaElement>(null);
  const locationRevision = useRef(0);
  const locationRequest = useRef(0);

  useEffect(() => () => { locationRequest.current += 1; }, []);

  function update(field: Field, value: string) {
    if (field === "location") {
      locationRevision.current += 1;
      setLocationStatus("");
      setLocationFailed(false);
    }
    setValues(previous => ({ ...previous, [field]: value }));
    setErrors(previous => ({ ...previous, [field]: undefined }));
  }

  function useCurrentLocation() {
    if (!navigator.geolocation || !window.isSecureContext) {
      setLocationStatus("Current location is unavailable. Enter an address, landmark or map link instead.");
      setLocationFailed(true);
      locationRef.current?.focus();
      return;
    }
    const request = ++locationRequest.current;
    const revision = locationRevision.current;
    setLocating(true);
    setLocationFailed(false);
    setLocationStatus("Finding your location…");
    navigator.geolocation.getCurrentPosition(position => {
      if (request !== locationRequest.current) return;
      setLocating(false);
      // A late GPS response must not overwrite a location the visitor has typed.
      if (revision !== locationRevision.current) return;
      const latitude = position.coords.latitude.toFixed(6);
      const longitude = position.coords.longitude.toFixed(6);
      setValues(previous => ({ ...previous, location: `https://www.google.com/maps?q=${latitude},${longitude}` }));
      setErrors(previous => ({ ...previous, location: undefined }));
      setLocationStatus("Map location added. Check it before sending.");
    }, error => {
      if (request !== locationRequest.current) return;
      setLocating(false);
      if (revision !== locationRevision.current) return;
      setLocationFailed(true);
      setLocationStatus(error.code === 1
        ? "Location permission was denied. Enter an address, landmark or map link instead."
        : "Could not find your location. Enter an address, landmark or map link instead.");
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
  }

  const message = createEmergencyMessage({ branch, ...values }, t);
  const url = createWhatsAppUrl(branch, message);
  const ready = Boolean(values.make && values.problem.trim() && values.location.trim());

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<Field, string>> = {};
    if (!values.make) nextErrors.make = "Select your car make.";
    if (!values.problem.trim()) nextErrors.problem = "Describe the problem with your car.";
    if (!values.location.trim()) nextErrors.location = "Add your location so the team knows where you are.";
    setErrors(nextErrors);
    const first = (["make", "problem", "location"] as const).find(field => nextErrors[field]);
    if (first) {
      ({ make: makeRef, problem: problemRef, location: locationRef })[first].current?.focus();
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return <form className="emergency-form" onSubmit={submit} noValidate>
    <div className="emergency-form-heading"><span className="emergency-badge"><T text="Emergency contact"/></span><h2><T text="Send the essentials."/></h2></div>
    <label className="emergency-field"><span><T text="Workshop to contact"/></span>
      <select name="branch" value={branch} onChange={event => setBranch(event.target.value as keyof typeof branches)} className={inputClass}>
        {Object.entries(branches).map(([key, workshop]) => <option key={key} value={key}>{t(workshop.name)}</option>)}
      </select>
    </label>
    <label className="emergency-field" htmlFor="emergency-make"><span><T text="Vehicle make"/></span>
      <select id="emergency-make" name="make" ref={makeRef} className={inputClass} required value={values.make} onChange={event => update("make", event.target.value)} aria-invalid={Boolean(errors.make)} aria-describedby={errors.make ? "emergency-make-error" : undefined}>
        <option value="">{t("Select make")}</option>{vehicleMakes.map(make => <option key={make} value={make}>{t(make)}</option>)}
      </select>
      {errors.make && <span id="emergency-make-error" className="emergency-error" role="alert">{t(errors.make)}</span>}
    </label>
    <label className="emergency-field" htmlFor="emergency-vehicle"><span><T text="Model / year"/> <T text="(optional)"/></span>
      <input id="emergency-vehicle" name="vehicle" ref={vehicleRef} className={inputClass} dir="auto" maxLength={120} value={values.vehicle} onChange={event => update("vehicle", event.target.value)} placeholder={t("e.g. Sonata 2022, white")}/>
    </label>
    <label className="emergency-field" htmlFor="emergency-problem"><span><T text="Problem details"/></span>
      <textarea id="emergency-problem" name="problem" ref={problemRef} className={inputClass} dir="auto" required rows={3} maxLength={600} value={values.problem} onChange={event => update("problem", event.target.value)} placeholder={t("What happened? Can the car start or move?")} aria-invalid={Boolean(errors.problem)} aria-describedby={errors.problem ? "emergency-problem-error" : undefined}/>
      {errors.problem && <span id="emergency-problem-error" className="emergency-error" role="alert">{t(errors.problem)}</span>}
    </label>
    <div className="emergency-field">
      <label htmlFor="emergency-location"><T text="Your current location"/></label>
      <textarea id="emergency-location" name="location" ref={locationRef} className={inputClass} dir="auto" required rows={2} maxLength={400} value={values.location} onChange={event => update("location", event.target.value)} placeholder={t("Address, nearby landmark or Google Maps link")} aria-invalid={Boolean(errors.location)} aria-describedby={errors.location ? "emergency-location-help emergency-location-error" : "emergency-location-help"}/>
      {errors.location && <span id="emergency-location-error" className="emergency-error" role="alert">{t(errors.location)}</span>}
      <button type="button" className="secondary-button emergency-location-button" disabled={locating} aria-busy={locating} onClick={useCurrentLocation}><Icon name="pin" size={18}/><T text={locating ? "Finding location…" : "Use my current location"}/></button>
      <p id="emergency-location-help" className="emergency-help"><T text="Location access is optional. You can type your location instead."/></p>
      {locationStatus && <p role="status" aria-live="polite" className={locationFailed ? "emergency-error" : "emergency-help"}><T text={locationStatus}/></p>}
    </div>
    <details className="emergency-preview"><summary><T text="Review your message"/></summary><pre dir="auto">{message}</pre></details>
    {ready ? <a href={url} className="primary-button emergency-submit" target="_blank" rel="noopener noreferrer"><T text="Continue to WhatsApp"/><span className="directional-arrow"><Icon name="arrow" size={18}/></span></a>
      : <button type="submit" className="primary-button emergency-submit"><T text="Continue to WhatsApp"/><span className="directional-arrow"><Icon name="arrow" size={18}/></span></button>}
    <p className="emergency-help"><T text="Review and send the message in WhatsApp. Availability and any assistance are confirmed by the workshop."/></p>
    <a className="emergency-call" href={"tel:+" + branches[branch].phone}><Icon name="phone" size={19}/><span><T text="Prefer to call?"/> <bdi dir="ltr">{branches[branch].displayPhone}</bdi></span></a>
  </form>;
}
