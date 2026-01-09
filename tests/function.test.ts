describe("Function", function () {
  it("should support in typescript", function () {
    function sayHello(name: string): string {
      return `Hello, ${name}`;
    }

    expect(sayHello("World")).toBe("Hello, World");

    function printHello(name: string): void {
      console.log(`Hello, ${name}`);
    }
    printHello("TypeScript");
  });

  it("should support default value", function () {
    function sayHello(name: string = "Guest"): string {
      return `Hello, ${name}`;
    }

    expect(sayHello()).toBe("Hello, Guest");
    expect(sayHello("Alice")).toBe("Hello, Alice");
  });

  it("should support rest parameters", function () {
    function sum(...values: number[]): number {
      let total = 0;
      for (const value of values) {
        total += value;
      }
      return total;
    }

    expect(sum(1, 2, 3, 4, 5)).toBe(15);
  });

  it("should support optional parameter", function () {
    function sayHello2(firstname: string, lastname?: string): string {
      if (lastname) {
        return `Hello, ${firstname} ${lastname}`;
      } else {
        return `Hello, ${firstname}`;
      }
    }

    expect(sayHello2("John")).toBe("Hello, John");
    expect(sayHello2("John", "Doe")).toBe("Hello, John Doe");
  });

  it("should support function overloading", function () {
    function callMe(value: number): number;
    function callMe(value: string): string;
    function callMe(value: any): any {
      if (typeof value === "string") {
        return value.toUpperCase();
      } else if (typeof value === "number") {
        return value * 10;
      }
    }

    expect(callMe(5)).toBe(50);
    expect(callMe("hello")).toBe("HELLO");
  });

  it("should function as parameter", function () {
    function sayHello(name: string, filter: (name: string) => string): string {
      return `Hello, ${filter(name)}`;
    }

    function toUpperCase(name: string): string {
      return name.toUpperCase();
    }

    expect(sayHello("world", toUpperCase)).toBe("Hello, WORLD");

    expect(
      sayHello("rizki", function (name: string): string {
        return name.toUpperCase();
      })
    ).toBe("Hello, RIZKI");

    expect(
      sayHello("rizki", (name: string): string => name.toUpperCase())
    ).toBe("Hello, RIZKI");
  });
});
