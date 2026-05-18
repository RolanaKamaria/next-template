import { ArrowRight, Code2, Layers, Palette, Zap } from "lucide-react"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const features = [
  {
    icon: Code2,
    title: "TypeScript Ready",
    description:
      "Built with TypeScript for type safety and better developer experience.",
  },
  {
    icon: Palette,
    title: "Tailwind CSS",
    description:
      "Utility-first CSS framework for rapid UI development with dark mode support.",
  },
  {
    icon: Layers,
    title: "shadcn/ui Components",
    description:
      "Beautiful, accessible components that you can copy and customize.",
  },
  {
    icon: Zap,
    title: "Next.js 16",
    description:
      "The latest Next.js features including App Router, Server Components, and more.",
  },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto max-w-7xl px-4 py-24 md:py-32">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="mb-4 inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-sm">
               Your Next.js Starter Template
            </div>
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Build faster with a{" "}
              <span className="text-primary">modern stack</span>
            </h1>
            <p className="mb-8 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
              A production-ready Next.js template with TypeScript, Tailwind CSS,
              and shadcn/ui. Everything you need to start your next project.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button asChild variant="outline" size="lg">
                <a href="https://github.com/RolanaKamaria/next-template.git" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">View on GitHub</a>
              </Button>

              <Button asChild variant="ghost" size="lg">
                <Link href="/login" className="flex items-center">Log in</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="border-t border-border bg-muted/30 py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Everything you need
              </h2>
              <p className="text-lg text-muted-foreground">
                This template includes all the essentials for building modern
                web applications.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card
                  key={feature.title}
                  className="border-border/50 bg-background"
                >
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-muted/30 p-8 text-center md:p-12">
              <h2 className="mb-4 text-2xl font-bold tracking-tight sm:text-3xl">
                Ready to get started?
              </h2>
              <p className="mb-6 text-muted-foreground">
                Clone this template and start building your next project today.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Button size="lg">
                  Start Building
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
