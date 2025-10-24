const { add, subtract, multiply, divide } = require("./calculator");

test("addition", () => {
    expect(add(5, 3)).toBe(8);
});

test("subtraction", () => {
    expect(subtract(5, 3)).toBe(2);
});

test("multiplication", () => {
    expect(multiply(4, 3)).toBe(12);
});

test("division", () => {
    expect(divide(10, 2)).toBe(5);
});

test("division by zero error", () => {
    expect(() => divide(10, 0)).toThrow("Cannot divide by zero");
});
