import { z } from "zod";

const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid date.")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, "Choose a valid date.");

export const bookingSchema = z
  .object({
    guestName: z
      .string()
      .trim()
      .min(2, "Enter your name.")
      .max(80, "Keep your name under 80 characters."),
    phoneNumber: z
      .string()
      .trim()
      .min(1, "Enter a phone number.")
      .max(25, "Enter a valid phone number.")
      .refine((value) => {
        const digits = value.replace(/\D/g, "");
        return digits.length >= 10 && digits.length <= 15;
      }, "Enter a phone number with 10–15 digits."),
    checkIn: isoDateSchema.refine(
      (value) => value >= getLocalTodayIso(),
      "Check-in cannot be in the past.",
    ),
    checkOut: isoDateSchema,
    adults: z
      .string()
      .regex(/^\d{1,2}$/, "Enter a whole number of adults.")
      .refine((value) => Number(value) >= 1 && Number(value) <= 99, "Enter at least one adult."),
    children: z
      .string()
      .regex(/^\d{1,2}$/, "Enter a whole number of children.")
      .refine((value) => Number(value) <= 99, "Enter a valid number of children."),
    roomPreference: z.string().trim().max(80, "Keep this under 80 characters."),
    message: z.string().trim().max(1000, "Keep your message under 1,000 characters."),
  })
  .superRefine((booking, context) => {
    if (booking.checkIn && booking.checkOut && booking.checkOut <= booking.checkIn) {
      context.addIssue({
        code: "custom",
        path: ["checkOut"],
        message: "Check-out must be after check-in.",
      });
    }
  });

export type BookingValues = z.infer<typeof bookingSchema>;

export function getLocalTodayIso() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function buildBookingWhatsAppMessage(booking: BookingValues) {
  return [
    "Hello Shubham Nature Villa Shimla Hills, I would like to enquire about a stay.",
    "",
    `Guest name: ${booking.guestName}`,
    `Phone: ${booking.phoneNumber}`,
    `Check-in: ${booking.checkIn}`,
    `Check-out: ${booking.checkOut}`,
    `Adults: ${booking.adults}`,
    `Children: ${booking.children}`,
    `Room preference: ${booking.roomPreference || "No preference"}`,
    `Additional message: ${booking.message || "None"}`,
    "",
    "Please let me know about availability and the details of the stay. I understand this is an enquiry, not a confirmed reservation.",
  ].join("\n");
}

export function buildBookingWhatsAppUrl(booking: BookingValues) {
  return `https://wa.me/916230711156?text=${encodeURIComponent(buildBookingWhatsAppMessage(booking))}`;
}
