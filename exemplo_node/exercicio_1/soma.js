var soma = function soma(a, b, c) {
     if (a+b<c)
         return "Soma de A + B é menor que C";
     else if(a+b>c)
         return "Soma de A + B é maior que C";
     else if(c)
         return "Soma de A + B é igual valor de C";
                                                                                                                                                               return "Valor C inválido";
    return a + b + c;
}

//DECLARANDO A FUNÇÃO COMO PÚBLICA
module.exports = soma;