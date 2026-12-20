// buying and selling stock assignment

//let prices:number[]=[7,1,5,3,6,4];
let prices:number[]=[7,6,4,3,1];

let maximumProfit:number=0;
let buyingDay:number=0;
let sellingDay:number=0;

// now to iterate for the buying day
for(let i=0; i<prices.length;i++){
  // now to compare the day with the next day using another for loop
  for(let j=i+1; j<=prices.length; j++){
    let profit:number= prices[j]-prices[i];

    if(profit>maximumProfit){
      buyingDay=i+1;
      sellingDay=j+1;
    }
  }
}
if(maximumProfit>0){
  console.log("maximum profit got from the stock is:"+ maximumProfit);
  console.log("buying day is on: "+buyingDay);
  console.log("selling day is on:"+ sellingDay);

}
else{
  console.log("dont buy any stock to sell because of no profit");
}