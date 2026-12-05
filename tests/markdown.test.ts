import { describe, it, expect } from "vitest";
import { stripMarkdownBold } from "../src/utils/markdown.js";

describe("stripMarkdownBold", () => {
  it("** と __ で囲まれた太字記法を中身だけにする", () => {
    expect(stripMarkdownBold("**夜会** at __Club XYZ__")).toBe(
      "夜会 at Club XYZ",
    );
  });

  it("対になっていない ** は取り除く", () => {
    expect(stripMarkdownBold("夜会**")).toBe("夜会");
  });

  it("対になっていない __ はそのまま残す", () => {
    expect(stripMarkdownBold("snake__case")).toBe("snake__case");
  });
});
