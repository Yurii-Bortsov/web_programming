const button = document.getElementById("clockButton");
const clock = document.getElementById("clock");
let timer = null;

function showTime() {
    clock.textContent = new Date().toLocaleTimeString("ru-RU");
}

button.onclick = function () {
    if (timer === null) {
        showTime();
        timer = setInterval(showTime, 1000);
        button.textContent = "Остановить";
    } else {
        clearInterval(timer);
        timer = null;
        button.textContent = "Запустить снова";
    }
};
