function genera(){
    let array =[
        [220,310],
        [230,280]
    ]
    let valore1 = array[0][0] + 0.2 * array[0][0];
    let valore2 = array[0][1] + 0.2 * array[0][1];
    let valore3 = array[1][0] + 0.05 * array[1][0];
    let valore4 = array[1][1] + 0.05 * array[1][1];
    document.getElementById("risultato").innerHTML="<br>Valore 1: " + valore1 +"<br>Valore 2: " + valore2 +"<br>Valore 3: " + valore3 +"<br>Valore 4: " + valore4;
}