var loanamount = 500000;
var annualInterestRate = 9;
var loanTenure = 20;

var monthlyInterestRate = (annualInterestRate/12)/100;
var totalNumberofmonths = loanTenure*12;

var oneplusmonthlyinterestrate = 1+monthlyInterestRate;
var exponent = (1+monthlyInterestRate)**totalNumberofmonths

var emi = (loanamount* monthlyInterestRate* exponent)/ (exponent -1);

var totalpayment = emi* totalNumberofmonths;
var totalinterest = totalpayment - loanamount;

console.log("emi",emi);
console.log("total payment",totalpayment);
console.log("total interest",totalinterest);


