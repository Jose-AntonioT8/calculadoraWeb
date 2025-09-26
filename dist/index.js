"use strict";
window.addEventListener('DOMContentLoaded', () => {
    const { fromEvent } = window.rxjs;
    const { map } = window.rxjs.operators;
    const display = document.getElementById('display');
    const botones = document.querySelectorAll('.btn');
    let valorActual = '';
    let operador = '';
    let valorAnterior = '';
    let resultadoMostrado = false;
    let memoria = "";
    let operandos = ["+", "-", "*", "/", "%", "^2", "log10", "sqrt", "sen", "cos", "tang", "potenc", "arcosen", "arcocos", "arcotang", "log2", "negativo", "trunc", "round"];
    botones.forEach(btn => {
        fromEvent(btn, 'click').pipe(map(() => {
            const num = btn.getAttribute('data-num');
            const op = btn.getAttribute('data-op');
            if (btn.id === 'coma')
                return '.';
            if (num !== null)
                return num;
            if (op !== null)
                return op;
            if (btn.id === 'igual')
                return '=';
            if (btn.id === 'clear')
                return 'C';
            return '';
        })).subscribe((valor) => {
            if (valor === '.') {
                if (!valorActual.includes('.')) {
                    console.log("AAA");
                    valorActual += '.';
                    display.textContent = valorActual;
                }
                return;
            }
            else if (!isNaN(Number(valor)) && valor !== '') {
                if (resultadoMostrado) {
                    valorActual = '';
                    resultadoMostrado = false;
                }
                valorActual += valor;
                display.textContent = valorActual;
            }
            else if (operandos.includes(valor)) {
                if (valorActual === '')
                    return;
                operador = valor;
                valorAnterior = valorActual;
                valorActual = '';
                display.textContent = operador;
                if (valorAnterior !== '' && operador !== '' && ["negativo", "^2", "log10", "sqrt", "sen", "cos", "tang", "arcosen", "arcocos", "arcotang", "log2", "trunc", "round"].includes(operador)) {
                    let res = '';
                    const a = parseFloat(valorAnterior);
                    switch (operador) {
                        case "negativo":
                            res = a * (-1);
                            break;
                        case '^2':
                            res = a * a;
                            break;
                        case 'sqrt':
                            res = Math.sqrt(a);
                            break;
                        case 'log10':
                            res = Math.log10(a);
                            break;
                        case 'sen':
                            res = Math.sin(a * (Math.PI / 180));
                            break;
                        case 'cos':
                            res = Math.cos(a * (Math.PI / 180));
                            break;
                        case 'tang':
                            res = Math.tan(a * (Math.PI / 180));
                            break;
                        case 'arcosen':
                            res = Math.asin(a * (Math.PI / 180));
                            break;
                        case 'arcocos':
                            res = Math.acos(a * (Math.PI / 180));
                            break;
                        case 'arcotang':
                            res = Math.atan(a * (Math.PI / 180));
                            break;
                        case 'round':
                            res = Math.round(a);
                            break;
                        case 'abs':
                            res = Math.abs(a);
                            break;
                        case 'trunc':
                            res = Math.trunc(a);
                            break;
                        case 'log2':
                            res = Math.log2(a);
                            break;
                        default: res = 'Error';
                    }
                    let mostrar = res.toString().slice(0, 14);
                    display.textContent = mostrar;
                    valorActual = mostrar;
                    valorAnterior = '';
                    operador = '';
                    resultadoMostrado = true;
                }
            }
            else if (valor === '=') {
                if (valorAnterior !== '' && operador !== '' && valorActual !== '') {
                    let res = '';
                    const a = parseFloat(valorAnterior);
                    const b = parseFloat(valorActual);
                    switch (operador) {
                        case '+':
                            res = a + b;
                            break;
                        case '-':
                            res = a - b;
                            break;
                        case '*':
                            res = a * b;
                            break;
                        case '/':
                            res = b === 0 ? 'Error' : a / b;
                            break;
                        case "%":
                            res = a % b;
                            break;
                        case "potenc":
                            res = Math.pow(a, b);
                            break;
                        default: res = 'Error';
                    }
                    let mostrar = res.toString().slice(0, 14);
                    display.textContent = mostrar;
                    valorActual = mostrar;
                    valorAnterior = '';
                    operador = '';
                    resultadoMostrado = true;
                }
            }
            else if (valor === 'C') {
                valorActual = '';
                valorAnterior = '';
                operador = '';
                resultadoMostrado = false;
                display.textContent = '0';
            }
            else if (valor === 'mr') {
                memoria = valorActual;
            }
            else if (valor === 'm') {
                display.textContent = memoria;
            }
        });
    });
});
//# sourceMappingURL=index.js.map