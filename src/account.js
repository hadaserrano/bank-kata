/*
CREATE A BANK APP THAT DOES:
    -Deposit into account
    -Withdrow from account
    Print a bank statement into account

STATEMENT SHOULD LOOK LIKE:
date       || credit  || debit  || balance
14/01/2012 ||         || 500.00 || 2500.00
13/01/2012 || 2000.00 ||        || 3000.00
10/01/2012 || 1000.00 ||        || 1000.00

*/

class Account{
    constructor(){
        this.transactions = [];
    }

     deposit(amount, date) {
      this.transactions.push({
        date: date,
        credit: amount,
        debit: null
      })
     }

     withdraw(amount, date){
        this.transactions.push({
        date: date,
        credit: null,
        debit: amount,
        })
     }

     printStatement() {
        let balance = 0;
        console.log("date || credit || debit || balance");

        this.transactions.forEach(t => {
        if (t.credit != null) {
            balance += t.credit;
            t.balance = balance;
        } else {
            balance -= t.debit;
            t.balance = balance;
        }
    });

    this.transactions.slice().reverse().forEach(t => {
        if (t.credit != null) {
            console.log(
                `${t.date} || ${t.credit.toFixed(2)} || || ${t.balance.toFixed(2)}`
            );
        } else {
            console.log(
                `${t.date} || || ${t.debit.toFixed(2)} || ${t.balance.toFixed(2)}`
            );
        }
    });
}
}

module.exports = Account;