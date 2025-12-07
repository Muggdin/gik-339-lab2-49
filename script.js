// === Uppgift 4 Variabler ===

// 1. Checkbox – hämtas med getElementById
const checkbox = document.getElementById("divStyle");

// 2. Alla textfält – querySelectorAll (klass textfield)
const textfields = document.querySelectorAll(".textfield");

// 3. Knapp – getElementsByTagName (en annan DOM-funktion)
const button = document.getElementsByTagName("button")[0];

// 4. Div-elementet – getElementById (unika ID)
const resultBox = document.getElementById("resultBox");


// === Uppgift 5 Fördefinierad funktion ===
function handleInput(e) {
    console.log("Event från:", e.target.name);

    let fieldName = e.target.name;

    if (fieldName === "content") {
        resultBox.innerHTML = e.target.value;
    }
}

// === Uppgift 6 Eventlyssnare ===

// Eventlyssnare till checkboxen
checkbox.addEventListener("change", function () {
    let colorValue = textfields[0].value; // Första fältet = färg
    resultBox.style.backgroundColor = colorValue;
});

// Eventlyssnare till textfälten
textfields.forEach(input => {
    input.addEventListener("input", handleInput);
});

// Eventlyssnare till knappen
button.addEventListener("click", function () {
    resultBox.remove();
    console.log("Div-elementet borttaget");
});
