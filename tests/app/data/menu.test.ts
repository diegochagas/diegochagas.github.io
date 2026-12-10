import { expect, test } from "vitest";
import { menu } from "@/app/data/menu";

test("the menu links the comic restoration portfolio", () => {
  expect(menu).toContainEqual({ title: "Restoration", url: "https://restoration.diegochagas.com/" });
});
