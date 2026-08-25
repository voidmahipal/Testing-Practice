const capitalizeFirstLetter = require("./1. Captialize");

test("abc to Abc",()=>{
    expect(capitalizeFirstLetter("abc")).toBe("Abc");
});
test("mvlo Mvlo",()=>{
    expect(capitalizeFirstLetter("mvlo")).toBe("Mvlo");
});
test("ab123cd to Ab123cd",()=>{
    expect(capitalizeFirstLetter("ab123cd")).toBe("Ab123cd");
});
test("123ab to 123ab",()=>{
    expect(capitalizeFirstLetter("abc")).toBe("Abc");
});
test(" '' to '' ",()=>{
    expect(capitalizeFirstLetter("")).toBe("");
});