function calculateHomeLoanEMI(loanAmount, annualInterestRate, loanYears) {
    // Convert input to numbers
    let P = Number(loanAmount);
    let R = Number(annualInterestRate) / 12 / 100; // monthly interest
    let N = Number(loanYears) * 12; // months

    if (!P || !R || !N) {
        return "Invalid input!";
    }

    // EMI Formula
    let EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);

    // Total amount payable
    let totalAmount = EMI * N;

    // Total interest payable
    let totalInterest = totalAmount - P;

    return {
        monthlyEMI: EMI.toFixed(2),
        totalInterest: totalInterest.toFixed(2),
        totalAmount: totalAmount.toFixed(2)
    };
}

// -------------------------------
// Example Usage:
let result = calculateHomeLoanEMI(3000000, 8.5, 20); 
console.log("Monthly EMI: ₹", result.monthlyEMI);
console.log("Total Interest: ₹", result.totalInterest);
console.log("Total Amount Payable: ₹", result.totalAmount);
