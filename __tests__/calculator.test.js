const { divide } = require("../src/calculator");

describe("divide function", () => {
  test("positive: divides two valid numbers accurately", () => {
    expect(divide(10, 2)).toBe(5);
  });

  test("negative 1: throws error when dividing by zero", () => {
    expect(() => divide(10, 0)).toThrow("Cannot divide by zero");
  });

  test("negative 2: throws error when first input is a string", () => {
    expect(() => divide("10", 2)).toThrow("Inputs must be valid numbers");
  });

  test("negative 3: throws error when second input is null", () => {
    expect(() => divide(10, null)).toThrow("Inputs must be valid numbers");
  });

  test("negative 4: throws error when an argument is missing (undefined)", () => {
    expect(() => divide(10)).toThrow("Inputs must be valid numbers");
  });
});