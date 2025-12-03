var number = 4;                        // Declaring the number

if(number%15 == 0){                   // checking if the number is divisible by 15

    console.log("PingPong");          // if condition is true printing pingpong
    
}

else if (number%5 == 0){             // checking the number is divisble by 5

    console.log("pong");             // else if condtion is true printing pong
    
}

else if (number%3 == 0){             // checking if the number is divisble by 3

    console.log("Ping");             // else if condition is true printing ping
    
}

else{
    console.log("invalid");            // if both else if is not true printing invalid

    
}