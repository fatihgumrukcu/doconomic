"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fadeUp, stagger } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants/routes";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Perfect for trying out Doconomic.",
    features: [
      "5 PDF operations/month",
      "Max 10 MB per file",
      "PDF editing & annotation",
      "Basic merge & split",
      "Export as PDF",
      "Email support",
    ],
    cta: "Start for Free",
    href: ROUTES.auth.register,
    highlighted: false,
    variant: "outline" as const,
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    description: "For professionals and growing teams.",
    features: [
      "Unlimited operations",
      "Max 500 MB per file",
      "All tools including AI",
      "Priority processing",
      "Bulk export & batch",
      "API access (1,000 calls/mo)",
      "Priority email support",
      "Advanced compression",
    ],
    cta: "Start Pro Trial",
    href: ROUTES.auth.register,
    highlighted: true,
    badge: "Most Popular",
    variant: "brand" as const,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations at scale.",
    features: [
      "Everything in Pro",
      "Unlimited file size",
      "Team management",
      "SSO / SAML",
      "Unlimited API access",
      "SLA guarantee (99.9%)",
      "Dedicated account manager",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    href: "#",
    highlighted: false,
    variant: "outline" as const,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-canvas py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <motion.p variants={fadeUp} className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            Pricing
          </motion.p>
          <motion.h2 variants={fadeUp} className="max-w-2xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Simple, transparent pricing
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Start free. Upgrade when you&apos;re ready. No hidden fees, no surprises.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-6 lg:grid-cols-3 lg:items-start"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeUp}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className={cn(
                "relative flex flex-col rounded-2xl border p-8 transition-shadow duration-300",
                plan.highlighted
                  ? "border-primary/40 bg-canvas-elevated shadow-glow"
                  : "border-border bg-canvas-elevated hover:border-primary/20 hover:shadow-glow-sm"
              )}
            >
              {plan.highlighted && (
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-primary/5 to-transparent" />
              )}

              {plan.badge && (
                <div className="mb-4">
                  <Badge variant="brand" className="gap-1">
                    <Sparkles className="h-2.5 w-2.5" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{plan.name}</h3>

              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight text-foreground">{plan.price}</span>
                {plan.period && <span className="text-sm text-muted-foreground">{plan.period}</span>}
              </div>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{plan.description}</p>

              <Button
                variant={plan.variant}
                className={cn("mt-8 w-full", plan.highlighted && "shadow-glow-sm")}
                asChild
              >
                <Link href={plan.href}>
                  {plan.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className={cn("mt-0.5 h-4 w-4 shrink-0", plan.highlighted ? "text-primary" : "text-success")} />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-10 text-center text-sm text-muted-foreground"
        >
          All plans include a 14-day free trial. No credit card required.
        </motion.p>
      </div>
    </section>
  );
}
