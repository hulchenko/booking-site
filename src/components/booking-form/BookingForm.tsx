"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitBooking } from "@/actions/booking";
import { useBookingForm } from "@/hooks/useBookingForm";
import { ContactFallback } from "@/components/ui/status-card";
import { ContactSection } from "@/components/booking-form/ContactSection";
import {
  DaySection,
  dayModeFor,
  type DayAvailability,
  type DayMode,
} from "@/components/booking-form/DaySection";
import { ExtrasDialog } from "@/components/booking-form/ExtrasDialog";
import { HomeSection } from "@/components/booking-form/HomeSection";
import { OptionalButton } from "@/components/booking-form/OptionalButton";
import { RepeatSection } from "@/components/booking-form/RepeatSection";
import { NotesDialog } from "@/components/booking-form/NotesDialog";
import {
  EstimateBar,
  EstimateCard,
} from "@/components/booking-form/EstimateCard";
import { fromDateString, toDateString } from "@/lib/business-calendar";
import { countExtras, countNotes } from "@/lib/booking-form-summary";
import { estimate } from "@/lib/estimate";
import { trackLead } from "@/lib/meta-pixel";
import { Container } from "@/components/ui/container";
import { Text } from "@/components/ui/text";
import { FormError } from "@/components/ui/form-error";
import { TextLink } from "@/components/ui/text-link";

type Dialog = "extras" | "notes" | null;

interface BookingFormProps {
  availability: Promise<DayAvailability>;
}

/**
 * Next.js keeps a page the customer has left in memory, hidden, with all of
 * its state. A booking form must not work that way: leaving it throws the form
 * away, and coming back shows a new one, with the days as they are now.
 */
export function BookingForm(props: BookingFormProps) {
  const router = useRouter();
  const [visit, setVisit] = useState(0);
  const shown = useRef(false);

  useLayoutEffect(() => () => setVisit((count) => count + 1), []);
  useEffect(() => {
    if (shown.current) router.refresh();
    shown.current = true;
  }, [router]);

  return <BookingFormFields key={visit} {...props} />;
}

/** One step of the form. The space between steps is larger than the space inside. */
function FormStep({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="space-y-3">
      <Text role="subheading" as="h2" id={id}>
        {title}
      </Text>
      {children}
    </section>
  );
}

