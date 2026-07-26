"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { CONTACT } from "@/lib/content"

const inputClasses =
  "flex w-full rounded-lg border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60 transition-shadow"

/**
 * No-backend contact form: composes the message into a prefilled email
 * to the main Heliox inbox via the visitor's mail client.
 */
export function ContactForm() {
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `Project inquiry from ${form.name}${form.company ? ` (${form.company})` : ""}`
    )
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\n\n${form.message}`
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
        Send message
      </Button>
      <p className="text-xs text-muted-foreground text-center">
        This opens your email app with everything pre-filled — sent straight to{" "}
        {CONTACT.mainEmail}.
      </p>
    </form>
  )
}
