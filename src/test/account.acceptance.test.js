const Account = require("../account")

describe("Account", function(){
    it("print the statement", function(){
    const account = new Account;
    account.deposit(1000,"10/01/2012");
    account.deposit(2000,"13/01/2012");
    account.withdraw(500,"14/01/2012");


    const statement = [];
    const consoleOrigin = console.log;
    console.log = function(text){
        statement.push(text);
    }
    account.printStatement();
    console.log = consoleOrigin;
    const printed = statement.join("\n");

    const expectedStatement = 
    `date || credit || debit || balance
     14/01/2012 ||        || 500.00 || 2500.00
     13/01/2012 || 2000.00 ||        || 3000.00
     10/01/2012 || 1000.00 ||        || 1000.00`
     .trim();

    expect(printed.replaceAll(" ", "")).toContain(expectedStatement.replaceAll(" ", ""));
    });

});

