import { describe, expect, it } from "vitest";
import { clientMessage, contactButton, formatLead } from "./telegram";
import type { Lead } from "./lead";

const base = { name: "Анна Петрова", category: "Другое", consent: true, slot: "2026-12-12T15:00:00.000+03:00", timeZone: "Europe/Moscow" } as Lead;
const url = "https://app.cal.com/video/abc123";

describe("сообщение клиенту и кнопка", () => {
  it("текст со ссылкой и временем МСК", () => {
    expect(clientMessage({ ...base, channel: "Telegram", contact: "@anna_k" }, url))
      .toBe("Анна, здравствуйте! Это Лана. Вы записались на диагностику 12 декабря в 15:00 МСК. Ссылка на встречу: https://app.cal.com/video/abc123");
  });
  it("другой пояс — по времени клиента", () => {
    expect(clientMessage({ ...base, timeZone: "Europe/Lisbon", channel: "Telegram", contact: "@anna_k" }, url)).toContain("12 декабря в 12:00 по вашему времени");
  });
  it("Telegram: ник и телефон", () => {
    expect(contactButton({ ...base, channel: "Telegram", contact: "@anna_k" }, url)?.url).toBe("https://t.me/anna_k");
    expect(contactButton({ ...base, channel: "Telegram", contact: "+7 (999) 123-45-67" }, url)?.url).toBe("https://t.me/+79991234567");
  });
  it("WhatsApp: готовый текст в ссылке", () => {
    const b = contactButton({ ...base, channel: "WhatsApp", contact: "+351 912 345 678" }, url);
    expect(b?.url.startsWith("https://wa.me/351912345678?text=")).toBe(true);
    expect(decodeURIComponent(b!.url.split("text=")[1])).toContain(url);
  });
  it("Email: без кнопки, в уведомлении — пометка", () => {
    const l = { ...base, channel: "Email", contact: "a@b.ru" } as Lead;
    expect(contactButton(l, url)).toBeUndefined();
    expect(formatLead(l, true, url)).toContain("на почту");
  });
});
