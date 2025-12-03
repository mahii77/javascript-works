var headcount = 4;
var total = 345;

var gst =8;

var gst_amount = (gst/100)*total
console.log(gst_amount);

var bill_total = total+gst_amount
var individual_total = bill_total/headcount
console.log(individual_total);
 