let wordCloud = ["Hello", "hii", "how", "what", "you", "yourself", "name", "victory", "food", "lovely", "beautiful", "written", "where", "who", "awesome"];

function append(word) {
    let container = document.getElementById("wordsContainer");

    let sizes = ["12px", "20px", "25px", "30px", "7px"];
    let num = sizes[Math.floor(Math.random() * sizes.length)];

    let str = document.createElement("span");
    str.textContent = word;
    str.style.fontSize = num;
    str.style.paddingRight = "20px";

    container.appendChild(str);
}

for (let word of wordCloud) {
    append(word);
}

let btn = document.getElementById("addBtn");
btn.onclick = function() {
    let ip = document.getElementById("userInput").value;
    let msg = document.getElementById("errorMsg");

    if (ip !== "") {
        append(ip);
        wordCloud.push(ip);
        msg.textContent = "";
        document.getElementById("userInput").value = "";
    } else {
        msg.textContent = "Please enter a word";
    }
};