"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { siteContent } from "@/content/site";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  message: ""
};

export function ContactSection(): JSX.Element {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [error, setError] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const mailToLink = useMemo(() => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${formState.name || "Website Visitor"}`);
    const body = encodeURIComponent(formState.message);
    return `mailto:${siteContent.contact.emailRecipient}?subject=${subject}&body=${body}`;
  }, [formState.message, formState.name]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formState.name.trim()) {
      setError(siteContent.contact.form.validation.requiredName);
      return;
    }

    if (!formState.email.trim()) {
      setError(siteContent.contact.form.validation.requiredEmail);
      return;
    }

    if (!emailRegex.test(formState.email)) {
      setError(siteContent.contact.form.validation.invalidEmail);
      return;
    }

    if (!formState.message.trim()) {
      setError(siteContent.contact.form.validation.requiredMessage);
      return;
    }

    setError("");
    setIsSubmitted(true);
    window.location.href = mailToLink;
  };

  return (
    <section id="contact" className="section-anchor py-16 sm:py-20">
      <div className="container grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6">
          <SectionHeading heading={siteContent.contact.heading} intro={siteContent.contact.description} />
          <div className="space-y-3">
            {siteContent.contact.links.map((link) => (
              <Link key={link.href} href={link.href} className="block text-sm text-primary hover:underline">
                {link.label}
              </Link>
            ))}
          </div>
          <Button variant="outline" asChild>
            <Link href={siteContent.contact.calendarHref} target="_blank" rel="noreferrer">
              {siteContent.contact.calendarLabel}
            </Link>
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{siteContent.contact.form.heading}</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={onSubmit} noValidate>
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="name">
                  {siteContent.contact.form.nameLabel}
                </label>
                <Input
                  id="name"
                  value={formState.name}
                  onChange={(event) => setFormState((prev) => ({ ...prev, name: event.target.value }))}
                  placeholder={siteContent.contact.form.placeholders.name}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="email">
                  {siteContent.contact.form.emailLabel}
                </label>
                <Input
                  id="email"
                  type="email"
                  value={formState.email}
                  onChange={(event) => setFormState((prev) => ({ ...prev, email: event.target.value }))}
                  placeholder={siteContent.contact.form.placeholders.email}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="message">
                  {siteContent.contact.form.messageLabel}
                </label>
                <Textarea
                  id="message"
                  value={formState.message}
                  onChange={(event) => setFormState((prev) => ({ ...prev, message: event.target.value }))}
                  placeholder={siteContent.contact.form.placeholders.message}
                />
              </div>

              {error ? <p className="text-sm text-red-600 dark:text-red-400">{error}</p> : null}
              {isSubmitted ? <p className="text-sm text-primary">{siteContent.contact.form.successMessage}</p> : null}

              <Button type="submit">{siteContent.contact.form.submitLabel}</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
