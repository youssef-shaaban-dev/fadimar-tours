"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";

interface ContactFormProps {
  defaultStyle?: string;
}

export default function ContactForm({ defaultStyle = "private" }: ContactFormProps) {
  const tContact = useTranslations("Contact");
  const tNav = useTranslations("Nav");

  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [style, setStyle] = useState(defaultStyle);
  const [guests, setGuests] = useState("");
  const [notes, setNotes] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  }

  return (
    <div
      id="contact"
      className="scroll-mt-24 relative overflow-hidden rounded-3xl border border-gold-400/45 bg-sand/75 p-7 text-ink shadow-[0_20px_50px_rgba(14,47,60,0.08)] sm:p-9"
    >
      <div className="rule-gold absolute inset-x-0 top-0" />
      <div className="relative z-10">
        <p className="font-caps text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
          {tContact("eyebrow")}
        </p>
        <h3 className="font-display mt-2 text-2xl font-semibold text-ink-900 sm:text-3xl">
          {tContact("title")}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
          {tContact("subtitle")}
        </p>

        <div className="mt-5 grid gap-2 border-y border-line py-4 text-xs font-medium text-ink sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-600" />
            <span>{tContact("location")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-gold-600" />
            <span>{tContact("hours")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 shrink-0 text-gold-600" />
            <span dir="ltr">{tContact("emailLabel")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 shrink-0 text-gold-600" />
            <span dir="ltr">{tContact("phoneLabel")}</span>
          </div>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-leaf-500/40 bg-white/90 p-6 text-center shadow-xs">
            <CheckCircle2 className="mx-auto h-10 w-10 text-leaf-500" />
            <h4 className="font-display mt-3 text-xl font-semibold text-ink-900">
              {tContact("form.successTitle")}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {tContact("form.successBody")}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName("");
                setEmail("");
                setGuests("");
                setNotes("");
              }}
              className="mt-5 rounded-full border border-line bg-sand px-5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-sand-200"
            >
              {tContact("form.reset")}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1 block text-xs font-semibold text-ink"
              >
                {tContact("form.name")}
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={tContact("form.namePlaceholder")}
                className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1 block text-xs font-semibold text-ink"
              >
                {tContact("form.email")}
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={tContact("form.emailPlaceholder")}
                className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-style"
                  className="mb-1 block text-xs font-semibold text-ink"
                >
                  {tContact("form.style")}
                </label>
                <select
                  id="contact-style"
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink focus:border-gold-500 focus:outline-none"
                >
                  <option value="private">{tNav("privateTours")}</option>
                  <option value="senior">{tNav("seniorTours")}</option>
                  <option value="solo">{tNav("soloTours")}</option>
                  <option value="honeymoon">{tNav("honeymoonTours")}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-guests"
                  className="mb-1 block text-xs font-semibold text-ink"
                >
                  {tContact("form.guests")}
                </label>
                <input
                  id="contact-guests"
                  type="text"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  placeholder={tContact("form.guestsPlaceholder")}
                  className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-gold-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-notes"
                className="mb-1 block text-xs font-semibold text-ink"
              >
                {tContact("form.notes")}
              </label>
              <textarea
                id="contact-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={tContact("form.notesPlaceholder")}
                className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-gold-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(224,83,43,0.3)] transition-all hover:bg-brand-600 active:scale-[0.99]"
            >
              <Send className="h-4 w-4" />
              <span>{tContact("form.submit")}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
