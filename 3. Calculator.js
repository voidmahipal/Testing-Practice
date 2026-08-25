const calculator = {
    add(a,b) {
        if(typeof a !=="number") return "a is not a number";
        if(typeof b !=="number") return "b is not a number";
        return a+b;    
    },
    sub(a,b) {
        if(typeof a !=="number") return "a is not a number";
        if(typeof b !=="number") return "b is not a number";
        return a-b;
    },
    mul(a,b) {
        if(typeof a !=="number") return "a is not a number";
        if(typeof b !=="number") return "b is not a number";
        return a*b;
    },
    div(a,b) {
        if(typeof a !=="number") return "a is not a number";
        if(typeof b !=="number") return "b is not a number";
        if(b===0) {
            return "Don't divide by 0";
        }
        else{
            return a/b;
        }
    },
}
module.exports=calculator;