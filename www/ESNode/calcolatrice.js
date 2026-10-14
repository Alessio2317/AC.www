#!/usr/bin/env node
/**
 * Esercizio C: Calcolatrice da linea di comando
 *
 * Programma che riceve due numeri e un'operazione come argomenti
 * e stampa il risultato nella console.
 *
 * Utilizzo:
 *   node calcolatrice.js <numero1> <operazione> <numero2>
 *
 * Esempi:
 *   node calcolatrice.js 5 add 3
 *   node calcolatrice.js 10 div 4
 *   node calcolatrice.js 2 pow 8
 */

// process.argv contiene gli argomenti da riga di comando
// [0] = percorso node
// [1] = percorso dello script
// [2+] = argomenti passati dall'utente

// Operazioni disponibili: per ognuna il simbolo da stampare e la funzione di calcolo
const operazioni = {
    add: { simbolo: '+', calcola: (a, b) => a + b },
    sub: { simbolo: '-', calcola: (a, b) => a - b },
    mul: { simbolo: '*', calcola: (a, b) => a * b },
    div: { simbolo: '/', calcola: (a, b) => a / b },
    mod: { simbolo: '%', calcola: (a, b) => a % b },
    pow: { simbolo: '^', calcola: (a, b) => a ** b }
};

// Simboli accettati al posto del nome dell'operazione
// Nota: su Linux l'asterisco va scritto tra apici ('*') oppure si usa la x,
// altrimenti la shell lo sostituisce con l'elenco dei file della cartella
const simboli = {
    '+': 'add',
    '-': 'sub',
    '*': 'mul',
    'x': 'mul',
    '/': 'div',
    '%': 'mod',
    '^': 'pow'
};

function mostraUtilizzo() {
    console.log('\n ^_^ Utilizzo:');
    console.log('   node calcolatrice.js <numero1> <operazione> <numero2>');
    console.log('\n ^_^ Operazioni disponibili:');
    console.log('   add (+)   addizione');
    console.log('   sub (-)   sottrazione');
    console.log('   mul (x)   moltiplicazione');
    console.log('   div (/)   divisione');
    console.log('   mod (%)   resto della divisione');
    console.log('   pow (^)   elevamento a potenza');
    console.log('\n ^_^ Esempi:');
    console.log('   node calcolatrice.js 5 add 3');
    console.log('   node calcolatrice.js 10 / 4');
    console.log('   node calcolatrice.js 2 pow 8');
}

const args = process.argv.slice(2);

if (args.length !== 3) {
    mostraUtilizzo();
    process.exit(1);
}

const numero1 = Number(args[0]);
let operazione = args[1];
const numero2 = Number(args[2]);

if (simboli[operazione]) {
    operazione = simboli[operazione];
}

if (!operazioni[operazione]) {
    console.log('Errore: operazione non valida.');
    mostraUtilizzo();
    process.exit(1);
}

if (Number.isNaN(numero1) || Number.isNaN(numero2)) {
    console.log('Errore: inserisci due numeri validi.');
    process.exit(1);
}

if (operazione === 'div' && numero2 === 0) {
    console.log('Errore: divisione per zero.');
    process.exit(1);
}

const risultato = operazioni[operazione].calcola(numero1, numero2);

console.log(`${numero1} ${operazioni[operazione].simbolo} ${numero2} = ${risultato}`);

