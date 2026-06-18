import Link from "next/link"
import Image from "next/image"
import helioxLogo from "@/app/helioxImg.png"

const footerLinks = {
  company: [
    { name: "About", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
    { name: "Blog", href: "/blog" },
  ],
  services: [
    { name: "AI for Business", href: "/services" },
    { name: "Tailored AI", href: "/custom-models" },
    { name: "Task Automation", href: "/services" },
    { name: "Safety & Privacy", href: "/security" },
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
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <Image
                src={helioxLogo}
                alt="Heliox logo"
                width={36}
                height={36}
                className="h-8 w-8 object-contain rounded-md"
              />
              <span className="text-2xl font-bold tracking-tight">Heliox</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm mb-6">
              Helping businesses of all sizes use AI to save time, cut costs, and serve customers better — safely and simply.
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
         
        
        </div>
      </div>
    </footer>
  )
}
