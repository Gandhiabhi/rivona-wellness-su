"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  SERVICE_CATEGORIES,
  SPA_SERVICES,
  getServiceBySlug,
  getServicesByCategory,
} from "@/data/services";
import {
  CONTACT_FAQS,
  RESERVATION_STORAGE_KEY,
  SITE_CONFIG,
  pushGoogleAndMetaLeadEvents,
  type ReservationSubmission,
} from "@/lib/site";
import { InstagramFeedSection } from "./InstagramFeedSection";
import { EDITORIAL_EASE, FadeUp } from "./MotionPrimitives";

const COUNTRY_CODES = [
  { code: "+91", label: "IN (+91)" },
  { code: "+1", label: "US/CA (+1)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+971", label: "UAE (+971)" },
  { code: "+61", label: "AU (+61)" },
  { code: "+65", label: "SG (+65)" },
  { code: "+49", label: "DE (+49)" },
  { code: "+33", label: "FR (+33)" },
  { code: "+81", label: "JP (+81)" },
];

const TIME_SLOTS = [
  "Morning (11:00 AM – 1:00 PM)",
  "Afternoon (1:00 PM – 5:00 PM)",
  "Evening (5:00 PM – 9:00 PM)",
];

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  date?: string;
}

export function ContactClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefersReduced = useReducedMotion();

  const serviceSlug = searchParams.get("service");
  const initialService = getInitialServiceTitle(serviceSlug);

  const todayIso = new Date().toISOString().split("T")[0];

  const [fullName, setFullName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [experience, setExperience] = useState(initialService);
  const [preferredDate, setPreferredDate] = useState(todayIso);
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (serviceSlug) {
      const matched = getServiceBySlug(serviceSlug);
      if (matched) {
        setExperience(matched.title);
      }
    }
  }, [serviceSlug]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 6 || digitsOnly.length > 12) {
      nextErrors.phone = "Please enter a valid 6–12 digit phone number.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!preferredDate) {
      nextErrors.date = "Please choose a preferred date.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const matchedService = SPA_SERVICES.find((s) => s.title === experience);
    const numericPrice = matchedService?.rates?.[0]?.price
      ? Number(matchedService.rates[0].price.replace(/[^\d]/g, "")) || 0
      : 0;
    const bookingRef = `RIV-${Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase()}`;

    const submission: ReservationSubmission = {
      bookingRef,
      fullName: fullName.trim(),
      countryCode,
      phone: phone.replace(/\D/g, ""),
      email: email.trim(),
      experience,
      category: matchedService?.category ?? "SPA THERAPY",
      value: numericPrice,
      preferredDate,
      preferredTime,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
      tracked: true,
    };

    try {
      window.sessionStorage.setItem(
        RESERVATION_STORAGE_KEY,
        JSON.stringify(submission)
      );
    } catch {
      // Ignore storage restrictions
    }

    pushGoogleAndMetaLeadEvents(submission);

    window.setTimeout(() => {
      router.push("/thank-you");
    }, 350);
  };

  return (
    <>
      {/* Reception Hero Showcase (image-only, uncropped full 3:2 frame) */}
      <section
        aria-label="Rivona Reception Sanctuary"
        className="bg-[#FBF8F4] pt-24 pb-8 sm:pt-28 sm:pb-12 border-b border-[#EFE6DA]"
      >
        <h1 className="sr-only">Plan Your Visit</h1>
        <div className="w-full max-w-[1040px] mx-auto px-4 sm:px-6 md:px-10">
          <FadeUp>
            <div className="overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] border border-[#DFC7A9] bg-[#F3E9DC] shadow-[0_24px_65px_rgba(35,31,29,0.1)]">
              <img
                src="/images/lounge-moment.jpg"
                alt="Take a moment. You deserve it. - Rivona The House Of Wellness reception lounge"
                className="rivona-photo block w-full h-auto"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Booking Intro & Two-Column Reservation Section */}
      <section className="bg-white py-20 md:py-28">
        <div className="rivona-container">
          <FadeUp className="max-w-2xl mb-14 md:mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-normal text-[#231F1D] leading-[1.12]">
              Booking should feel{" "}
              <span className="italic text-[#C17B70]">effortless.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#6E635D] leading-relaxed">
              Share a few details, and our team will help you choose the perfect
              experience.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Reservation Form */}
            <FadeUp className="lg:col-span-7">
              <div className="rounded-[2rem] border border-[#EFE6DA] bg-[#FBF8F4] p-7 sm:p-10">
                <p className="eyebrow">RESERVATION DETAILS</p>
                <h3 className="mt-2 font-display text-3xl font-normal text-[#231F1D]">
                  Tell us about your visit
                </h3>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-8 space-y-6"
                >
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-medium tracking-[0.12em] uppercase text-[#231F1D] mb-2"
                    >
                      Full Name <span className="text-[#C17B70]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName)
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="e.g. Aarav Mehta"
                      className="w-full rounded-2xl border border-[#E3CBAB] bg-white px-4 py-3.5 text-sm text-[#231F1D] placeholder:text-[#6E635D]/60 focus:border-[#C17B70] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#A8645A]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone + Country Code */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-medium tracking-[0.12em] uppercase text-[#231F1D] mb-2"
                    >
                      Phone Number <span className="text-[#C17B70]">*</span>
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <select
                        aria-label="Country Code"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="sm:w-36 rounded-2xl border border-[#E3CBAB] bg-white px-4 py-3.5 text-sm text-[#231F1D] focus:border-[#C17B70] focus:outline-none"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone)
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="99999 99999"
                        className="flex-1 rounded-2xl border border-[#E3CBAB] bg-white px-4 py-3.5 text-sm text-[#231F1D] placeholder:text-[#6E635D]/60 focus:border-[#C17B70] focus:outline-none"
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#A8645A]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium tracking-[0.12em] uppercase text-[#231F1D] mb-2"
                    >
                      Email Address <span className="text-[#C17B70]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email)
                          setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="aarav@example.com"
                      className="w-full rounded-2xl border border-[#E3CBAB] bg-white px-4 py-3.5 text-sm text-[#231F1D] placeholder:text-[#6E635D]/60 focus:border-[#C17B70] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#A8645A]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Preferred Experience */}
                  <div>
                    <label
                      htmlFor="experience"
                      className="block text-xs font-medium tracking-[0.12em] uppercase text-[#231F1D] mb-2"
                    >
                      Preferred Experience
                    </label>
                    <select
                      id="experience"
                      name="experience"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full rounded-2xl border border-[#E3CBAB] bg-white px-4 py-3.5 text-sm text-[#231F1D] focus:border-[#C17B70] focus:outline-none"
                    >
                      {SERVICE_CATEGORIES.map((category) => (
                        <optgroup key={category} label={category}>
                          {getServicesByCategory(category).map((service) => (
                            <option key={service.slug} value={service.title}>
                              {service.title} ({service.priceSummary})
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-xs font-medium tracking-[0.12em] uppercase text-[#231F1D] mb-2"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        min={todayIso}
                        value={preferredDate}
                        onChange={(e) => {
                          setPreferredDate(e.target.value);
                          if (errors.date)
                            setErrors((prev) => ({ ...prev, date: undefined }));
                        }}
                        className="w-full rounded-2xl border border-[#E3CBAB] bg-white px-4 py-3.5 text-sm text-[#231F1D] focus:border-[#C17B70] focus:outline-none"
                      />
                      {errors.date && (
                        <p className="mt-1.5 text-xs text-[#A8645A]">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="preferredTime"
                        className="block text-xs font-medium tracking-[0.12em] uppercase text-[#231F1D] mb-2"
                      >
                        Preferred Time
                      </label>
                      <select
                        id="preferredTime"
                        name="preferredTime"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full rounded-2xl border border-[#E3CBAB] bg-white px-4 py-3.5 text-sm text-[#231F1D] focus:border-[#C17B70] focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message / Special Requests */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium tracking-[0.12em] uppercase text-[#231F1D] mb-2"
                    >
                      Message / Special Requests
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Let us know preferred pressure, aroma notes, couple's suite requests, or membership enquiry..."
                      className="w-full rounded-2xl border border-[#E3CBAB] bg-white px-4 py-3.5 text-sm text-[#231F1D] placeholder:text-[#6E635D]/60 focus:border-[#C17B70] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#C17B70] px-7 py-4 text-xs sm:text-sm font-medium tracking-[0.15em] uppercase text-white transition-all duration-300 hover:bg-[#A8645A] disabled:opacity-70"
                  >
                    <span>
                      {submitting
                        ? "Sending Request..."
                        : "Reserve Your Experience"}
                    </span>
                    {!submitting && (
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    )}
                  </button>
                </form>
              </div>
            </FadeUp>

            {/* Right: Sanctuary Details */}
            <FadeUp delay={0.12} className="lg:col-span-5 space-y-6">
              <div>
                <p className="eyebrow">SANCTUARY DETAILS</p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-[#231F1D]">
                  Visit {SITE_CONFIG.brandName}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#6E635D] leading-relaxed">
                  Experience luxury, comfort, and genuine hospitality from the
                  moment you arrive.
                </p>
              </div>

              <div className="space-y-4">
                {/* Hours Card */}
                <div className="rounded-3xl border border-[#EFE6DA] bg-[#FBF8F4] p-6 flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E3CBAB] bg-white text-[#C17B70]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C17B70]">
                      Hours
                    </p>
                    <p className="mt-1 font-display text-2xl text-[#231F1D]">
                      Every Day
                    </p>
                    <p className="text-sm text-[#6E635D]">
                      {SITE_CONFIG.hoursCompact}
                    </p>
                  </div>
                </div>

                {/* Location Card */}
                <div className="rounded-3xl border border-[#EFE6DA] bg-[#FBF8F4] p-6 flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E3CBAB] bg-white text-[#C17B70]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="space-y-2">
                    <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C17B70]">
                      Location
                    </p>
                    <p className="font-display text-2xl text-[#231F1D]">
                      Surat
                    </p>
                    <p className="text-sm leading-relaxed text-[#6E635D]">
                      {SITE_CONFIG.address}
                    </p>
                    <a
                      href={SITE_CONFIG.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#C17B70] hover:text-[#A8645A]"
                    >
                      <span>Directions →</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Contact Card */}
                <div className="rounded-3xl border border-[#EFE6DA] bg-[#FBF8F4] p-6 flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E3CBAB] bg-white text-[#C17B70]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="space-y-2">
                    <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#C17B70]">
                      Contact
                    </p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="block font-display text-2xl text-[#231F1D] hover:text-[#C17B70] transition-colors"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                    <a
                      href={SITE_CONFIG.emailHref}
                      className="inline-flex items-center gap-2 text-sm text-[#6E635D] break-all hover:text-[#C17B70] transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#C17B70]" />
                      <span>{SITE_CONFIG.email}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Architectural Reception Desk Preview */}
              <div className="overflow-hidden rounded-3xl border border-[#EFE6DA] bg-[#FBF8F4] aspect-[16/10] group">
                <img
                  src="/images/reception-interior.jpg"
                  alt="Rivona The House Of Wellness reception desk in Surat"
                  loading="lazy"
                  className="rivona-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* FAQs Accordion */}
      <section className="bg-[#FBF8F4] py-20 md:py-28 border-t border-[#EFE6DA]">
        <div className="rivona-container max-w-4xl">
          <FadeUp className="text-center mb-12 md:mb-14">
            <p className="eyebrow">REASSURANCE BEFORE YOU ARRIVE</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#231F1D]">
              Answers Before You Arrive
            </h2>
          </FadeUp>

          <div className="space-y-4">
            {CONTACT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-3xl border border-[#EFE6DA] bg-white overflow-hidden transition-colors hover:border-[#E3CBAB]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 sm:px-8 py-5 sm:py-6 text-left"
                  >
                    <span className="font-display text-xl sm:text-2xl font-normal text-[#231F1D]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#C17B70] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          prefersReduced
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReduced
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 sm:px-8 pb-6 pt-1 text-sm sm:text-base leading-relaxed text-[#6E635D] border-t border-[#EFE6DA]">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <InstagramFeedSection />
    </>
  );
}

function getInitialServiceTitle(slug: string | null): string {
  if (slug) {
    const matched = SPA_SERVICES.find((s) => s.slug === slug);
    if (matched) return matched.title;
  }
  return "Deep Tissue Massage";
}
