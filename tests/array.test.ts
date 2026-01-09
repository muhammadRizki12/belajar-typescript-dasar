describe("Array", function () {
  it("Should same with javascript", function () {
    const name: string[] = ["Rizki", "Kurniawan", "Khannedy"];
    const value: number[] = [1, 2, 3];

    console.log("🚀 ~ name:", name);
    console.log("🚀 ~ value:", value);
  });

  it("Should support readonly array", function () {
    const hobbies: ReadonlyArray<string> = ["Gaming", "Coding", "Reading"];

    console.log("🚀 ~ hobbies:", hobbies);
    console.log("🚀 ~ hobbies 1:", hobbies[0]);
    console.log("🚀 ~ hobbies 2:", hobbies[1]);
    console.log("🚀 ~ hobbies 3:", hobbies[2]);
  });

  it("Should support tuple", function () {
    const person: readonly [string, number, boolean] = ["Rizki", 26, true];
    console.log("🚀 ~ person:", person);
  });
});
