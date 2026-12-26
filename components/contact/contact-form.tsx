"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod/mini";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { FoldSend } from "@/components/ui/fold-send";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { siteConfig } from "@/data/config";
import { contactConfig } from "@/data/contact";
import { useIsMobile, useIsWindows } from "@/hooks/use-is-windows";
import { ContactFormStatus } from "./contact-form-status";

const formSchema = z.object({
  name: z.string().check(
    z.minLength(2, {
      message: "Name must be at least 2 characters.",
    }),
  ),
  email: z.email({
    message: "Please enter a valid email address.",
  }),
  subject: z.string().check(
    z.minLength(5, {
      message: "Subject must be at least 5 characters.",
    }),
  ),
  message: z.string().check(
    z.minLength(10, {
      message: "Message must be at least 10 characters.",
    }),
    z.maxLength(contactConfig.messageMaxLength, {
      message: `Message must be ${contactConfig.messageMaxLength} characters or fewer.`,
    }),
  ),
  _gotcha: z.optional(z.string()),
});

type ContactFormValues = z.infer<typeof formSchema>;

const DEFAULT_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  _gotcha: "",
};

export function ContactForm() {
  const sendButtonRef = useRef<HTMLButtonElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();
  const haptic = useMobileHaptics();
  const isMobile = useIsMobile();
  const isWindows = useIsWindows();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: DEFAULT_VALUES,
  });

  async function handleSend() {
    if (form.getValues("_gotcha")) {
      return;
    }

    const valid = await form.trigger();
    if (!valid) {
      haptic.trigger("error");
      const firstErrorKey = Object.keys(form.formState.errors)[0];
      if (firstErrorKey) {
        document.getElementById(firstErrorKey)?.focus();
      }
      throw new Error("Validation failed");
    }

    setIsSubmitting(true);
    setIsSubmitted(false);

    const values = form.getValues();
    const response = await fetch(siteConfig.contactFormUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        subject: values.subject,
        message: values.message,
        ...(values._gotcha ? { _gotcha: values._gotcha } : {}),
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to send message");
    }
  }

  function handleSendSuccess() {
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
      variant: "success",
    });
    haptic.trigger("success");
    form.reset(DEFAULT_VALUES);
  }

  function handleSendError(reason: unknown) {
    setIsSubmitting(false);
    if (reason instanceof Error && reason.message === "Validation failed") {
      return;
    }
    toast({
      title: "Error",
      description: "Something went wrong. Please try again later.",
      variant: "destructive",
    });
    haptic.trigger("error");
  }

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    sendButtonRef.current?.click();
  }

  const handleTextareaKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>,
  ) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      sendButtonRef.current?.click();
    }
  };

  return (
    <div>
      {isSubmitted && (
        <ContactFormStatus onDismiss={() => setIsSubmitted(false)} />
      )}

      <Form {...form}>
        <form noValidate onSubmit={handleFormSubmit} className="space-y-4">
          {/* Honeypot field for Formspree spam filtering */}
          <div aria-hidden="true" className="sr-only">
            <label htmlFor="_gotcha">Leave this field empty</label>
            <input
              id="_gotcha"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...form.register("_gotcha")}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="flex flex-col gap-2.5 space-y-0">
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input
                      id="name"
                      placeholder="Full name"
                      autoComplete="name"
                      disabled={isSubmitting}
                      className="rounded-xl"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="flex flex-col gap-2.5 space-y-0">
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      id="email"
                      type="email"
                      inputMode="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      disabled={isSubmitting}
                      className="rounded-xl"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem className="flex flex-col gap-2.5 space-y-0">
                <FormLabel>Subject</FormLabel>
                <FormControl>
                  <Input
                    id="subject"
                    placeholder="What's this about?"
                    disabled={isSubmitting}
                    className="rounded-xl"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className="flex flex-col gap-2.5 space-y-0">
                <FormLabel>Message</FormLabel>
                <FormControl>
                  <Textarea
                    id="message"
                    placeholder="Leave a message..."
                    disabled={isSubmitting}
                    onKeyDown={handleTextareaKeyDown}
                    className="min-h-[120px] rounded-xl"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <FoldSend
              buttonRef={sendButtonRef}
              onSend={handleSend}
              onSuccess={handleSendSuccess}
              onError={handleSendError}
              label="Send message"
              pendingLabel="Sending"
              successLabel="Sent"
              retryLabel="Try again"
              width={166}
              height={48}
              radius={12}
              resetDelay={2200}
            />

            {!isMobile && (
              <p
                className="text-xs text-muted-foreground"
                suppressHydrationWarning
              >
                Press{" "}
                <kbd
                  suppressHydrationWarning
                  className="rounded border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[10px] font-medium text-foreground"
                >
                  {isWindows ? "Ctrl+Enter" : "⌘+Enter"}
                </kbd>{" "}
                to send
              </p>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
}
