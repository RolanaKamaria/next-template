import type { Metadata } from "next"
import { Users, Target, Award } from "lucide-react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about us and our mission.",
}

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero */}
        <section className="container mx-auto max-w-7xl px-4 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">
              About Us
            </h1>
            <p className="text-lg text-muted-foreground">
              We&apos;re on a mission to make web development faster and more
              enjoyable for everyone.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="border-t border-border bg-muted/30 py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="grid gap-12 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Community First</h3>
                <p className="text-muted-foreground">
                  We build for the community and with the community.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Focus on Quality</h3>
                <p className="text-muted-foreground">
                  Every detail matters. We strive for excellence in everything.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">
                  Innovation Driven
                </h3>
                <p className="text-muted-foreground">
                  Always exploring new ideas and pushing boundaries.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
