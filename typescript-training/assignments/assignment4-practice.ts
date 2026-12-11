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


// to iterate through each transaction
for(let amt of transaction)
{
  if(amt>0)
  {
    creditTransaction++;
    totalCreditedAmount+=amt;
  }
  if(amt>10000)
  {
    console.log(`suspicious credit transaction with amount: ${amt}`);
    totalSuspiciousTransactions++;
  }


else{
  debitTransaction++;
  totalDebitedAmount-=amt;

  if(amt < -10000){
  console.log(`suspicious debited amount is: &{amt}`);
  totalSuspiciousTransactions++;
  }
}
}

console.log(totalSuspiciousTransactions);