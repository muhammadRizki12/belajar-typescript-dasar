describe("Object", function () {
  it("Should support in typescript", function () {
    const person: { id: string; name: string; hobbies?: string[] } = {
      id: "123",
      name: "John Doe",
    };

    console.log(person);

    person.id = "456";
    person.name = "Jane Doe";

    console.log(person);
  });
});
