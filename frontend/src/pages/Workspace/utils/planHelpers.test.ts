import { describe, expect, it } from "vitest";
import TAGS from "../../../data/ru/tags.json";
import type { ScheduleEntry } from "../types";
import {
  DEFAULT_PLAN_TITLE,
  generatePlanDescription,
  getDominantColor,
  isDefaultTitle,
} from "./planHelpers";

const entry = (day: string, course: string, duration: number): ScheduleEntry => ({
  day,
  startTime: "09:00",
  course,
  duration,
});

describe("getDominantColor", () => {
  it("takes the colour of the most frequent course", () => {
    const [a, b] = TAGS;
    const plan = [entry("Понедельник", a.name, 60), entry("Вторник", b.name, 60), entry("Среда", b.name, 60)];
    expect(getDominantColor(plan)).toBe(b.color);
  });

  it("falls back for an empty plan and for custom courses", () => {
    expect(getDominantColor([])).toBe("#6366f1");
    expect(getDominantColor([entry("Среда", "My course", 30)])).toBe("#6366f1");
  });
});

describe("generatePlanDescription", () => {
  it("groups days by course and sums the hours", () => {
    const text = generatePlanDescription([
      entry("Понедельник", "React", 60),
      entry("Среда", "React", 90),
    ]);
    expect(text).toBe("React (Пн, Ср). Total 2.5 hrs/week.");
  });
});

describe("isDefaultTitle", () => {
  it("knows old and new automatic titles", () => {
    expect(isDefaultTitle(DEFAULT_PLAN_TITLE)).toBe(true);
    expect(isDefaultTitle("My weekly plan")).toBe(true);
    expect(isDefaultTitle(undefined)).toBe(true);
    expect(isDefaultTitle("Exam week")).toBe(false);
  });
});
