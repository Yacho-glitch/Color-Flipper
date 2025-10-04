let colorNameChange = document.querySelector('#changeColorName');
let submitBtn = document.querySelector('#submitBtn');
let bodyChangeColor = document.querySelector('#allBodyChange');

submitBtn.addEventListener('click', function() {
    let randomColor = (Math.random() * 1000000).toFixed(0);
    let hexColor = bodyChangeColor.style.backgroundColor = '#' + randomColor;
    colorNameChange.innerHTML = "Background Color : " + hexColor;
    console.log(hexColor);
});
