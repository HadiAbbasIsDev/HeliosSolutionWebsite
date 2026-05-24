import Link from "next/link"

const footerLinks = {
  company: [
    { name: "About", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
    { name: "Blog", href: "/blog" },
  ],
  services: [
    { name: "Enterprise AI", href: "/services" },
    { name: "Custom Models", href: "/custom-models" },
    { name: "AI Automation", href: "/services" },
    { name: "Security & Governance", href: "/security" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t bg-background pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold tracking-tight">Heliox</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm mb-6">
              Empowering enterprise transformation through secure, scalable, and sophisticated AI solutions. We build the future of automated operations.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-sm tracking-widest text-foreground/80 uppercase">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm tracking-widest text-foreground/80 uppercase">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm tracking-widest text-foreground/80 uppercase">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Heliox AI Inc. All rights reserved.
          </p>
          <div className="flex bg-secondary rounded-full px-4 py-1.5 border">
             <span className="text-xs font-mono text-muted-foreground">SOC2 Type II Certified</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
