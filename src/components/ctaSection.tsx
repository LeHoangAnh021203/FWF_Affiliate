import Link from "next/link"
import { Button } from "@/components/ui/Button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-primary/5 border-t border-border/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Ready to Start Earning?</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join thousands of successful affiliates promoting Face Wash Fox. Sign up today and start earning commissions.
        </p>

        <Link href="/signup">
          <Button size="lg" className="h-12 gap-2 flex items-center">
            Get Started Now
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>

        <p className="text-sm text-muted-foreground mt-6">No credit card required. Start earning immediately.</p>
      </div>
    </section>
  )
}
