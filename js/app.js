// ================= Bulb =================
let lightImage = document.getElementById("lightImage");
let OnBtn = document.getElementById("OnBtn");
let OffBtn = document.getElementById("OffBtn");

// ON
OnBtn.addEventListener("click", () => {
    lightImage.src = "images/light-on.webp";
    lightImage.classList.add("glow"); // animation glow
});

// OFF
OffBtn.addEventListener("click", () => {
    lightImage.src = "images/light-off.webp";
    lightImage.classList.remove("glow");
});


// ================= Dark Mode =================
let darkBtn = document.getElementById("darkBtn");
let body = document.querySelector("body");

darkBtn.addEventListener("click", () => {
    body.classList.toggle("darkmode");

    if (body.classList.contains("darkmode")) {
        darkBtn.innerHTML = `<i class="bi bi-moon"></i>`;
    } else {
        darkBtn.innerHTML = `<i class="bi bi-brightness-high"></i>`;
    }
});


// ================= Counter =================
let incrementBtn = document.querySelector(".increment");
let decrementBtn = document.querySelector(".decrement");
let cartInput = document.querySelector(".counter input");

// Increment
function addToCart() {
    cartInput.value = +cartInput.value + 1; // simple +1
}

incrementBtn.addEventListener("click", addToCart);

// Decrement
function removeFromCart() {
    if (+cartInput.value <= 0) return; // prevent negative
    cartInput.value = +cartInput.value - 1;
}

decrementBtn.addEventListener("click", removeFromCart);

// Prevent typing negative / 0
function backToOne() {
    if (+cartInput.value <= 0) {
        cartInput.value = 1;
    }
}

cartInput.addEventListener("keyup", backToOne);



// ================= Show / Hide Password =================
let showBtn = document.querySelector(".showBtn");
let passwordInput = document.querySelector(".passwordWrapper input");

showBtn.addEventListener("click", () => {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        showBtn.innerHTML = `<i class="bi bi-eye"></i>`;
    } else {
        passwordInput.type = "password";
        showBtn.innerHTML = `<i class="bi bi-eye-slash"></i>`;
    }
});

