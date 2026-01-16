import { divide } from "../src/calculator.js";

describe("divide", () => {
  
  it("divides two valid numbers", () => {
    expect(divide(10, 2)).toBe(5);
  });

  
  it("throws when arguments are not numbers", () => {
    expect(() => divide("10", 2)).toThrow("Both arguments must be numbers");
    expect(() => divide(10, "2")).toThrow("Both arguments must be numbers");
  });


  it("throws when first argument is NaN", () => {
    expect(() => divide(NaN, 2)).toThrow("Arguments cannot be NaN");
  });

  
  it("throws when second argument is NaN", () => {
    expect(() => divide(10, NaN)).toThrow("Arguments cannot be NaN");
  });

  it("throws when dividing by zero", () => {
    expect(() => divide(10, 0)).toThrow("Division by zero is not allowed");
  });
});
