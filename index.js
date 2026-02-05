//what all I have learned so far
//array
//objects
//boolean
//if else statements
//comparisons operators
//logical operators
//for loops
//the Math object
//return statement in functions


//functions
//conditionals


let cards = []
let sum = 0
//Array to hold cards


//boolean variables
let hasBlackJack = false
let isAlive = false

//string variable
let message = ""

//this is to grab the p element from html
let messageEl = document.querySelector("#message-el")
let sumEl = document.querySelector("#sum-el")
let cardsEl = document.querySelector("#cards-el")

//obejct to hold player details
let player = {
    name: "Marvin",
    chips: 145
}

//to display player details
let playerEl = document.querySelector("#player-el")
playerEl.textContent = player.name + ": $" + player.chips


//function to start the game
function startGame(){
    isAlive = true
    hasBlackJack = false  
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards = [firstCard, secondCard]
    sum = firstCard + secondCard  
    renderGame()    
}

//function to get random card
function getRandomCard(){
    let randomNumer = Math.floor(Math.random() * 13) + 1
    if (randomNumer > 10) {
        return 10
    } else if (randomNumer === 1) {
        return 11
    } else {
        return randomNumer
    }
    return randomNumer
    
}

//function to render the game
function renderGame(){
      
    // old->  cardsEl.textContent = "Cards:" + cards[0] + " "+ cards[1] + " "
    cardsEl.textContent = "Cards: "
    
    //loop through the cards array
    for (let i = 0; i < cards.length; i++){
        cardsEl.textContent += cards[i] + " "
    }
    // Sum display
    sumEl.textContent = "Sum: " + sum
    //conditional statements
    if(sum < 21){
        message = "Do you want to draw a new card?"              
    }else if(sum === 21){
        message = "Wohoo! You've got Blackjack!"
        hasBlackJack = true
    }else{
        message = "You're out of the game!"
        isAlive = false
    }
    messageEl.textContent = message
}

//function to draw new card
function newCard(){
    
     if (isAlive === true && hasBlackJack === false){
        let card = getRandomCard()
        cards.push(card)
        sum += card    
        renderGame()
     }
}







//----------- Array example -----------

// let featuredPosts = [
//     "Check out my Netflix clone",
//     "Here's the code for my project",
//     "I've just relaunched my portfolio"
// ]

// console.log(featuredPosts.length)
// console.log(featuredPosts[0])
// console.log(featuredPosts[1])
// console.log(featuredPosts[2])

// featuredPosts.push("new post")
// console.log(featuredPosts)

// featuredPosts.pop()
// console.log(featuredPosts)

//-----------Another array example-----------
// let myCourses = [
//     "Learn CSS Animations",
//     "UI Design Fundamentals",
//     "Intro to Clean Code"
// ]

// myCourses.push("Responsive Web Design")
// console.log(myCourses)

// console.log(myCourses.length)

// myCourses.pop()
// console.log(myCourses)

//-----------Looping through arrays example-----------

// let cards = [7, 3, 9]
// console.log(cards)

// let sum = 0
// for (let i = 0; i < cards.length; i++){
//     sum += cards[i]
// }
// console.log(sum)

//-----------returning random numbers example-----------
// function getRandomCard(){
//     let randomNumber = Math.floor( Math.random() * 11 ) + 1
//     return randomNumber
// }
// console.log(getRandomCard())


//-----------Random number generator example-----------
// function rollDice() {
//     let randomNumber = Math.floor( Math.random() * 6 ) + 1
//     return randomNumber
// }

// console.log( rollDice() )

//-----------Logical operators example && (AND) || (OR)-----------
// let hasCompletedCourse = true
// let givesCertificate = true

// if (hasCompletedCourse === true && givesCertificate === true) {
//     generateCertificate()
// }

// function generateCertificate() {
//     console.log("Generating certificate....")
// }

// Create an object that represents an airbnb castle listing.
// It should contain at least one boolean, one string, one number, and one array
// Log out at least two of the keys using the dot notation

//-----------OBJECT to hold listing details-----------
// let airbnbRoom = {
//     hotelName: "Galway Castle",
//     price : 190,
//     room : ["1 Bedroom","4 Guest"],
//     privateToilet : true
// }

// console.log("Details about the Airbnb Room: " + airbnbRoom.hotelName +","+airbnbRoom.room)

//object with a method
//console(is a object).log(.log is a method of the console object)
//document is an object. querySelector is a method of the document object
//Math is an object. floor and random are methods of the Math object


//-----------OBJECT with a function which becomes a method-----------
// let player1 = {
//     name: "Per",
//     chips: 200,
//     sayHello: function() {
//         console.log("Heisann!")
//     }
// }
// player.sayHello()