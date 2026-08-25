function capitalizeFirstLetter(s) {
    let firstLetter = s.slice(0,1);
    let remainingString = s.slice(1);
    let newString = firstLetter.toUpperCase()+remainingString;
    return newString;
}
module.exports=capitalizeFirstLetter;