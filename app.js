// Welcome message
console.log("Welcome to Komal's Portfolio!");

// Button click
const button = document.querySelector(".btn");

button.addEventListener("click", function () {
    console.log("Projects section opened");
});

let scrollAmount = 1;

  function autoScroll(){
    window.scrollBy(0, scrollAmount);

    if(window.innerHeight + window.scrollY >= document.body.offsetHeight){
        window.scrollTo(0,0);
    }
  }
  setInterval(autoScroll,20);