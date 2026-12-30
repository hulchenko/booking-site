"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { sendContactMessage, type ContactFormState } from "@/actions/contact";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { COMPANY_PHONE_DISPLAY } from "@/lib/constants";
import { trackContact } from "@/lib/meta-pixel";
import { LIMITS } from "@/lib/validation";
import { Text } from "@/components/ui/text";
import { FormError } from "@/components/ui/form-error";

const INITIAL_STATE: ContactFormState = { status: "idle" };

/** A request that never reaches the server must not replace the page or lose the message. */
async function submitContact(
  prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  try {
    return await sendContactMessage(prev, formData);
  } catch (error) {
    console.error("[Contact] The request failed:", error);
    const read = (key: string) => String(formData.get(key) ?? "");
    return {
      status: "error",
      values: {
        name: read("name"),
        email: read("email"),
        phone: read("phone"),
        message: read("message"),
      },
    };
  }
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" className="w-full" loading={pending}>
      {pending ? "Sending…" : "Send message"}
    </Button>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    INITIAL_STATE
  );
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") trackContact("form");
  }, [state]);

  // The submit button is disabled while it sends, so the browser drops focus.
  useEffect(() => {
    if (state.status === "idle") return;
    const invalid = formRef.current?.querySelector<HTMLElement>(
      '[aria-invalid="true"]'
    );
    (invalid ?? statusRef.current)?.focus();
  }, [state]);

  // The last result stays in `state` until the next submit resolves, so hide it
  // while a retry is in flight.
  const errors = pending ? {} : (state.errors ?? {});
  const values = state.values;

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      className="space-y-3"
      aria-label="Contact form"
    >
      <Field
        id="name"
        label="Full name"
        error={errors.name}
        required
        name="name"
        maxLength={LIMITS.name}
        autoComplete="name"
        spellCheck={false}
        defaultValue={values?.name}
      />
      <Field
        id="email"
        label="Email"
        error={errors.email}
        required
        name="email"
        type="email"
        inputMode="email"
        maxLength={LIMITS.email}
        autoComplete="email"
        spellCheck={false}
        defaultValue={values?.email}
      />
      <Field
        id="phone"
        label="Phone (optional)"
        error={errors.phone}
        name="phone"
        type="tel"
        inputMode="tel"
        maxLength={LIMITS.phone}
        autoComplete="tel"
        defaultValue={values?.phone}
      />
      <Field
        id="message"
        label="How can we help?"
        error={errors.message}
        required
        multiline
        rows={3}
        name="message"
        maxLength={LIMITS.message}
        defaultValue={values?.message}
      />

      {/* Honeypot: invisible to people and screen readers, bots fill it in. */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <SubmitButton />

      {/* Status messages with aria-live for screen readers */}
      <div
        ref={statusRef}
        tabIndex={-1}
        className="outline-hidden"
        aria-live="polite"
        aria-atomic="true"
      >
        {!pending && state.status === "success" && (
          <Text
            role="small"
            className="text-primary font-medium"
            ariaRole="status"
          >
            Thanks! Your message was sent. We usually reply within 24 hours.
          </Text>
        )}
        {!pending && state.status === "error" && !state.errors && (
          <FormError className="font-medium">
            {state.formError ??
              `We couldn't send your message. Please try again, or text or call ${COMPANY_PHONE_DISPLAY}.`}
          </FormError>
        )}
      </div>
    </form>
  );
}
