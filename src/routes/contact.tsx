import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({ meta: [{ title: "Contact · Lumière" }, { name: "description", content: "Reach the Lumière atelier — bookings, repairs, and bespoke commissions." }] }),
});

function Contact() {
  const [sending, setSending] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Message received", { description: "Our concierge will respond within 24 hours." });
    }, 900);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <header className="text-center mb-16 animate-fade-up">
        <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Concierge</span>
        <h1 className="font-display text-5xl md:text-6xl mt-2">Get in touch</h1>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
          Bookings, repairs, and bespoke commissions — our concierge replies within 24 hours.
        </p>
      </header>

      <div className="grid lg:grid-cols-5 gap-10">
        <aside className="lg:col-span-2 space-y-4">
          {[
            { I: MapPin, t: "Atelier", v: "Via dei Servi 12, 50122 Firenze, Italia" },
            { I: Mail, t: "Email", v: "concierge@lumiere.maison" },
            { I: Phone, t: "Telephone", v: "+39 055 0140 220" },
            { I: Clock, t: "Hours", v: "Tue–Sat · 10:00 – 19:00 CET" },
          ].map(({ I, t, v }, i) => (
            <div
              key={t}
              className="p-6 rounded-2xl border bg-card flex gap-4 hover-lift animate-fade-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <span className="h-11 w-11 shrink-0 rounded-full bg-gold-gradient text-ink flex items-center justify-center">
                <I className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">{t}</p>
                <p className="mt-1 font-display text-lg">{v}</p>
              </div>
            </div>
          ))}
        </aside>

        <form onSubmit={onSubmit} className="lg:col-span-3 rounded-3xl bg-card border p-8 md:p-10 space-y-5 animate-fade-up">
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="First name" name="first" />
            <Field label="Last name" name="last" />
          </div>
          <Field label="Email" name="email" type="email" />
          <Field label="Subject" name="subject" />
          <div>
            <label className="text-xs tracking-[0.3em] uppercase text-muted-foreground">Message</label>
            <textarea
              required
              name="message"
              rows={5}
              className="mt-2 w-full bg-transparent border-b border-border focus:border-accent outline-none py-2 resize-none transition-colors"
            />
          </div>
          <button
            disabled={sending}
            className="rounded-full bg-foreground text-background px-8 py-3.5 text-sm tracking-wide hover:opacity-90 transition disabled:opacity-50"
          >
            {sending ? "Sending..." : "Send message"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label className="text-xs tracking-[0.3em] uppercase text-muted-foreground">{label}</label>
      <input
        required
        type={type}
        name={name}
        className="mt-2 w-full bg-transparent border-b border-border focus:border-accent outline-none py-2 transition-colors"
      />
    </div>
  );
}
