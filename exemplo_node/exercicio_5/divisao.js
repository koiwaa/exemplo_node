    var divisao = function divisao(a) {
    if (a %  2 == 0){
       console.log("O número é par: "+a)
    return a + 5;
}
    else if(a % 2 != 0) 
        console.log("O número é ímpar: "+a)
    return a + 8;
}

module.exports = divisao;