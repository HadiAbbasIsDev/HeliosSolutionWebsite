"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Star } from "@/components/motion/star"
import { Logo } from "@/components/brand/logo"

const navItems = [
  { name: "Services", path: "/services" },
  { name: "Solutions", path: "/solutions" },
  { name: "Work", path: "/case-studies" },
  { name: "About", path: "/about" },
  { name: "Blog", path: "/blog" },
]

export function Navbar() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  React.useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen])

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled && !mobileMenuOpen
          ? "bg-background/75 backdrop-blur-md border-b border-border/60"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-2.5 hover:opacity-90 transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Logo className="h-9 w-9 md:h-10 md:w-10" />
            <span className="font-display text-xl md:text-2xl font-semibold tracking-tighter">
              Heliox<span className="text-ember">.</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 rounded-full border border-border/70 bg-background/60 backdrop-blur-sm px-2 py-1.5">
            {navItems.map((item) => {
              const active = pathname === item.path
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                    active ? "text-background" : "text-foreground/65 hover:text-foreground"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-foreground"
                      transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Button asChild variant="premium">
              <Link href="/contact">Book a free call</Link>
            </Button>
          </div>

          {/* Mobile controls */}
          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle />
            <button
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="p-2 text-foreground/80 hover:text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden fixed inset-0 top-16 z-40 bg-background flex flex-col"
          >
            <nav className="flex-1 flex flex-col justify-center px-6 gap-2">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-4 py-3 font-display text-4xl font-semibold tracking-tighter",
                      pathname === item.path ? "text-ember" : "text-foreground"
                    )}
                  >
                    <Star className="h-4 w-4 text-ember" />
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="px-6 pb-10 space-y-4"
            >
              <Button asChild variant="premium" size="xl" className="w-full">
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  Book a free call
                </Link>
              </Button>
              <a
                href="mailto:HelioxSolutions@protonmail.com"
                className="block text-center font-mono text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                HelioxSolutions@protonmail.com
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
