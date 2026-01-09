describe("Optional Parameter", function () {
  it("Should support null and undefined", function () {
    function sayHello(name?: string | null) {
      if (name) {
        console.log(`Hello, ${name}`);
      } else {
        console.log(`Hello, ${typeof name}`);
      }
    }

    sayHello("Rizki");

    const name: string | undefined = undefined;
    sayHello(name);
    sayHello(null);
  });
});
