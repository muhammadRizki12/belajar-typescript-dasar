import type { Employee, Manager } from "../src/employee";
import type { Person } from "../src/person";
import type { Seller } from "../src/seller";

describe("Interface", function () {
  it("Should support in typescript", function () {
    const seller: Seller = {
      id: 123,
      name: "Test Seller",
      nib: "123456789",
      npwp: "987654321",
    };

    seller.name = "Seller A";
    console.log(seller);
  });

  it("Should support function interface", function () {
    interface AddFunction {
      (a: number, b: number): number;
    }

    const add: AddFunction = (a: number, b: number): number => {
      return a + b;
    };

    expect(add(2, 2)).toBe(4);
  });

  it("Should support indexable interface", function () {
    interface StringArray {
      [index: number]: string;
    }

    const names: StringArray = ["Alice", "Bob", "Charlie"];
    console.log(names);
  });

  it("Should support indexable interface for non number index", function () {
    interface StringDictionary {
      [key: string]: string;
    }

    const dictionary: StringDictionary = {
      firstName: "John",
      lastName: "Doe",
    };

    expect(dictionary.firstName).toBe("John");
    expect(dictionary["lastName"]).toBe("Doe");
  });

  it("Should support extends interface", function () {
    const employee: Employee = {
      id: "1",
      name: "Rizki",
      division: "IT",
    };

    console.log(employee);

    const manager: Manager = {
      id: "2",
      name: "Budi",
      division: "HR",
      numberOfEmployees: 10,
    };

    console.log(manager);
  });

  it("Should support function in interface", function () {
    const person: Person = {
      name: "Rizki",
      sayHello: function (name: string): string {
        return `Hello ${name}, my name is ${this.name}`;
      },
    };

    console.log(person.sayHello("Budi"));
  });

  it("Should support intersection types", function () {
    interface HasName {
      name: string;
    }

    interface HasId {
      id: string;
    }

    type Domain = HasName & HasId;

    const domain: Domain = {
      id: "1",
      name: "Rizki",
    };

    console.log(domain);
  });

  it("Should support types assertions", function () {
    const person: any = {
      name: "Rizki",
      age: 25,
    };

    const person2: Person = person as Person;
    console.log(person2);
  });
});
