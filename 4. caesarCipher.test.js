const caesarCipher = require("./4. caesarCipher");

test("abc to def when k=3", () => {
    expect(caesarCipher("abc", 3)).toBe("def");
});

test("xyz to abc when k=3", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("ABC to DEF when k=3", () => {
    expect(caesarCipher("ABC", 3)).toBe("DEF");
});

test("XYZ to ABC when k=3", () => {
    expect(caesarCipher("XYZ", 3)).toBe("ABC");
});

test("lowercase and uppercase remain their own case", () => {
    expect(caesarCipher("aBcXyZ", 3)).toBe("dEfAbC");
});

test("spaces remain unchanged", () => {
    expect(caesarCipher("hello world", 3)).toBe("khoor zruog");
});

test("punctuation remains unchanged", () => {
    expect(caesarCipher("hello, world!", 3)).toBe("khoor, zruog!");
});

test("numbers remain unchanged", () => {
    expect(caesarCipher("abc123xyz", 3)).toBe("def123abc");
});

test("special characters remain unchanged", () => {
    expect(caesarCipher("a!b@c#x$y%z", 3)).toBe("d!e@f#a$b%c");
});

test("mixed uppercase lowercase and special characters", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("shift of zero leaves string unchanged", () => {
    expect(caesarCipher("Hello, World! 123", 0)).toBe("Hello, World! 123");
});

test("shift of 26 leaves alphabet unchanged", () => {
    expect(caesarCipher("abcXYZ", 26)).toBe("abcXYZ");
});

test("shift greater than 26", () => {
    expect(caesarCipher("abc", 29)).toBe("def");
});

test("complete lowercase alphabet", () => {
    expect(caesarCipher("abcdefghijklmnopqrstuvwxyz", 3))
        .toBe("defghijklmnopqrstuvwxyzabc");
});

test("complete uppercase alphabet", () => {
    expect(caesarCipher("ABCDEFGHIJKLMNOPQRSTUVWXYZ", 3))
        .toBe("DEFGHIJKLMNOPQRSTUVWXYZABC");
});