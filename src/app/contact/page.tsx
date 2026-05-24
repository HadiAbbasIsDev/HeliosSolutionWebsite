import { AnimatedSection } from "@/components/ui/animated-section"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <AnimatedSection direction="left">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">Partner With Us</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Our architecture and strategy consulting teams are ready to discuss your enterprise requirements.
            Fill out the form to schedule a technical discovery session.
          </p>
          <div className="space-y-6 text-muted-foreground">
            <div>
              <p className="font-semibold text-foreground">Global Headquarters</p>
              <p>100 Enterprise Way, Suite 400<br />San Francisco, CA 94107</p>
            </div>
            <div>
              <p className="font-semibold text-foreground">Direct Inquiries</p>
              <p>partnerships@helioxSolutionAI.com<br />+92 (33) 62615506 </p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection direction="right" delay={0.2} className="card border rounded-2xl p-8 bg-card shadow-sm">
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="first-name" className="text-sm font-medium">First Name</label>
                <input id="first-name" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" placeholder="Jane" required />
              </div>
              <div className="space-y-2">
                <label htmlFor="last-name" className="text-sm font-medium">Last Name</label>
                <input id="last-name" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" placeholder="Doe" required />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Work Email</label>
              <input id="email" type="email" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="jane@company.com" required />
            </div>

            <div className="space-y-2">
              <label htmlFor="company" className="text-sm font-medium">Company Name</label>
              <input id="company" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="Acme Corp" required />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">Project Scope</label>
              <textarea id="message" className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="Describe your operational goals..." required />
            </div>

            <Button type="submit" variant="premium" className="w-full h-12 text-base">Request Consultation</Button>
            <p className="text-xs text-muted-foreground text-center">By submitting, you agree to our Privacy Policy and Enterprise Service Terms.</p>
          </form>
        </AnimatedSection>
      </div>
    </div>
  )
}
