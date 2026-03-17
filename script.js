async function buscarTempo() {

const nomeCidade = document.getElementById("cidade").value;

const chave = "f1f3c2e3cc86f6677549bcf607271dbe";


const url =
`https://api.openweathermap.org/data/2.5/weather?q=${nomeCidade}&appid=${chave}&units=metric&lang=pt_br`;
try {
    

const resposta = await fetch(url);
const dados = await resposta.json();

if (dados.cod === 200) {
document.getElementById("resultado").innerHTML =
"Município: " + dados.name + "<br>" +
"Temperatura: " + dados.main.temp + "°C <br>" +
"Céu: " + dados.weather[0].description + "<br>" +
"Umidade: " + dados.main.humidity;
} else {
document.getElementById("resultado").innerHTML = "Cidade não encontrada, Verifique se digitou corretamente.";
}

} catch (error) {
    document.getElementById("resultado").innerHTML = "Erro, Contatar o Suporte ou tente mais tarde.";
}
}