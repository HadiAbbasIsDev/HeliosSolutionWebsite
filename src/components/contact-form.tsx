"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { CONTACT } from "@/lib/content"

const inputClasses =
  "flex w-full rounded-lg border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60 transition-shadow"

const DIRECT_MAILTO = `mailto:${CONTACT.mainEmail}?subject=${encodeURIComponent(
  "Booking my free 1-hour consultation"
)}&body=${encodeURIComponent(
  `Hi Heliox team,

I would like to book the free 1-hour consultation on Zoom.

My name:
My company:
What I want AI to take off my plate:
Times that suit me:

Thanks!`
)}`

/**
 * No-backend booking form: composes the request into a prefilled email
 * to the main Heliox ProtonMail inbox via the visitor's mail client.
 */
export function ContactForm() {
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    company: "",
    preferredTime: "",
    message: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `Free 1-hour consultation booking — ${form.name}${form.company ? ` (${form.company})` : ""}`
    )
    const body = encodeURIComponent(
      `Hi Heliox team,

I would like to book the free 1-hour consultation on Zoom.

Name: ${form.name}
Email: ${form.email}
Company: ${form.company || "-"}
Times that suit me: ${form.preferredTime || "Flexible"}

What I want AI to take off my plate:
${form.message}`
    )
    window.location.href = `mailto:${CONTACT.mainEmail}?subject=${subject}&body=${body}`
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor="name" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Name
          </label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            className={inputClasses}
            placeholder="Jane Doe"
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className={inputClasses}
            placeholder="jane@company.com"
            required
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor="company" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Company
          </label>
          <input
            id="company"
            name="company"
            value={form.company}
            onChange={handleChange}
            className={inputClasses}
            placeholder="Acme Corp"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="preferredTime" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            When suits you? <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="preferredTime"
            name="preferredTime"
            value={form.preferredTime}
            onChange={handleChange}
            className={inputClasses}
            placeholder="e.g. Tuesday afternoon, any day after 5pm"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          What are you building?
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          className={`${inputClasses} min-h-[140px] resize-y`}
          placeholder="Tell us a bit about your business and what you'd like AI to take off your plate…"
          required
        />
      </div>

      <Button type="submit" variant="premium" size="xl" className="w-full">
        Book my free hour
      </Button>
      <p className="text-xs text-muted-foreground text-center">
        This opens your email app with everything pre-filled — sent straight to{" "}
        {CONTACT.mainEmail}.
      </p>

      <div className="flex items-center gap-4 py-1" aria-hidden="true">
        <span className="h-px flex-1 bg-border" />
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">or</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <Button asChild type="button" variant="outline" size="xl" className="w-full">
        <a href={DIRECT_MAILTO}>Skip the form — email us directly</a>
      </Button>
      <p className="text-xs text-muted-foreground text-center">
        One click opens a ready-to-send booking email. No mail app set up? Write to us at{" "}
        <span className="text-foreground">{CONTACT.mainEmail}</span>.
      </p>
    </form>
  )
}
