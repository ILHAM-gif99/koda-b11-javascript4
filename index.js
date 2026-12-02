let stars = ""
for(let i = 5; i > 0; i--){
    let spaces = ""
    for(let j = 1; j < i; j++){
        spaces = spaces + " "
    }
    stars = stars + "* "
    console.log(spaces + stars)
}

console.log("=====================================");


for(let i = 5; i > 0; i--){
    let stars2 = ""
    for(let j = 5; j > 0; j--){
        if(i === 5 || i === 1 || j === 5 || j === 1 ) {
            stars2 = stars2 + "* "
        } else{
            stars2 = stars2 + "  "
        }
    }
    console.log(stars3)
}

console.log("=====================================");

for(let i = 5; i > 0; i--){
    let stars3 = ""
    for(let j = 5; j > 0; j--){
        if(i === 5 || i === 1 || j === 5 || j === 1 || i === j || i + j === 6) {
            stars3 = stars3 + "* "
        } else{
            stars3 = stars3 + "  "
        }
    }
    console.log(stars3)
}

console.log("=====================================");


for(let i = 5; i > 0; i--){
    let stars4=""
    for(let j = 0; j < i; j++){
        stars4 = stars4 + "* "
    }
    console.log(stars4)
}