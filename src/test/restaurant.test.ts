import { describe, expect, it } from "vitest";
import { mealDetails, whatsappUrl } from "@/lib/restaurant";

describe("Taquaral contact", () => {
  it("addresses only the supplied Taquaral WhatsApp number", () => {
    expect(new URL(whatsappUrl()).pathname).toBe("/551932911462");
  });
  it("encodes the visitor's message without sending it", () => {
    const message = "Olá! Reserva & aniversário para 8?";
    expect(new URL(whatsappUrl(message)).searchParams.get("text")).toBe(message);
  });
});
describe("Published meal references", () => {
  it("uses the published weekday lunch reference of R$49.90", () => {
    expect(mealDetails("almoco").price).toBe("49,90");
  });
  it("uses weekday lunch hours 11–15", () => {
    expect(mealDetails("almoco").hours).toContain("Seg–sex, 11h–15h");
  });
  it("uses weekend lunch hours 11–16", () => {
    expect(mealDetails("almoco").hours).toContain("Sáb e dom, 11h–16h");
  });
  it("uses the published weekday dinner reference of R$59.90", () => {
    expect(mealDetails("jantar").price).toBe("59,90");
  });
  it("uses daily dinner hours 18–23", () => {
    expect(mealDetails("jantar").hours).toBe("Todos os dias, 18h–23h");
  });
});
