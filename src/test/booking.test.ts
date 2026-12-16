import { describe, expect, it } from "vitest";

import { bookingSchema, buildBookingWhatsAppMessage, buildBookingWhatsAppUrl } from "@/lib/booking";

const validBooking = {
  guestName: "Aarav Mehta",
  phoneNumber: "+91 98765 43210",
  checkIn: "2099-10-12",
  checkOut: "2099-10-15",
  adults: "2",
  children: "1",
  roomPreference: "A quiet room, please",
  message: "We will arrive in the afternoon.",
};

describe("booking enquiries", () => {
  it("rejects a check-out date that is not after check-in", () => {
    const result = bookingSchema.safeParse({ ...validBooking, checkOut: validBooking.checkIn });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.path[0] === "checkOut")).toBe(true);
    }
  });

  it("includes every booking detail in the WhatsApp enquiry", () => {
    const result = bookingSchema.safeParse(validBooking);
    expect(result.success).toBe(true);
    if (!result.success) return;

    const message = buildBookingWhatsAppMessage(result.data);
    const url = new URL(buildBookingWhatsAppUrl(result.data));

    expect(url.pathname).toBe("/916230711156");
    expect(url.searchParams.get("text")).toContain("Check-in: 2099-10-12");
    expect(message).toContain("Guest name: Aarav Mehta");
    expect(message).toContain("Phone: +91 98765 43210");
    expect(message).toContain("Adults: 2");
    expect(message).toContain("Children: 1");
    expect(message).toContain("Room preference: A quiet room, please");
    expect(message).toContain("We will arrive in the afternoon.");
    expect(message).toContain("not a confirmed reservation");
  });
});
