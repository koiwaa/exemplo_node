    function imc(peso, altura) {
        let resultado = peso / (altura * altura)   
    
    if (resultado<18.5)
    return "Abaixo do peso: "+resultado.toFixed(2);

    else if(resultado>=18.5 && resultado<25) 
    return "Peso normal: "+resultado.toFixed(2);

    else if(resultado>=25 && resultado<30) 
    return "Acima do peso: "+resultado.toFixed(2);

    else 
        return "Obeso: "+resultado.toFixed(2);
}

module.exports = imc;