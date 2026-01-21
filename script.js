
let convertBtn = document.getElementById('convert-button');
let inputField = document.getElementById('input-value');

//ps of all the converters boxes
let lengthBox = document.getElementById('length-result');
let volumeBox = document.getElementById('volume-result');
let massBox = document.getElementById('mass-result');

/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound

*/


convertBtn.addEventListener('click', () => {
    let inpValue = inputField.value;
    if (inpValue === '' || isNaN(inpValue)) {
        alert('Please enter a valid number');
        return;
    }

    //length conversion
    let metersTofeet = (inpValue * 3.281).toFixed(3)
    let feetTometers = (inpValue / 3.281).toFixed(3)
    lengthBox.textContent = generateResTest(inpValue,'meters',metersTofeet,'feet',feetTometers)

    //volume conversion
    let litersTogallons = (inpValue * 0.264).toFixed(3)
    let gallonsToliter = (inpValue / 0.264).toFixed(3)
    volumeBox.textContent = generateResTest(inpValue,'liters',litersTogallons,'gallons',gallonsToliter)

    //mass conversion
    let kgTopounds = (inpValue * 2.204).toFixed(3)
    let poundsTokg = (inpValue / 2.204).toFixed(3)
    massBox.textContent = generateResTest(inpValue,'kilograms',kgTopounds,'pounds',poundsTokg) 

})

function generateResTest(value,unit,toValue,tounit,backvalue){
    return `
     ${value} ${unit} = ${toValue} ${tounit} | ${value} ${tounit} = ${backvalue} ${unit}
    `
}