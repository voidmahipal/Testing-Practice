const reverse = require("./2. Reverse a string");

test("abc to cba",()=>{
    expect(reverse("abc")).toBe("cba");
})
test("123bca to acb321",()=>{
    expect(reverse("123bca")).toBe("acb321");
})
test("'' to ''",()=>{
    expect(reverse("")).toBe("");
})
test("1a1a1a to a1a1a1",()=>{
    expect(reverse("1a1a1a")).toBe("a1a1a1");
})
test("aAAa to aAAa",()=>{
    expect(reverse("aAAa")).toBe("aAAa");
})