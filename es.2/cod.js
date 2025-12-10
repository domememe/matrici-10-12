function genera() {
    let div = document.getElementById("div");
    div.innerHTML = ""; //svuota il div
    let table = document.createElement("table");
    for (let r = 0; r < 8; r++) {
        let riga = document.createElement("tr");
        for (let c = 0; c < 8; c++) {
            let cell = document.createElement("td");
            cell.textContent = Math.floor(Math.random() * 2);
            if(cell.textContent == "1"){
                contatore++ ;
            }
            riga.appendChild(cell);
        }
        table.appendChild(riga);
    }

    div.appendChild(table);
}