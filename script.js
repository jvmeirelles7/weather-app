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
let veioDoIp = false



// Função para obter a localização do usuário e buscar os dados de previsão do tempo
function localizacao(loc) {
    const latitude = loc.coords.latitude;
    const longitude = loc.coords.longitude;
    const temp = 'https://api.open-meteo.com/v1/forecast?latitude='
        + latitude + '&longitude=' + longitude
        + '&daily=temperature_2m_max,temperature_2m_min,uv_index_max,uv_index_clear_sky_max,apparent_temperature_min,apparent_temperature_max,sunset,sunrise,daylight_duration,sunshine_duration&current=weather_code,is_day,temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,wind_direction_10m,pressure_msl,cloud_cover&hourly=temperature_2m,weather_code,wind_speed_10m&timezone=auto';
    fetch(temp).then(chegou).then(mostratempo);

    const local = 'https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + latitude + '&longitude=' + longitude + '&localityLanguage=pt';

    fetch(local).then(chegou).then(mostralocal);
};

function chegou(graus) {
    return (graus.json());
};
// Função para exibir a cidade atual
function mostralocal(dadoslocal) {

    if (veioDoIp == true) {
        elementoCidade.textContent = dadoslocal.locality;
    } else {
        const cidadeaAtual = dadoslocal.localityInfo.administrative
        const localAtual = cidadeaAtual[cidadeaAtual.length - 1].name;
        elementoCidade.textContent = localAtual;

    }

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

function erroLocalizacao(error) {
    elementoCidade.textContent = "Buscar localização"
    const urlIp
        = 'https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=pt'
    fetch(urlIp).then(chegou).then(mostraPeloIp);

};

function mostraPeloIp(dadosIp) {
    veioDoIp = true
    const localIp = {
        coords: {
            longitude: dadosIp.longitude,
            latitude: dadosIp.latitude
        }
    }
    localizacao(localIp)

}




// Função para exibir os dados de previsão do tempo
function mostratempo(dadostempo) {

    // temperatura do dia atual
    const temperaturaAtual = dadostempo.current.temperature_2m;
    elementoTemperatura.textContent = Math.round(temperaturaAtual) + '°';

    // maxima e minima do dia atual
    const maximaHoje = dadostempo.daily.temperature_2m_max[0];
    const minimaHoje = dadostempo.daily.temperature_2m_min[0];
    elementoMaxMin.textContent = 'Máx. ' + Math.round(maximaHoje) + '°' + ' / ' + 'Mín. ' + Math.round(minimaHoje) + '°';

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


    for (let i = 0; i <= 4; i++) {
        preMax[i].textContent = Math.round(dadostempo.daily.temperature_2m_max[i]) + '°';
        preMin[i].textContent = Math.round(dadostempo.daily.temperature_2m_min[i]) + '°';


        detalheMax[i].textContent = Math.round(dadostempo.daily.temperature_2m_max[i]) + '°';
        detalheMin[i].textContent = Math.round(dadostempo.daily.temperature_2m_min[i]) + '°';
    } for (let i = 2; i <= 4; i++) {
        const nomeDia = new Date(dadostempo.daily.time[i]).toLocaleDateString('pt-BR', { weekday: 'short', timeZone: "UTC" });

        previsao[i].textContent = nomeDia
        detalheNome[i].textContent = nomeDia
    }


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
<path d="M0 ${antes} L50 ${y} L100 ${depois}" style="fill:none; stroke:#ff7a45; stroke-width:2px" vector-effect="non-scaling-stroke"/>
 ${ponto}
 </svg>
 <p class="hora-temp">${temp}°</p>
 <span class="hora-icone">${icone}</span>
 <p class="hora-vento">${vento} km/h</p>
 </div>`;
    }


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


    atualizarFundoClima(ehDia, condicao, horaAtual, dadostempo.current.cloud_cover);


};

navigator.geolocation.getCurrentPosition(localizacao, erroLocalizacao);




// =========================================================
// CONTROLE DOS TEMAS DE CLIMA + CHUVA ANIMADA
// =========================================================
const climaBg = document.getElementById('clima-bg');
const climaFoto = document.getElementById('clima-foto');
const nuvensReais = document.getElementById('nuvens-reais');
const canvasChuva = document.getElementById('chuva-canvas');
const ctxChuva = canvasChuva.getContext('2d');

// Suas imagens locais
const FOTOS_CLIMA = {
    sol: 'imagem/dia/ceu-limpo.jpeg',        // Confira se o arquivo na pasta é .jpeg ou .png
    noite: 'imagem/noite/ceu-limpo-noite.jpeg'
};

let gotas = [];
let qtdGotasAtual = 0;

function redimensionarChuva() {
    canvasChuva.width = window.innerWidth;
    canvasChuva.height = window.innerHeight;
}
window.addEventListener('resize', redimensionarChuva);
redimensionarChuva();

function configurarGotas(quantidade) {
    qtdGotasAtual = quantidade;
    gotas = [];
    for (let i = 0; i < quantidade; i++) {
        gotas.push({
            x: Math.random() * canvasChuva.width,
            y: Math.random() * canvasChuva.height,
            length: Math.random() * 14 + 12,
            speed: Math.random() * 6 + 9,
            opacity: Math.random() * 0.28 + 0.12
        });
    }
}

function animarChuva() {
    ctxChuva.clearRect(0, 0, canvasChuva.width, canvasChuva.height);
    if (qtdGotasAtual > 0) {
        for (let g of gotas) {
            ctxChuva.beginPath();
            ctxChuva.strokeStyle = `rgba(215, 230, 255, ${g.opacity})`;
            ctxChuva.lineWidth = 1.1;
            ctxChuva.lineCap = 'round';
            ctxChuva.moveTo(g.x, g.y);
            ctxChuva.lineTo(g.x - 0.8, g.y + g.length);
            ctxChuva.stroke();

            g.x -= 0.8;
            g.y += g.speed;

            if (g.y > canvasChuva.height) {
                g.y = -g.length;
                g.x = Math.random() * canvasChuva.width;
            }
        }
    }
    requestAnimationFrame(animarChuva);
}
animarChuva();

function atualizarFundoClima(ehDia, codigoClima, horaAtual, nebulosidade) {
    const estaChovendo = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 97, 99].includes(codigoClima);
    const chuvaForte = [65, 67, 82, 95, 96, 97, 99].includes(codigoClima);
    const muitoNublado = [3, 45, 48].includes(codigoClima);

    // Horários: Fim de tarde (17h às 19h) | Noite (20h às 04h ou ehDia === 0)
    const ehEntardecer = ehDia === 1 && (horaAtual >= 17 && horaAtual <= 19);
    const ehNoite = ehDia === 0 || horaAtual >= 20 || horaAtual <= 4;

    // Limpa temas anteriores
    climaBg.classList.remove('tema-dia', 'tema-entardecer', 'tema-noite', 'tema-chuva', 'tema-nublado-dia');

    if (estaChovendo) {
        // TEMA 4: Chuva ou tempestade
        climaBg.classList.add('tema-chuva');
        climaFoto.style.backgroundImage = `url("${FOTOS_CLIMA.noite}")`;
    } else if (ehNoite) {
        // TEMA 3: Noite
        climaBg.classList.add('tema-noite');
        climaFoto.style.backgroundImage = `url("${FOTOS_CLIMA.noite}")`;
    } else if (muitoNublado) {
        // TEMA 5: Dia nublado
        climaBg.classList.add('tema-nublado-dia');
        climaFoto.style.backgroundImage = `url("${FOTOS_CLIMA.sol}")`;
    } else if (ehEntardecer) {
        // TEMA 2: Fim de tarde
        climaBg.classList.add('tema-entardecer');
        climaFoto.style.backgroundImage = `url("${FOTOS_CLIMA.sol}")`;
    } else {
        // TEMA 1: Dia com sol
        climaBg.classList.add('tema-dia');
        climaFoto.style.backgroundImage = `url("${FOTOS_CLIMA.sol}")`;
    }

    // A força das nuvens acompanha a quantidade real no céu (0 a 100%)
    if (estaChovendo) {
        nuvensReais.style.opacity = '0.75';
    } else {
        const forca = ehNoite ? 0.2 : 0.3;
        nuvensReais.style.opacity = 0.05 + (nebulosidade / 100) * forca;
    }

    // Controle das gotas de chuva
    if (chuvaForte) {
        configurarGotas(220);
    } else if (estaChovendo) {
        configurarGotas(75);
    } else {
        configurarGotas(0);
    }
}