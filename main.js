function startmenu() {
    
    alert("Welcome to the canteen! Please select an option from the menu.");    

        let menu = ["Pizza", "Burger", "Pasta", "Salad"];
        let price = [10, 8, 12, 6];

        let userChoice = prompt("Please enter the number corresponding to your choice:\n1. Pizza\n2. Burger\n3. Pasta\n4. Salad");
        let choiceIndex = parseInt(userChoice) - 1;

        if (choiceIndex >= 0 && choiceIndex < menu.length) {        

            alert(`You have selected ${menu[choiceIndex]}. The price is $${price[choiceIndex]}.`);

        }       else {  
            alert("Invalid choice. Please try again.");
        }
        alert(`tor total bill is $${price[choiceIndex]}. Thank you for your order!`);   
}



document.querySelector("button").addEventListener("click", startmenu);

