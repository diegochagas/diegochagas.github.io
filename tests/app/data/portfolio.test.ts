import fs from "node:fs";
import path from "node:path";
import { expect, test } from "vitest";
import { portfolio } from "@/app/data/portfolio";

// The home grid shows /portfolio/banner{length-1-index}.jpg, so every item needs its banner on disk.
test.each(portfolio.map((item, index) => [item.title, portfolio.length - 1 - index] as const))(
  "%s has banner%i.jpg",
  (_title, bannerIndex) => {
    expect(fs.existsSync(path.join(process.cwd(), "public", "portfolio", `banner${bannerIndex}.jpg`))).toBe(true);
  },
);

test("the restoration portfolio is linked", () => {
  expect(portfolio.map((item) => item.url)).toContain("https://restoration.diegochagas.com/");
});
