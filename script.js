const elementoCidade = document.getElementById('cidade');
const elementoTemperatura = document.getElementById('temperatura');
const elementoMaxMin = document.getElementById('max-min');
const elementoCondicao = document.getElementById('condicao');
const elementoIcone = document.querySelector('.icone');
const elementoPrevButton = document.getElementById('prev-button');
const elementoVoltarButton = document.getElementById('voltar-button');
const elementoTelaPrevisao = document.getElementById('tela-previ');
const elementoTelaPrincipal = document.getElementById('tela-principal');
const elementoUv = document.getElementById('uv');
const elementoUmidade = document.getElementById('umidade');
const elementoSensacao = document.getElementById('sensacao');
const elementoVento = document.getElementById('vento');
const elementoVentoDirecao = document.getElementById('vento-direcao')
const elementoSol = document.getElementById('sol');
const elementoPressao = document.getElementById('pressao');



// Função para obter a localização do usuário e buscar os dados de previsão do tempo
function localizacao(loc) {
    const latitude = loc.coords.latitude;
    const longitude = loc.coords.longitude;
    const temp = 'https://api.open-meteo.com/v1/forecast?latitude='
        + latitude + '&longitude=' + longitude
        + '&daily=temperature_2m_max,temperature_2m_min,uv_index_max,uv_index_clear_sky_max,apparent_temperature_min,apparent_temperature_max,sunset,sunrise,daylight_duration,sunshine_duration&current=weather_code,is_day,temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,wind_direction_10m,pressure_msl&hourly=temperature_2m,weather_code,wind_speed_10m&timezone=auto';
    fetch(temp).then(chegou).then(mostratempo);

    const local = 'https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + latitude + '&longitude=' + longitude + '&localityLanguage=pt';

    fetch(local).then(chegou).then(mostralocal);
};

function chegou(graus) {
    return (graus.json());
};
// Função para exibir a cidade atual
function mostralocal(dadoslocal) {
    const cidadeaAtual = dadoslocal.localityInfo.administrative
    const localAtual = cidadeaAtual[cidadeaAtual.length - 1].name;
    elementoCidade.textContent = localAtual;
};

// exibir
elementoPrevButton.addEventListener('click', function () {
    elementoTelaPrevisao.classList.remove('oculta');
    elementoTelaPrincipal.classList.add('oculta');
});

// voltar
elementoVoltarButton.addEventListener('click', function () {
    elementoTelaPrevisao.classList.add('oculta');
    elementoTelaPrincipal.classList.remove('oculta');
});


