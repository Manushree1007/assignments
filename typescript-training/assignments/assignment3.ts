function loan(customerName:string, creditScore:number, income: number, isEmployed:boolean, debtToIncomeRatio:number):void
{


  if (creditScore>750){
    console.log("Loan is automatically approved");
  }
  else if(creditScore>650 && creditScore<750)
  {
    if(income<=50000)
    {
      console.log("Loan should be considered");
    }
    if(isEmployed)
    {
      if(debtToIncomeRatio<40)
      {
        console.log("Loan is approved & meets all criteria");
      }
      else{
        console.log("Loan is denied due to DTI ratio");
      
      }
    }
      else{
            console.log("Customer is unemployed, the loan is denied");
      }
    }
      else{
        console.log("the credit score is below 650 hence its denied");
    }

  }

  loan("john Doe",720,55000.0,true,35.0);
