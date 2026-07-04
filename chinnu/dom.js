let h1 = document.getElementById("heading1").innerHTML = "DOM is awesome";

let p = document.getElementById("paragraph1");
p.innerHTML = "ChatGPT is a chatbot released by artificial intelligence company OpenAI in 2022 that is capable of communicating with users in a human-like way. It can answer questions, generate images, create recipes, write code and much more.";
function addRow() {
    let table = document.getElementById("table1");

    let newRow = table.insertRow();   

    let cell1 = newRow.insertCell(0);
    let cell2 = newRow.insertCell(1);
    let cell3 = newRow.insertCell(2);

    cell1.innerHTML = "4";
    cell2.innerHTML = "chinnu";
    cell3.innerHTML = "20";
}

addRow();
console.log(document);