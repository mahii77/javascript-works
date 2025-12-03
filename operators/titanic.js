var male_passengers = 869;
var female_passengers = 412;
var survived = 492;


var total = male_passengers+female_passengers
console.log(total);

var unsurvived = total - survived
console.log(unsurvived);

var percentagesurvived = (survived/total)*100 

console.log(percentagesurvived);

var percentageunsurvived = (unsurvived/total)*100
console.log(percentageunsurvived);

