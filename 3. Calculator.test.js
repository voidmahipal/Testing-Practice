const calculator = require("./3. Calculator");

test("1+2",()=>{
    expect(calculator.add(1,2)).toBe(3);
})
test("2-3",()=>{
    expect(calculator.sub(2,3)).toBe(-1);
})
test("1*0",()=>{
    expect(calculator.mul(2,0)).toBe(0);
})
test("2/1",()=>{
    expect(calculator.div(2,1)).toBe(2);
})
test("2/0",()=>{
    expect(calculator.div(2,0)).toBe("Don't divide by 0");
})
test("1+a",()=>{
    expect(calculator.add(1,"a")).toBe("b is not a number");
})
test("a/2",()=>{
    expect(calculator.div("a",2)).toBe("a is not a number");
})
