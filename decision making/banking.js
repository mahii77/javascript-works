var dbpin = 4545
var dbbalance = 30000
var userpin = 4545
var amount = 45000

if(userpin = dbpin){
    if (amount<=dbbalance)
    {
        console.log("withdraw successfull");
        
    }

    else if (amount>dbbalance)
    {
        console.log("insufficient balance");
        
    }
else {
    console.log("Pin incorrect");
    
}
}