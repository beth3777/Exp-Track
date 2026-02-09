// create private vault for users money
function createTracker(startingBudget){
    let currentBalance = startingBudget;

    return {
        getBalance(){
            return currentBalance;
        },
        spend: function(amount){
            if (currentBalance>= amount){
                currentBalance-=amount;
                return "success";
            }else{
                return "Insufficient funds";
            };
        },
        add : function(amount){
            currentBalance += amount;
            return "Added!!";
        }
    }
    // returns object
    // use closure to keep the stratingBudget private
}

// give a xummary of a long luist of transactions as categories
function categoryTotals(expensesArray){
    return expensesArray.reduce((totals, expense) => {
         const {category, amount} = expense;

         if (totals[category]){
            totals[category] += amount;
         }else {
            totals[category] = amount;
         }
         return totals;
    }, {});
    // returns map/ object showing total spending using the accumulator
}

// find specific dta points and organize them in a meaningfull way
function bigSpenderWarnings(expensesArray, thresholdAmount){
    return expensesArray
    // create new list with only the expenses
    // filter- loop through the array and returns nly those above threshold
    .filter(expense => expense.amount > thresholdAmount)
    // sorts through the artay given by .filter() returning highest first
    .sort ((a,b) => b.amount - a.amount)
    // transforms each object in the array into a string
    .map(expense => `Warning: spent ${expense.amount} on ${expense.label}`);

}

// define class expense
//  constructors  info
class Expense {
    // amount cant be accessed or modified from outside 
    #amount;
    constructor (id, category, label, amount, date = new Date()){
       
        // check if amount is >0 and a num
        if (typeof amount != "number" || amount <= 0){
            throw new Error ("Amount must be a number greater than zero");
        }
        this.id = id;
        this.category = category;
        this.label = label;
        this.#amount = amount;
        this.date = date;
    }

    // getter for formated amount
    get formattedAmount(){
        return `$${this.#amount.toFixed(2)}`;
    }

    // getter if raw value is neede internally
    get amount(){
        return this.#amount;

    }

    static isValid(data){
        return(
            typeof data ==="object" &&
            typeof data.id !=="undefined" &&
            typeof data.category ==="string" &&
            typeof data.label ==="string" &&
            typeof data.amount ==="number" &&
            data.amount >0

        );
    }

}