"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { siteConfig } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { sendContactEmail } from "@/lib/send-contact-email";

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    external: false,
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
    external: false,
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: siteConfig.linkedin.replace(/^https?:\/\//, ""),
    href: siteConfig.linkedin,
    external: true,
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "github.com/Dharshanaananth",
    href: siteConfig.github,
    external: true,
  },
  {
    icon: MapPin,
    label: "Location",
    value: siteConfig.location,
    href: undefined,
    external: false,
  },
] as const;

type FormStatus = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      await sendContactEmail({
        name: String(data.get("name") ?? "").trim(),
        email: String(data.get("email") ?? "").trim(),
        message: String(data.get("message") ?? "").trim(),
      });

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  return (
    <section id="contact" className="section-padding relative">
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]"
        aria-hidden
      />
      <div className="section-container relative">
        <SectionHeading
          title="Let's Build Something Amazing Together"
          align="center"
          variant="fade-in"
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <FadeIn>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {contactMethods.map((method) => {
                const Icon = method.icon;
                const cardClass = cn(
                  "glass glow-hover flex items-start gap-4 rounded-2xl p-5 transition-colors",
                  method.href && "hover:border-primary/30 cursor-pointer"
                );

                const content = (
                  <>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted">
                        {method.label}
                      </p>
                      <p className="mt-1 text-sm text-foreground group-hover:text-primary transition-colors break-all">
                        {method.value}
                      </p>
                    </div>
                  </>
                );

                if (method.href) {
                  return (
                    <a
                      key={method.label}
                      href={method.href}
                      className={cn(cardClass, "group")}
                      {...(method.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {content}
                    </a>
                  );
                }

                return (
                  <div key={method.label} className={cardClass}>
                    {content}
                  </div>
                );
              })}
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <form
              onSubmit={handleSubmit}
              className="glass-strong rounded-3xl p-6 sm:p-8"
            >
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    disabled={status === "loading"}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    disabled={status === "loading"}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    disabled={status === "loading"}
                    placeholder="Tell me about your project..."
                  />
                </div>

                {status === "success" && (
                  <p
                    className="flex items-center gap-2 text-sm text-emerald-500"
                    role="status"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    Message sent! I&apos;ll get back to you soon.
                  </p>
                )}

                {status === "error" && (
                  <p
                    className="flex items-start gap-2 text-sm text-red-400"
                    role="alert"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    {errorMessage}
                  </p>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={status === "loading"}
                >
                  <Send className="h-4 w-4" />
                  {status === "loading"
                    ? "Sending..."
                    : status === "success"
                      ? "Send Another Message"
                      : "Send Message"}
                </Button>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