function BookingFormFields({ availability }: BookingFormProps) {
  const { formData, errors, updateField, clearErrors, validate } =
    useBookingForm();
  const router = useRouter();
  const [submitting, startSubmit] = useTransition();
  const [submitError, setSubmitError] = useState<{ message: string }>();
  const submitErrorRef = useRef<HTMLDivElement>(null);
  const [redirecting, setRedirecting] = useState(false);
  const [dayMode, setDayMode] = useState<DayMode | null>(null);
  const [dialog, setDialog] = useState<Dialog>(null);

  // The phone button is fixed, so the customer can be far from the message.
  // Each failure is a new object, so the same message moves the focus again.
  useEffect(() => {
    if (!submitError) return;
    submitErrorRef.current?.focus({ preventScroll: true });
    submitErrorRef.current?.scrollIntoView({ block: "center" });
  }, [submitError]);

  const changeDayMode = (mode: DayMode) => {
    setDayMode(mode);
    // The new choice may resolve a "pick a day" error.
    clearErrors("selectedDate");
  };

  // The days may still load. Sending waits for them and stays busy.
  const handleSubmit = () =>
    startSubmit(async () => {
      // "Next available" is a real date, so it travels like a picked one.
      // When the days did not load there is no day to send.
      const days = await availability;
      const nextAvailable = days.failed ? null : days.nextAvailable;
      const pickedDate = days.failed ? null : formData.selectedDate;
      const selectedDate =
        dayModeFor(dayMode, nextAvailable) === "next" && nextAvailable
          ? fromDateString(nextAvailable)
          : pickedDate;
      // Agreeing to the terms is the consent line under the button.
      const submission = { ...formData, selectedDate, termsAccepted: true };
      const found = validate(submission);
      if (found.customServiceDescription || found.customServiceMinutes) {
        setDialog("extras");
      }
      if (Object.keys(found).length > 0) {
        requestAnimationFrame(() =>
          document
            .querySelector('[aria-invalid="true"], [data-invalid="true"]')
            ?.scrollIntoView({ block: "center", behavior: "smooth" })
        );
        return;
      }
      const date = submission.selectedDate;
      if (!date) return;

      setSubmitError(undefined);
      try {
        const result = await submitBooking({
          ...submission,
          selectedDate: toDateString(date),
        });
        if ("error" in result) {
          setSubmitError({ message: result.error });
          return;
        }
        setRedirecting(true);
        if (!submission.website?.trim()) trackLead(result.token);
        router.push(`/thank-you/${result.token}`);
      } catch (error) {
        console.error("[Booking Form] Error:", error);
        setSubmitError({
          message: "We could not complete your booking. Please try again.",
        });
      }
    });

  const currentEstimate = estimate(formData);
  const busy = submitting || redirecting;

  const sendButton = (
    <Button
      onClick={handleSubmit}
      loading={busy}
      className="flex-1 xl:flex-none xl:px-8"
    >
      {busy ? (
        "Booking…"
      ) : (
        <>
          Book cleaning
          <ArrowRight aria-hidden className="hidden size-5 xs:block" />
        </>
      )}
    </Button>
  );

  return (
    <div
      data-booking-flow
      className="min-h-dvh bg-muted pb-28 pt-24 lg:pt-28 xl:pb-12"
    >
      <Container className="max-w-3xl xl:max-w-7xl">
        <h1 className="sr-only">Book your cleaning</h1>

        <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:gap-12">
          <div className="min-w-0 space-y-10 xl:flex-1">
            <FormStep id="home-step" title="Tell us about your home">
              <HomeSection
                formData={formData}
                errors={errors}
                updateField={updateField}
                extrasCount={countExtras(formData)}
                onOpenExtras={() => setDialog("extras")}
              />
            </FormStep>

            <FormStep id="day-step" title="Pick your day">
              <DaySection
                mode={dayMode}
                onModeChange={changeDayMode}
                availability={availability}
                selectedDate={formData.selectedDate}
                onSelectDate={(date) => updateField("selectedDate", date)}
                error={errors.selectedDate}
                startHour={formData.startHour}
                onStartHourChange={(hour) => updateField("startHour", hour)}
              />

              <RepeatSection
                frequency={formData.frequency}
                onChange={(value) => updateField("frequency", value)}
              />
            </FormStep>

            <FormStep id="contact-step" title="Your details">
              <ContactSection
                formData={formData}
                errors={errors}
                updateField={updateField}
              />

              <OptionalButton
                title="Anything we should know?"
                hint="Parking, access, allergies"
                count={countNotes(formData)}
                onClick={() => setDialog("notes")}
              />
            </FormStep>

            <div className="space-y-3">
              {submitError && (
                <div ref={submitErrorRef} tabIndex={-1}>
                  <FormError>
                    {submitError.message} <ContactFallback /> if you need help.
                  </FormError>
                </div>
              )}

              <div className="xl:flex xl:items-center xl:justify-between xl:gap-8 xl:border-t xl:border-border xl:pt-5">
                <Text role="small" className="text-center xl:text-left">
                  By booking, you agree to our{" "}
                  <TextLink href="/terms" target="_blank">
                    Terms of Service
                  </TextLink>{" "}
                  and{" "}
                  <TextLink href="/privacy" target="_blank">
                    Privacy Policy
                  </TextLink>
                  .
                </Text>

                <div className="hidden shrink-0 xl:block">{sendButton}</div>
              </div>
            </div>
          </div>

          {/* As tall as the form, so the sticky card has space to move. */}
          <div className="hidden xl:block xl:w-85 xl:shrink-0 xl:self-stretch">
            <EstimateCard estimate={currentEstimate} details={formData} />
          </div>
        </div>
      </Container>

      <EstimateBar estimate={currentEstimate} details={formData}>
        {sendButton}
      </EstimateBar>

      <ExtrasDialog
        open={dialog === "extras"}
        onClose={() => setDialog(null)}
        formData={formData}
        updateField={updateField}
        errors={errors}
        estimate={currentEstimate}
      />
      <NotesDialog
        open={dialog === "notes"}
        onClose={() => setDialog(null)}
        formData={formData}
        updateField={updateField}
      />
    </div>
  );
}
