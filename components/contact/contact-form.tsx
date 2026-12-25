"use client";

import { useRef } from "react";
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
import { useIsMobile, useIsWindows } from "@/hooks/use-is-windows";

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
  ),
});

export function ContactForm() {
  const sendButtonRef = useRef<HTMLButtonElement>(null);
  const { toast } = useToast();
  const haptic = useMobileHaptics();
  const isMobile = useIsMobile();
  const isWindows = useIsWindows();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  async function handleSend() {
    const valid = await form.trigger();
    if (!valid) {
      haptic.trigger("error");
      const firstErrorKey = Object.keys(form.formState.errors)[0];
      if (firstErrorKey) {
        const el = document.getElementById(firstErrorKey);
        el?.focus();
      }
      throw new Error("Validation failed");
    }

    const values = form.getValues();
    const response = await fetch(siteConfig.contactFormUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      throw new Error("Failed to send message");
    }
  }

  function handleSendSuccess() {
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
      variant: "success",
    });
    haptic.trigger("success");
    form.reset();
  }

  function handleSendError(reason: unknown) {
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

  function triggerSend() {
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
    <Form {...form}>
      <form action={triggerSend} className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input
                    id="name"
                    placeholder="Full Name"
                    autoComplete="name"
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
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    id="email"
                    type="email"
                    placeholder="email@example.com"
                    autoComplete="email"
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
            <FormItem>
              <FormLabel>Subject</FormLabel>
              <FormControl>
                <Input id="subject" placeholder="Project Inquiry" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea
                  id="message"
                  placeholder={
                    isMobile
                      ? "Tell me about your project..."
                      : isWindows
                        ? "Tell me about your project... (Press Ctrl+Enter to submit)"
                        : "Tell me about your project... (Press ⌘+Enter to submit)"
                  }
                  suppressHydrationWarning
                  className="min-h-[150px]"
                  onKeyDown={handleTextareaKeyDown}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-start">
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
            resetDelay={4000}
          />
        </div>
      </form>
    </Form>
  );
}
