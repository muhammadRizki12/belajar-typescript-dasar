import { sayHello } from "../src/say-hello";

describe("sayHello", function () {
  it("should return Hello rizki", function () {
    expect(sayHello("rizki")).toBe("Hello, rizki!");
  });
});
