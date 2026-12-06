"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle, Loader2, Phone, Send } from "lucide-react";
import { quoteSchema, type QuoteInput } from "@/lib/validators/quote";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PUBLIC_PHONE } from "@/lib/config";
import { toTelLink } from "@/lib/format";
import { cn } from "@/lib/utils";

const serviceOptions = [
  { value: "mechanic", label: "Mobile Mechanic", hint: "Diagnostics & repairs" },
  { value: "tint", label: "Window Tint", hint: "Film install" },
] as const;

const emptyValues: QuoteInput = {
  fullName: "",
  phone: "",
  email: "",
  serviceType: "mechanic",
  vehicle: "",
  location: "",
  details: "",
  preferredTime: "",
  honeypot: "",
};

export function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  const form = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: emptyValues,
    mode: "onTouched",
  });

  // Pre-select the service when linked from a service page (?service=tint).
  // Read on the client so the form itself still renders on the server.
  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");
    if (service === "tint" || service === "mechanic") {
      form.setValue("serviceType", service);
    }
  }, [form]);

  async function onSubmit(values: QuoteInput) {
    setStatus("loading");
    setErrorMessage("");
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        // Surface server-side field errors next to the fields.
        const fieldErrors: Record<string, string[] | undefined> = data?.issues?.fieldErrors || {};
        for (const [field, messages] of Object.entries(fieldErrors)) {
          if (messages?.[0] && field in emptyValues) {
            form.setError(field as keyof QuoteInput, { message: messages[0] });
          }
        }
        setErrorMessage(data?.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setSubmittedName(values.fullName.split(" ")[0] || "");
      form.reset(emptyValues);
      setStatus("success");
    } catch {
      setErrorMessage("We couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center rounded-xl border border-border bg-card p-8 text-center md:p-12"
      >
        <span className="flex size-16 items-center justify-center rounded-full bg-success/15 text-success">
          <CheckCircle className="size-8" aria-hidden />
        </span>
        <h2 className="mt-6 text-3xl font-bold uppercase">
          Request received{submittedName ? `, ${submittedName}` : ""}
        </h2>
        <p className="mt-3 max-w-md text-muted-foreground">
          We&apos;ll review the details and contact you shortly. Have photos of the issue? Text them
          to us. It helps us prepare.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <a href={toTelLink(PUBLIC_PHONE)}>
              <Phone aria-hidden />
              Call {PUBLIC_PHONE}
            </a>
          </Button>
          <Button variant="outline" onClick={() => setStatus("idle")}>
            Send another request
          </Button>
        </div>
      </div>
    );
  }

  const fieldClass = "h-11 bg-background";

  return (
    <div className="rounded-xl border border-border bg-card p-6 md:p-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
          <FormField
            control={form.control}
            name="serviceType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>What do you need?</FormLabel>
                <div role="radiogroup" aria-label="Service type" className="grid grid-cols-2 gap-3">
                  {serviceOptions.map((option) => {
                    const selected = field.value === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => field.onChange(option.value)}
                        className={cn(
                          "rounded-xl border p-4 text-left transition-all focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
                          selected
                            ? "border-primary bg-primary/5 ring-1 ring-primary"
                            : "border-input bg-background hover:border-foreground/30",
                        )}
                      >
                        <span className="block font-semibold">{option.label}</span>
                        <span className="block text-xs text-muted-foreground">{option.hint}</span>
                      </button>
                    );
                  })}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid gap-5 md:grid-cols-2">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full name</FormLabel>
                  <FormControl>
                    <Input autoComplete="name" placeholder="Jane Smith" className={fieldClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="(571) 555-0123"
                      className={fieldClass}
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
                <FormItem className="md:col-span-2">
                  <FormLabel>
                    Email <span className="font-normal text-muted-foreground">(optional, for a confirmation)</span>
                  </FormLabel>
                  <FormControl>
                    <Input type="email" autoComplete="email" placeholder="you@example.com" className={fieldClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="vehicle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Vehicle</FormLabel>
                  <FormControl>
                    <Input placeholder="2018 Honda Accord" className={fieldClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Where is the vehicle?</FormLabel>
                  <FormControl>
                    <Input autoComplete="address-level2" placeholder="City or neighborhood" className={fieldClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="details"
            render={({ field }) => (
              <FormItem>
                <FormLabel>What&apos;s going on?</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="E.g. car won't start, clicking noise. Or: want 3 sides tinted."
                    rows={4}
                    className="bg-background"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="preferredTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Preferred time <span className="font-normal text-muted-foreground">(optional)</span>
                </FormLabel>
                <FormControl>
                  <Input placeholder="Today after 3pm" className={fieldClass} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Honeypot: hidden from people and assistive tech, filled by bots. */}
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
            <label>
              Leave this blank
              <input tabIndex={-1} autoComplete="off" {...form.register("honeypot")} />
            </label>
          </div>

          <div aria-live="polite">
            {status === "error" && (
              <p className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                {errorMessage}
              </p>
            )}
          </div>

          <div className="space-y-3">
            <Button type="submit" size="lg" className="h-12 w-full text-base" disabled={status === "loading"}>
              {status === "loading" ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden />
                  Sending…
                </>
              ) : (
                <>
                  <Send aria-hidden />
                  Get my quote
                </>
              )}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Need to share photos? Text them to us after you submit.
            </p>
          </div>
        </form>
      </Form>
    </div>
  );
}
