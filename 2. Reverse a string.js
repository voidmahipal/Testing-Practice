function reverseAString(s) {
    let ans="";
    for(let i=s.length-1;i>=0;i--) {
        ans+=s.charAt(i);
    }
    return ans;
}
module.exports=reverseAString;