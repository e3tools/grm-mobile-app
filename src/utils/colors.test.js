jest.mock("../../config", () => ({ __esModule: true, default: {} }), { virtual: true });

import { colors, DEFAULT_PRIMARY_COLOR, resolvePrimaryColor } from "./colors";

describe("primary color", () => {
  it("uses the default when the config has no PRIMARY_COLOR", () => {
    expect(colors.primary).toBe(DEFAULT_PRIMARY_COLOR);
    expect(resolvePrimaryColor(undefined)).toBe(DEFAULT_PRIMARY_COLOR);
  });

  it("uses a valid hex color from the config", () => {
    expect(resolvePrimaryColor("#0f5c55")).toBe("#0f5c55");
    expect(resolvePrimaryColor(" #ABC ")).toBe("#ABC");
  });

  it("falls back to the default for a value that is not a hex color", () => {
    expect(resolvePrimaryColor("green")).toBe(DEFAULT_PRIMARY_COLOR);
    expect(resolvePrimaryColor("#12345")).toBe(DEFAULT_PRIMARY_COLOR);
    expect(resolvePrimaryColor(42)).toBe(DEFAULT_PRIMARY_COLOR);
  });
});
