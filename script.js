console.log("Script is working!");
alert("Hello! Your JS is connected.");
const buttons = document.querySelectorAll("button");
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        alert("This product has been added to your cart!");
    });
});
