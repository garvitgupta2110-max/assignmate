"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, GraduationCap, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function PoornimaOfferPage() {
  const benefits = [
    "Unlimited assignment tracking",
    "Access for both Poornima University students and teachers",
    "No payment required for eligible Poornima University members",
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
              <Sparkles className="h-5 w-5 text-white" />
            </span>
            <span className="text-xl font-bold">AssignTantra</span>
          </Link>
          <Link href="/">
            <Button variant="ghost" size="sm">Back to Home</Button>
          </Link>
        </div>
      </nav>

      <section className="relative px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="absolute inset-x-0 top-20 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-primary/15 blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <GraduationCap className="h-9 w-9" />
          </div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            <Sparkles className="h-4 w-4" />
            Poornima University offer
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Free unlimited access
            <span className="mt-2 block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              for Poornima students and teachers
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Organize coursework, create study materials, and manage academic work
            with AssignTantra. Eligible Poornima University students and teachers
            can use the platform with unlimited access at no cost.
          </p>

          <Card className="mx-auto mt-10 max-w-2xl border-border/60 bg-card/70 text-left backdrop-blur">
            <CardContent className="p-6 sm:p-8">
              <h2 className="mb-5 text-xl font-bold">Included in the offer</h2>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/login" className="flex-1">
                  <Button size="lg" className="w-full bg-gradient-to-r from-primary to-secondary">
                    Sign in / create an account
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/pricing" className="flex-1">
                  <Button size="lg" variant="outline" className="w-full">
                    View all plans
                  </Button>
                </Link>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                To activate the offer, sign up as a student or teacher and enter
                “Poornima University” as your college. Existing users can update
                this under Settings → Profile Information.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    </main>
  );
}
