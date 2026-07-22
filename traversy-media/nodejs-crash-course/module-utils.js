function generateRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function celciusToFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}

module.exports = {
    generateRandomNumber,
    celciusToFahrenheit
};