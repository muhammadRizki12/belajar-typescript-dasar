describe("Union Type", function () {
  it("should support in typescript", function () {
    let sample: number | string | boolean = "Rizki";
    console.log(sample);

    sample = 100;
    console.log(sample);

    sample = true;
    console.log(sample);
  });

  it("should support typeof operator", function () {
    function process(value: number | string | boolean) {
      if (typeof value === "string") {
        return value.toUpperCase();
      } else if (typeof value === "number") {
        return value + 2;
      } else {
        return !value;
      }
    }

    expect(process("rizki")).toBe("RIZKI");
    expect(process(100)).toBe(102);
    expect(process(false)).toBe(true);
  });
});
