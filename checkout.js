const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {

    let user = PARAMS.get("user");
    let apples = Number(PARAMS.get("apple"));
    let oranges = Number(PARAMS.get("orange"));
    let payment = Number(PARAMS.get("payment"));

    let applePrice = 35;
    let orangePrice = 50;

    let total = (apples * applePrice) + (oranges * orangePrice);

    document.getElementById("greetings").innerText = `Hello, ${user}!`;

    document.getElementById("items").innerText =
    `You bought ${apples} apples and ${oranges} oranges.`;

    document.getElementById("total").innerText =
    `Total cost: ${total} pesos`;

    document.getElementById("payment").innerText =
    `Your payment: ${payment} pesos`;

    if (payment < total) {
        document.getElementById("change").innerText =
        "You cant buy these items because you dont have enough money.";
    } else {
        let change = payment - total;
        document.getElementById("change").innerText =
        `Your change is ${change} pesos.`;
    }

}