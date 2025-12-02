function calcularIMC() {

 // Dados de Entrada //
  let valorPeso = parseFloat(document.getElementById("peso").value.replace(",", "."));
  let valorAltura = parseFloat(document.getElementById("altura").value.replace(",", "."));
// Processamento //
  let valorIMC = valorPeso / (valorAltura * valorAltura);
  let imcArredondado = valorIMC.toFixed(2);
      
// Dados de Saída //
  document.getElementById("resultado").textContent = "Seu IMC é: " + imcArredondado;
    // Classificação //
    let classificacao = "";

      if (valorIMC < 18.5) {
        classificacao = "Abaixo do peso";
      }
      else if (valorIMC < 25) {
        classificacao = "Peso normal";
      }
      else if (valorIMC < 30) {
        classificacao = "Sobrepeso";
      }
      else if (valorIMC < 35) {
        classificacao = "Obesidade Grau I"
      }
      else if (valorIMC < 40) {
        classificacao = "Obesidade Grau II"
      }
      else {
        classificacao = "Obesidade Grau III (Grave)"
      }
      document.getElementById("classificacao").textContent = "Classificação: " + classificacao;
}
