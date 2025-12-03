var dbpin = 7894
var userpin = 7894
var dbbalance = 250000
var withdrawamount = 15000

if(userpin = dbpin)
{
  if (withdrawamount % 100 ==0){

    if(withdrawamount<= dbbalance){

    console.log("Withdraw succesfull");

    }
  else console.log("Insufficient balance");
  
 
  }
   
    
}