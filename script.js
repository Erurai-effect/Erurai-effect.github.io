
window.addEventListener("load", () => {
    const welcome = document.querySelector(".welcome-message");
    const character = document.getElementById("character");
    const speech = document.getElementById("speech-bubble");

    // 文字を表示
    welcome.classList.add("show");

    // 3秒後に立ち絵を表示
    setTimeout(() => {
        character.classList.add("show");
    }, 3000);

    // 3秒後に文字を消す
    setTimeout(() => {
        welcome.classList.add("hide");
    }, 3000);

    // 5秒後に吹き出しを表示
    setTimeout(() => {
        speech.classList.add("show");
    }, 5000);
});
