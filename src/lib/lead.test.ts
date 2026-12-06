import { describe, it, expect } from "vitest";
import { leadSchema, tooFast } from "./lead";
import { rateLimit } from "./rateLimit";
import { formatLead } from "./telegram";

const valid = { name: "Анна", contact: "@anna_k", channel: "Telegram", category: "Теряем клиентов", consent: true };

describe("заявка", () => {
  it("принимает минимально заполненную форму", () => {
    expect(leadSchema.safeParse(valid).success).toBe(true);
  });
  it("требует согласие, имя, контакт, категорию", () => {
    const r = leadSchema.safeParse({ ...valid, consent: false, name: "", contact: "", category: "x" });
    expect(r.success).toBe(false);
    const paths = r.error!.issues.map((i) => i.path[0]);
    expect(paths).toEqual(expect.arrayContaining(["consent", "name", "contact", "category"]));
  });
  it("пустые необязательные поля превращаются в undefined", () => {
    const r = leadSchema.parse({ ...valid, company: "", description: "" });
    expect(r.company).toBeUndefined();
  });
  it("ловит слишком быструю отправку", () => {
    expect(tooFast(1000, 2000)).toBe(true);
    expect(tooFast(1000, 10000)).toBe(false);
    expect(tooFast(undefined)).toBe(false);
  });
  it("ограничивает частоту", () => {
    const now = 1e9;
    for (let i = 0; i < 5; i++) expect(rateLimit("t", 5, 1000, now)).toBe(true);
    expect(rateLimit("t", 5, 1000, now)).toBe(false);
    expect(rateLimit("t", 5, 1000, now + 2000)).toBe(true);
  });
  it("экранирует HTML в сообщении Telegram", () => {
    const text = formatLead(leadSchema.parse({ ...valid, description: "<script>x</script>" }));
    expect(text).not.toContain("<script>");
    expect(text).toContain("&lt;script&gt;");
  });
});
