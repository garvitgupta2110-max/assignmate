"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  BookOpen,
  Presentation,
  CheckSquare,
  Calendar,
  ArrowRight,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 backdrop-blur-sm bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl">AssignTantra</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/features">
              <Button variant="ghost" size="sm">
                Features
              </Button>
            </Link>
            <Link href="/pricing">
              <Button variant="ghost" size="sm">
                Pricing
              </Button>
            </Link>
            <Link href="/offer">
              <Button variant="ghost" size="sm" className="text-primary">
                Poornima University
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="ghost" size="sm">
                About
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                size="sm"
                className="bg-gradient-to-r from-primary to-secondary"
              >
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent rounded-full blur-3xl -z-10" />

          <Link href="/offer" className="mx-auto mb-10 block max-w-4xl">
            <Card className="group border-primary/30 bg-gradient-to-r from-primary/10 via-card/80 to-secondary/10 transition-colors hover:border-primary/60">
              <CardContent className="flex flex-col items-center justify-between gap-4 p-5 text-center sm:flex-row sm:text-left">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <GraduationCap className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="font-bold">Poornima University students & teachers</p>
                    <p className="text-sm text-muted-foreground">Get free unlimited access to AssignTantra.</p>
                  </div>
                </div>
                <span className="inline-flex items-center font-semibold text-primary">
                  View offer
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </CardContent>
            </Card>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              Everything a Student Needs.
              <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                One Dashboard.
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Create resumes, build presentations, manage assignments, and
              organize your academic life effortlessly. All-in-one platform
              powered by AI.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                >
                  Get Started Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline">
                Watch Demo
              </Button>
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid md:grid-cols-4 gap-6 mt-20"
          >
            {[
              {
                icon: BookOpen,
                title: "Resume Builder",
                description: "Professional templates & AI assistance",
              },
              {
                icon: Presentation,
                title: "Presentations",
                description: "Create stunning slides with AI generation",
              },
              {
                icon: CheckSquare,
                title: "Assignments",
                description: "Track, organize & manage deadlines",
              },
              {
                icon: Calendar,
                title: "Timetable",
                description: "Plan your study schedule efficiently",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Card className="border-border/50 backdrop-blur-sm h-full">
                  <CardContent className="pt-6">
                    <feature.icon className="w-8 h-8 text-primary mb-4" />
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Academic Workflow Section */}
      <section className="border-t border-border/50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Your academic workflow, all in one place
            </h2>
            <p className="mt-4 text-muted-foreground">
              Move from planning your work to completing it with tools made for everyday student life.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: CheckSquare,
                title: "Plan your coursework",
                description:
                  "Keep personal and classroom assignments together, organize priorities, and see upcoming deadlines.",
              },
              {
                icon: Sparkles,
                title: "Create study materials",
                description:
                  "Build resumes and presentations with templates and AI tools to help you get started.",
              },
              {
                icon: Calendar,
                title: "Stay on schedule",
                description:
                  "Use your timetable and calendar to structure study time and keep important dates in view.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <Card className="h-full border-border/50 bg-card/40">
                  <CardContent className="p-6">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="border-border/50 backdrop-blur-sm">
            <CardContent className="pt-12 pb-12">
              <h2 className="text-3xl font-bold mb-4">Ready to transform your academic life?</h2>
              <p className="text-muted-foreground mb-8">
                Join thousands of students already using AssignTantra to ace their studies.
              </p>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                >
                  Start Your Free Trial
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
