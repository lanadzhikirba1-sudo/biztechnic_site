import { describe, expect, it } from "vitest";
import { countries, formatPhone, fullPhone, phoneComplete, validContact } from "./contact";

const ru = countries[0], am = countries.find((c) => c.code === "AM")!, other = countries.at(-1)!;

describe("contact", () => {
  it("маска РФ", () => {
    expect(formatPhone("9257094511", ru)).toBe("(925) 709-45-11");
    expect(formatPhone("925-70", ru)).toBe("(925) 70");
    expect(formatPhone("925709451199", ru)).toBe("(925) 709-45-11");
    expect(phoneComplete("(925) 709-45-11", ru)).toBe(true);
    expect(phoneComplete("(925) 709", ru)).toBe(false);
  });
  it("номер с +7 / 8 и автозаполнение", () => {
    expect(formatPhone("+7 999 123-45-67", ru)).toBe("(999) 123-45-67");
    expect(formatPhone("89991234567", ru)).toBe("(999) 123-45-67");
    expect(formatPhone("8", ru)).toBe("");
    expect(formatPhone("+374 77 123456", am)).toBe("77 123-456");
    expect(formatPhone("37477123456", am)).toBe("77 123-456");
  });
  it("маска Армении и «другая страна»", () => {
    expect(formatPhone("77123456", am)).toBe("77 123-456");
    expect(fullPhone("77 123-456", am)).toBe("+374 77 123-456");
    expect(formatPhone("12a34567", other)).toBe("1234567");
    expect(fullPhone("491511234567", other)).toBe("+491511234567");
  });
  it("проверка по каналу", () => {
    expect(validContact("Email", "a@b.ru")).toBe(true);
    expect(validContact("Email", "a@b")).toBe(false);
    expect(validContact("Telegram", "@RDlana")).toBe(true);
    expect(validContact("Telegram", "@ab")).toBe(false);
    expect(validContact("Telegram", "+7 (925) 709-45-11")).toBe(true);
    expect(validContact("WhatsApp", "+374 77 123-456")).toBe(true);
    expect(validContact("Телефон", "925")).toBe(false);
  });
});
