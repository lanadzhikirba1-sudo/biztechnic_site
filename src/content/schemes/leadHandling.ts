// Пример схемы для статьи №001 (обработка заявок). Модельная, не кейс.
import type { BNode, BFlow } from "@/components/BpmnPipe";

export const asisLanes = ["Клиент", "Администратор"];
export const asisNodes: BNode[] = [
  { id: "s", type: "start", label: "Пишет в мессенджер", lane: 0, col: 0 },
  { id: "t1", type: "task", label: "Найти сообщение в трёх каналах", lane: 1, col: 1 },
  { id: "g", type: "gateway", label: "Ответил вовремя?", lane: 1, col: 2 },
  { id: "lost", type: "end", label: "Ушёл к конкуренту", lane: 0, col: 3, lost: true },
  { id: "t2", type: "task", label: "Записать вручную в блокнот", lane: 1, col: 3 },
  { id: "t3", type: "task", label: "Прийти и оплатить", lane: 0, col: 4 },
  { id: "e", type: "end", label: "Продажа", lane: 0, col: 5 },
];
export const asisFlows: BFlow[] = [
  { from: "s", to: "t1", leak: { title: "Заявка без ответа", text: "Сообщения теряются между Instagram, WhatsApp и Telegram." } },
  { from: "t1", to: "g" },
  { from: "g", to: "lost", label: "нет", leak: { title: "Поздний ответ", text: "Клиент не дождался и купил у другого." } },
  { from: "g", to: "t2", label: "да" },
  { from: "t2", to: "t3", leak: { title: "Нет повторного контакта", text: "К диалогам забывают возвращаться, напоминаний нет." } },
  { from: "t3", to: "e", leak: { title: "Нет счётчика", text: "Владелец не знает фактическую конверсию заявок в оплату." } },
];
export const tobeLanes = ["Клиент", "Система", "Администратор"];
export const tobeNodes: BNode[] = [
  { id: "s", type: "start", label: "Заявка из любого канала", lane: 0, col: 0 },
  { id: "t1", type: "task", label: "Единая система заявок", lane: 1, col: 1 },
  { id: "g", type: "gateway", label: "Типовой вопрос?", lane: 1, col: 2 },
  { id: "t2", type: "task", label: "Ответ по шаблону", lane: 1, col: 3 },
  { id: "t3", type: "task", label: "Ответ и запись", lane: 2, col: 3 },
  { id: "t4", type: "task", label: "Запись и оплата", lane: 0, col: 4 },
  { id: "t5", type: "task", label: "Аналитика", lane: 1, col: 5 },
  { id: "e", type: "end", label: "Продажа учтена", lane: 1, col: 6 },
];
export const tobeFlows: BFlow[] = [
  { from: "s", to: "t1" }, { from: "t1", to: "g" },
  { from: "g", to: "t2", label: "да" }, { from: "g", to: "t3", label: "нет" },
  { from: "t2", to: "t4" }, { from: "t3", to: "t4" }, { from: "t4", to: "t5" }, { from: "t5", to: "e" },
];

