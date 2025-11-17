var maxProfit = function(prices) {

    let min =prices[0]
    let profit =0
    for(let i =0;i<prices.length;i++){
        if(prices[i]<min){
            min= prices[i]
           
        } else{
            profit = prices[i]-min>profit?prices[i]-min:profit
        }
    }
//     let a=1 
//     let b =prices.length - 1
//     let highest = 0
// for(let i=0;i<prices.length;i++){
//     for(let j=i+1;j<prices.length;j++){
//         highest=Math.max(highest,prices[j]>prices[i]?prices[j]-prices[i]:0) 
// }
// }

    return profit
};

console.log(maxProfit([7,1,5,3,6,4])) 