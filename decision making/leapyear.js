var year = 2100;
if((year%100==0 && year % 400==0) || (year%100!=0 && year%4==0)) {

    console.log("leap year");
    
}

else{
    console.log("not leap year");
    
} 