// Função para exibir os dados de previsão do tempo
function mostratempo(dadostempo) {

    // temperatura do dia atual
    const temperaturaAtual = dadostempo.current.temperature_2m;
    elementoTemperatura.textContent = Math.round(temperaturaAtual) + '°';

    // maxima e minima do dia atual
    const maximaHoje = dadostempo.daily.temperature_2m_max[0];
    const minimaHoje = dadostempo.daily.temperature_2m_min[0];
    elementoMaxMin.textContent = 'Max. ' + Math.round(maximaHoje) + '°' + ' / ' + ' Min. ' + Math.round(minimaHoje) + '°';

    // Codicao do tempo
    const condicao = dadostempo.current.weather_code;
    const ehDia = dadostempo.current.is_day;
    elementoCondicao.textContent = condicao;
    if (0 === condicao || 1 === condicao) {
        elementoCondicao.textContent = 'Céu limpo'
        if (1 === ehDia) {
            elementoIcone.textContent = '☀️'
        } else {
            elementoIcone.textContent = '🌙'
        }
    }
    else if (2 === condicao || 3 === condicao) {
        elementoCondicao.textContent = 'Nublado'
        elementoIcone.textContent = '☁️'
    }
    else if (45 === condicao || 48 === condicao) {
        elementoCondicao.textContent = 'Neblina'
        elementoIcone.textContent = '🌫️'
    }
    else if (51 === condicao || 56 === condicao || 53 === condicao || 55 === condicao || 57 === condicao) {
        elementoCondicao.textContent = 'Chuva'
        elementoIcone.textContent = '🌧️'
    }
    else if (61 === condicao || 66 === condicao || 80 === condicao) {
        elementoCondicao.textContent = 'Chuva leve'
        elementoIcone.textContent = '🌦️'
    }
    else if (63 === condicao || 81 === condicao) {
        elementoCondicao.textContent = 'Chuva moderada'
        elementoIcone.textContent = '🌧️'
    }
    else if (65 === condicao || 67 === condicao || 82 === condicao) {
        elementoCondicao.textContent = 'Chuva forte'
        elementoIcone.textContent = '⛈️'
    }
    else if (71 === condicao || 85 === condicao) {
        elementoCondicao.textContent = 'Neve leve'
        elementoIcone.textContent = '❄️'
    }
    else if (73 === condicao || 77 === condicao) {
        elementoCondicao.textContent = 'Neve moderada'
        elementoIcone.textContent = '🌨️'
    }
    else if (75 === condicao || 86 === condicao) {
        elementoCondicao.textContent = 'Neve forte'
        elementoIcone.textContent = '❄️'
    }
    else if (95 === condicao || 97 === condicao) {
        elementoCondicao.textContent = 'Tempestade'
        elementoIcone.textContent = '⛈️'
    }
    else if (96 === condicao || 99 === condicao) {
        elementoCondicao.textContent = 'Tempestade com granizo'
        elementoIcone.textContent = '⛈️'
    };


    // PREVISAO 5 DIAS
    const previsao = document.querySelectorAll('.dias');
    const detalheNome = document.querySelectorAll('.detalhe-nome');
    const preMax = document.querySelectorAll('.premax');
    const detalheMax = document.querySelectorAll('.detalhe-max');
    const preMin = document.querySelectorAll('.premin');
    const detalheMin = document.querySelectorAll('.detalhe-min');

    preMax[0].textContent = Math.round(dadostempo.daily.temperature_2m_max[0]) + '°';
    preMin[0].textContent = Math.round(dadostempo.daily.temperature_2m_min[0]) + '°';
    detalheMax[0].textContent = Math.round(dadostempo.daily.temperature_2m_max[0]) + '°';
    detalheMin[0].textContent = Math.round(dadostempo.daily.temperature_2m_min[0]) + '°';

    preMax[1].textContent = Math.round(dadostempo.daily.temperature_2m_max[1]) + '°';
    preMin[1].textContent = Math.round(dadostempo.daily.temperature_2m_min[1]) + '°';
    detalheMax[1].textContent = Math.round(dadostempo.daily.temperature_2m_max[1]) + '°';
    detalheMin[1].textContent = Math.round(dadostempo.daily.temperature_2m_min[1]) + '°';

    preMax[2].textContent = Math.round(dadostempo.daily.temperature_2m_max[2]) + '°';
    preMin[2].textContent = Math.round(dadostempo.daily.temperature_2m_min[2]) + '°';
    detalheMax[2].textContent = Math.round(dadostempo.daily.temperature_2m_max[2]) + '°';
    detalheMin[2].textContent = Math.round(dadostempo.daily.temperature_2m_min[2]) + '°';

    preMax[3].textContent = Math.round(dadostempo.daily.temperature_2m_max[3]) + '°';
    preMin[3].textContent = Math.round(dadostempo.daily.temperature_2m_min[3]) + '°';
    detalheMax[3].textContent = Math.round(dadostempo.daily.temperature_2m_max[3]) + '°';
    detalheMin[3].textContent = Math.round(dadostempo.daily.temperature_2m_min[3]) + '°';

    preMax[4].textContent = Math.round(dadostempo.daily.temperature_2m_max[4]) + '°';
    preMin[4].textContent = Math.round(dadostempo.daily.temperature_2m_min[4]) + '°';
    detalheMax[4].textContent = Math.round(dadostempo.daily.temperature_2m_max[4]) + '°';
    detalheMin[4].textContent = Math.round(dadostempo.daily.temperature_2m_min[4]) + '°';
    console.log(dadostempo.daily);


    previsao[2].textContent = new Date(dadostempo.daily.time[2]).toLocaleDateString('pt-BR', { weekday: 'short', timeZone: "UTC" });
    previsao[3].textContent = new Date(dadostempo.daily.time[3]).toLocaleDateString('pt-BR', { weekday: 'short', timeZone: "UTC" });
    previsao[4].textContent = new Date(dadostempo.daily.time[4]).toLocaleDateString('pt-BR', { weekday: 'short', timeZone: "UTC" });

    detalheNome[2].textContent = new Date(dadostempo.daily.time[2]).toLocaleDateString('pt-BR', { weekday: 'short', timeZone: "UTC" });
    detalheNome[3].textContent = new Date(dadostempo.daily.time[3]).toLocaleDateString('pt-BR', { weekday: 'short', timeZone: "UTC" });
    detalheNome[4].textContent = new Date(dadostempo.daily.time[4]).toLocaleDateString('pt-BR', { weekday: 'short', timeZone: "UTC" });





    const horaTexto = dadostempo.current.time;
    const horaAtual = Number(horaTexto.slice(11, 13));

    const lista = document.querySelector(".horas-lista");
    lista.innerHTML = "";

    const temps = dadostempo.hourly.temperature_2m.slice(horaAtual, horaAtual + 24);
    const max = Math.max(...temps);
    const min = Math.min(...temps);
    const altura = t => 35 - (t - min) / (max - min || 1) * 30;

    for (let i = horaAtual; i < horaAtual + 24; i++) {
        const n = i - horaAtual;
        const hora = dadostempo.hourly.time[i].slice(11);
        const temp = Math.round(temps[n]);
        const codigo = dadostempo.hourly.weather_code[i];
        const vento = Math.round(dadostempo.hourly.wind_speed_10m[i]);

        let icone = "☁️";
        if (codigo === 0) icone = "☀️";
        else if (codigo <= 2) icone = "⛅";
        else if (codigo >= 95) icone = "⛈️";
        else if (codigo >= 51) icone = "🌧️";

        const y = altura(temps[n]);
        const antes = n > 0 ? (altura(temps[n - 1]) + y) / 2 : y;
        const depois = n < 23 ? (altura(temps[n + 1]) + y) / 2 : y;
        const ponto = n === 0 ? `<path class="ponto" d="M50 ${y} h0.01"/>` : "";

        lista.innerHTML += `
 <div class="horas-item">
 <p class="hora-nome">${n === 0 ? "Agora" : hora}</p>
 <svg class="hora-linha" viewBox="0 0 100 40" preserveAspectRatio="none">
<path d="M0 ${antes} L50 ${y} L100 ${depois}" style="fill:none; stroke:hashtag#ff7a45; stroke-width:2px" vector-effect="non-scaling-stroke"/>
 ${ponto}
 </svg>
 <p class="hora-temp">${temp}°</p>
 <span class="hora-icone">${icone}</span>
 <p class="hora-vento">${vento} km/h</p>
 </div>`;
    }


    console.log(horaAtual)

    // CARD FINAL
    const uvHoje = Math.round(dadostempo.daily.uv_index_max[0]);


    if (0 == uvHoje || 1 == uvHoje || 2 == uvHoje) {
        elementoUv.textContent = 'Fraco'
    }
    else if (3 == uvHoje || 4 == uvHoje || 5 == uvHoje) {
        elementoUv.textContent = 'Moderado'
    }
    else {
        elementoUv.textContent = 'Forte'
    }


    const umidadeAtual = dadostempo.current.relative_humidity_2m;
    elementoUmidade.textContent = umidadeAtual + '%'

    const sensacaoAtual = dadostempo.current.apparent_temperature;
    elementoSensacao.textContent = Math.round(sensacaoAtual) + '°'

    const ventoAtual = dadostempo.current.wind_speed_10m;
    elementoVento.textContent = Math.round(ventoAtual) + ' km/h'

    const direcaoGraus = dadostempo.current.wind_direction_10m;
    elementoVentoDirecao.textContent = direcaoGraus
    if (direcaoGraus <= 22.5) {
        elementoVentoDirecao.textContent = 'Norte'
    }
    else if (direcaoGraus <= 67.5) {
        elementoVentoDirecao.textContent = 'Nordeste'
    }
    else if (direcaoGraus <= 112.5) {
        elementoVentoDirecao.textContent = 'Leste'
    }
    else if (direcaoGraus <= 157.5) {
        elementoVentoDirecao.textContent = 'Sudeste'
    }
    else if (direcaoGraus <= 202.5) {
        elementoVentoDirecao.textContent = 'Sul'
    }
    else if (direcaoGraus <= 247.5) {
        elementoVentoDirecao.textContent = 'Sudoeste'
    }
    else if (direcaoGraus <= 292.5) {
        elementoVentoDirecao.textContent = 'Oeste'
    }
    else if (direcaoGraus <= 337.5) {
        elementoVentoDirecao.textContent = 'Noroeste'
    }
    else {
        elementoVentoDirecao.textContent = 'Norte'
    }


    const pressaoAtual = dadostempo.current.pressure_msl;
    elementoPressao.textContent = Math.round(pressaoAtual) + ' hPa'

    const nascerHoje = dadostempo.daily.sunrise[0];
    elementoSol.textContent = (nascerHoje.slice(11))


};

navigator.geolocation.getCurrentPosition(localizacao);