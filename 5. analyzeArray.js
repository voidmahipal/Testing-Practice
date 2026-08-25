function analyzeArray(nums) {
    
    if(!Array.isArray(nums)) {
        return "Give an array!";
    }
    let sum=0
    let mini=Infinity
    let maxi=-Infinity;
    for(let i=0;i<nums.length;i++) {
        sum+=nums[i];
        mini=Math.min(mini,nums[i]);
        maxi=Math.max(maxi,nums[i]);
    }
    return {
        average: sum/nums.length,
        min:mini,
        max:maxi,
        length:nums.length,
    }
}
module.exports=analyzeArray;