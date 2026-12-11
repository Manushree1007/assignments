

let transaction: (number)[]= [50000, -2000, 3000, -15000, -200, -300, 4000, -3000];


//Print total number of credit and debit transactions completed
//2. Print the total amount credited and debited in account
//3. Print total amount remaining at the end in Bank Account
//4. If any transaction limit exceeds +/- 10000 then print the message “Suspicious credit/ debit
//Transaction with Amount” and also print total number of suspicious transactions

let debitTransaction:number=0;
let creditTransaction:number=0;
let totalCreditedAmount:number=0;
let totalDebitedAmount:number = 0;
let totalSuspiciousTransactions:number=0;



//iterate through each transaction in the array
// i am using for of loop

for(const amount of transaction)
{
  if(amount>0)
  {
    creditTransaction++;
    totalCreditedAmount+=amount;

    //checking for suspiciouly large transaction
    if(amount>10000)
    {
      console.log(`suspicious credit transaction with amount:${amount}`);
      totalSuspiciousTransactions++;
    }
  }
  else{
    debitTransaction++;
    totalDebitedAmount -= amount;

    //to check suspicious amount debited
    if(amount < -10000){
      console.log(`suspicious debit transaction with amount:${amount}`);
      totalSuspiciousTransactions++;
    }
  }
}


console.log("Total number of credit transaction:", creditTransaction);
console.log("total debit transaction", debitTransaction);
console.log("total debited amount", totalDebitedAmount);
console.log("total credited amount", totalCreditedAmount);
console.log("total suspicious transaction", totalSuspiciousTransactions);

