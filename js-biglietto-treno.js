let km = prompt("Inserisci i chilometri da percorrere");
let eta = prompt("Inserisci la tua età");

let prezzoBase = km * 0.21;
let sconto;
let decimale = prezzoBase.toFixed(2);

if(eta<=18) {              
let sconto= prezzoBase*20/100;
let prezzo=prezzoBase-sconto;
let deci= prezzo.toFixed(2);
 console.log("il costo per il biglietto minorenne:"+ deci);
 
} else if ( eta >= 65){
    let sconto= prezzoBase*40/100;
    let prezzo=prezzoBase-sconto;
    let deci= prezzo.toFixed(2);
    console.log("il costo per il biglietto :"+ deci);
} 
else {
    console.log( " il prezzo del biglietto normale:" + prezzoBase);
} 