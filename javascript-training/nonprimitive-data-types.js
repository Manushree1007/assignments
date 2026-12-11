

//logging

function launchBrowserAndLogin(browser,url,username,password)
{
  console.log(`Launch the ${browser} Browser`);
  console.log(`Enter the ${url}`);
  console.log(`Enter the username as ${username} and password as ${password}`);
  console.log("Click on the login button");
}

//logout
function logoutAndClosebrowser()
{
  console.log("Logout from the application");
  console.log("Close the browser");
}


function getAccountBalance()
{
  console.log("Navigate to the account balance page");
  let accountBalance = 1000;
  return accountBalance;
}

// Test Case 1: verify the home page.
launchBrowserAndLogin("Chrome","Chromeurl","Manu","Test@123");
console.log("Verify the home page is displayed or not");
logoutAndClosebrowser();



// Test Case 2: verify the account balance
launchBrowserAndLogin("Firefox","Firefoxurl","Manu","Test@123");
console.log("Verify the home page is displayed");
console.log("Verify the account balance is displayed as " + getAccountBalance());
logoutAndClosebrowser();



// Test Case 3: verify the account statement
launchBrowserAndLogin("Edge","Edgeurl","Manu","Test@123");
console.log("Verify the home page is displayed");
console.log("Navigate to the account statement page");
console.log("Verify the account statement is displayed with the following details:");
logoutAndClosebrowser();


// Set

let empIds = new Set();
empIds.add(123);
empIds.add(122);
empIds.add(111);
console.log(empIds);


//Map

let empDetails = new Map();
empDetails.set("name", "Manu");
empDetails.set("age",27);
console.log(empDetails);

let emparr = new Map();
emparr.set(["name","Manu"],["age",27]);
console.log(emparr[0]);

//Date

let empDate = new Date();
console.log(empDate);

let currentDate = empDate.getDate();
console.log(currentDate);

let currentday = empDate.getDay();
console.log(currentday);


//Symbol

