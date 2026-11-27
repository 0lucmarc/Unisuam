// Estudo de .js, de forma autonôma usando o DeepSeek para montar os desafios.
/* Feedback: Aprender com IA ao mesmo tempo que é de boa, é um pouco mais complicado
pois ela não te ensina só como executar, ela tambem otimiza o código, exigindo que sua
lógica esteja um pouco mais desenvolvida.
*/

// Questão 1 - Médias
function media(n1, n2) {
  return (n1 + n2) / 2;
}

console.log(media(4, 6));
console.log(media(10, 20));
console.log(media(3, 8));


//Questão 2 - Condicionais

function verificarNumero(num) {
  if (num > 0) {
    return "positivo.";
  }
  else if (num < 0) {
    return "negativo.";
  }
  else {
    return "zero.";
  }
}
console.log(verificarNumero(5));
console.log(verificarNumero(-3));
console.log(verificarNumero(0));


//Questão 3 - Contar até n
function contarAte(n) {
  let resultado = [];
  for (let i = 1; i <= n; i++) {
    resultado.push(i);
  }
  return resultado;
}
console.log(contarAte(5));
console.log(contarAte(3));
console.log(contarAte(1));

// Questão 4 - Contar números pares até n
function contarPares(n) {
  let resultado = [];
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      resultado.push(i);
    }
  }
  return resultado;
}
console.log(contarPares(10));
console.log(contarPares(7));
console.log(contarPares(1));
console.log(contarPares(2));

//Questão 5 - Comparar maior número
function maiorNumero(a) {
  let maior = a[0];
  for (let i = 1; i < a.length; i++) {
    if (a[i] > maior) {
      maior = a[i];
    }
  }
  return maior;
}
console.log(maiorNumero([3, 7, 1, 9, 4]));
console.log(maiorNumero([10, 2, 30, 4]));
console.log(maiorNumero([-5, -2, -8]));
console.log(maiorNumero([42]));

// Questão 6 - Filtar maiores números num array
function filtrarNumero(arr, n) {
  let resultado = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > n) {
      resultado.push(arr[i]);
    }
  }
  return resultado;
}
console.log(filtrarNumero([1, 5, 10, 3, 8], 4));
console.log(filtrarNumero([1, 2, 3], 10));
console.log(filtrarNumero([-5, 0, 5, 10], 0));
console.log(filtrarNumero([100, 200, 300], 150));