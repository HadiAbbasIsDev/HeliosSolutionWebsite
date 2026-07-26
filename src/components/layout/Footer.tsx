import Link from "next/link"
import { Star } from "@/components/motion/star"
import { Logo } from "@/components/brand/logo"

const footerLinks = {
  studio: [
    { name: "Services", href: "/services" },
    { name: "Solutions", href: "/solutions" },
    { name: "Work", href: "/case-studies" },
    { name: "Custom AI", href: "/custom-models" },
    { name: "Enterprise", href: "/enterprise-ai" },
    { name: "Security", href: "/security" },
  ],
  company: [
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t bg-background pt-16 md:pt-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-8 mb-16">
          <div className="col-span-2 md:col-span-5">
            <Link href="/" className="group inline-flex items-center gap-2.5 mb-5">
              <Logo className="h-9 w-9" />
              <span className="font-display text-2xl font-semibold tracking-tighter">
                Heliox<span className="text-ember">.</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-6">
              An applied AI studio. 40+ AI specialists building custom systems that get real
              work done — private by design, live in weeks.
            </p>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <Star className="h-3 w-3 text-ember animate-spin-star" />
              Working worldwide, remote-first
            </div>
          </div>

          <div className="md:col-span-2 md:col-start-7">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-5">
              Studio
            </h3>
            <ul className="space-y-3">
              {footerLinks.studio.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/70 hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-5">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/70 hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-5">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:HelioxSolutions@protonmail.com"
                  className="text-foreground font-medium hover:text-ember transition-colors break-all"
                >
                  HelioxSolutions@protonmail.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:hadiabbas.tech@gmail.com"
                  className="text-foreground/70 hover:text-foreground transition-colors break-all"
                >
                  hadiabbas.tech@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:ashartanveercs@gmail.com"
                  className="text-foreground/70 hover:text-foreground transition-colors break-all"
                >
                  ashartanveercs@gmail.com
                </a>
              </li>
              <li className="text-foreground/70">+92 (33) 62615506</li>
            </ul>
          </div>
        </div>

        <div className="py-6 border-t flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Heliox Solutions. All rights reserved.
          </p>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            Built by the Heliox team
            <Star className="h-3 w-3 text-ember" />
          </p>
        </div>
      </div>

      {/* Ghost wordmark */}
      <div
        aria-hidden="true"
        className="text-stroke font-display select-none text-center text-[23vw] font-bold leading-[0.75] tracking-tighter -mb-[0.12em]"
      >
        HELIOX
      </div>
    </footer>
  )
}
