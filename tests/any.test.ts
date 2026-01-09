describe("Any", function () {
  it("should support in typescript", function () {
    const person: any = {
      id: 1,
      name: "John Doe",
      age: 30,
    };

    person.address = "123 Main St";
    person.age = "thirty";

    console.log("🚀 ~ person:", person);
  });
});
