const giantCookie = document.getElementById("cookie");
const counter = document.getElementById("counter");
const cursorOwned = document.getElementById("cursorOwned");
const cursorPrice = document.getElementById("cursorPrice");
const cursorButton = document.getElementById("cursor");
let cookies = 0;
let cursor = {
    "value": 10,
    "owned": 0
}

giantCookie.addEventListener("click", getCookies);
cursorButton.addEventListener("click", buyCursor);

let refreshCounter = () => {

    counter.textContent = `${cookies} cookies`;
}

function getCookies(){
    cookies++;
    refreshCounter();
}

function buyCursor(){
    if(cookies >= cursor.value){
        cursor.owned += 1;
        cookies -= cursor.value;
        cursor.value = Math.ceil(cursor.value * 1.5);
        refreshCounter();
        cursorOwned.textContent = `Owned: ${cursor.owned}`;
        cursorPrice.textContent = `Cost: ${cursor.value}`;
    }
}

setInterval(() => {
   cookies += cursor.owned;
   refreshCounter();
}, 1000);