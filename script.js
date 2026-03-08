const apiKey = "cur_live_Qo1fp9invhLMEowu5gHweQmRprlnCjJWXLy67qWM";

const fromCurrency = document.getElementById("from");
const toCurrency = document.getElementById("to");

async function loadCurrencies(){

    let url = `https://api.currencyapi.com/v3/latest?apikey=${apiKey}`;

    let response = await fetch(url);
    let data = await response.json();

    let currencies = Object.keys(data.data);

    currencies.forEach(currency => {

        let option1 = document.createElement("option");
        option1.value = currency;
        option1.text = currency;

        let option2 = option1.cloneNode(true);

        fromCurrency.appendChild(option1);
        toCurrency.appendChild(option2);

    });

    fromCurrency.value = "USD";
    toCurrency.value = "BDT";
}

loadCurrencies();

async function convertCurrency(){

    let amount = document.getElementById("amount").value;
    let from = fromCurrency.value;
    let to = toCurrency.value;

    let url = `https://api.currencyapi.com/v3/latest?apikey=${apiKey}&base_currency=${from}`;

    let response = await fetch(url);
    let data = await response.json();

    let rate = data.data[to].value;

    let result = amount * rate;

    document.getElementById("result").innerText =
    `${amount} ${from} = ${result.toFixed(2)} ${to}`;

}