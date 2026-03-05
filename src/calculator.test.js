const { add, subtract, multiply, divide } = require("./calculator");

// ✅ Test: Addition
test("adds 2 + 3 to equal 5", () => {
  expect(add(2, 3)).toBe(5);
});

// ✅ Test: Subtraction
test("subtracts 10 - 4 to equal 6", () => {
  expect(subtract(10, 4)).toBe(6);
});

// ✅ Test: Multiplication
test("multiplies 3 * 4 to equal 12", () => {
  expect(multiply(3, 4)).toBe(12);
});

// ✅ Test: Division
test("divides 10 / 2 to equal 5", () => {
  expect(divide(10, 2)).toBe(5);
});

// ✅ Test: Division by zero should throw error
test("throws error when dividing by zero", () => {
  expect(() => divide(5, 0)).toThrow("Cannot divide by zero!");
});