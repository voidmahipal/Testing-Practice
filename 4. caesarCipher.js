function caesarCipher(s,k) {

    k=k%26;
    let ans="";
    for(let i=0;i<s.length;i++) {
        
        let charCode = s.charCodeAt(i);
        if(charCode>=97 && charCode<=122) {
            let shiftedCode = charCode+k;
            if(shiftedCode>122) {
                shiftedCode-=26;
            }
            ans+=String.fromCharCode(shiftedCode);
        }
        else if(charCode>=65 && charCode<=90) {
            let shiftedCode = charCode+k;
            if(shiftedCode>90) {
                shiftedCode-=26;
            }
            ans+=String.fromCharCode(shiftedCode);
        }
        else{
            ans+=s.charAt(i);
        }
    }
    return ans;
}
module.exports=caesarCipher;