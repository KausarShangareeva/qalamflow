import { describe, expect, it } from "vitest";
import enTags from "./en/tags.json";
import ruTags from "./ru/tags.json";
import enWeekdays from "./en/weekdays.json";
import ruWeekdays from "./ru/weekdays.json";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

const files = import.meta.glob<Json>("./*/*.json", { eager: true, import: "default" });
const names = Object.keys(files)
  .filter((path) => path.startsWith("./en/"))
  .map((path) => path.replace("./en/", ""));

function keysOf(value: Json, path = ""): string[] {
  if (value === null || typeof value !== "object") return [path];
  return Object.entries(value).flatMap(([key, child]) => keysOf(child, `${path}.${key}`));
}

describe("translations", () => {
  it.each(names)("%s has the same keys in English and Russian", (name) => {
    expect(keysOf(files[`./en/${name}`]).sort()).toEqual(keysOf(files[`./ru/${name}`]).sort());
  });

  it.each(names)("%s has no Russian text in the English file", (name) => {
    expect(JSON.stringify(files[`./en/${name}`])).not.toMatch(/[а-яё]/i);
  });

  it("keeps tags and weekdays in the same order, because names are matched by index", () => {
    expect(enTags.map((tag) => tag.icon)).toEqual(ruTags.map((tag) => tag.icon));
    expect(enWeekdays.days).toHaveLength(ruWeekdays.days.length);
  });
});
