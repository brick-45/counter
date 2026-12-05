const minus = document.getElementById("minus");
const number = document.getElementById("count");
const plus = document.getElementById("plus");

let count = Number(localStorage.getItem("count"));

number.textContent = count;

minus.addEventListener("click", () => {
    count--;

    number.textContent = count;
    localStorage.setItem("count", count);
});

plus.addEventListener("click", () => {
    count++;

    number.textContent = count;
    localStorage.setItem("count", count);
});