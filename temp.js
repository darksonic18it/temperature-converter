const tempInput = document.getElementById('tempInput');
const toCelsius = document.getElementById('toCelsius');
const toFahrenheit = document.getElementById('toFahrenheit');
const result = document.getElementById('result');

let temp;

function convertTemp(){
    temp = parseFloat(tempInput.value);

    if(toCelsius.checked){
    tempInput.value;
    temp = (temp - 32) * 5/9;
    result.textContent = temp.toFixed(2) + ' °C';

    }else if(toFahrenheit.checked){
    tempInput.value;
    temp = (temp * 9/5) + 32;
    result.textContent = temp.toFixed(2) + ' °F';
    }else{
    result.textContent = 'Please select a conversion option.';
    }
}