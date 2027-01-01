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
const elementoVentoDirecao = document.getElementById('vento-direcao');
const elementoSol = document.getElementById('sol');
const elementoPressao = document.getElementById('pressao');
let veioDoIp = false;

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
}

function chegou(graus) {
    return graus.json();
}

// Função para exibir a cidade atual
function mostralocal(dadoslocal) {
    if (veioDoIp) {
        elementoCidade.textContent = dadoslocal?.locality || dadoslocal?.city || 'Localização atual';
        return;
    }
    const admin = dadoslocal?.localityInfo?.administrative;
    const ultimo = Array.isArray(admin) && admin.length ? admin[admin.length - 1]?.name : null;
    elementoCidade.textContent = ultimo || dadoslocal?.city || dadoslocal?.locality || 'Localização atual';
}

// Exibir tela de detalhes
elementoPrevButton.addEventListener('click', function () {
    elementoTelaPrevisao.classList.remove('oculta');
    elementoTelaPrincipal.classList.add('oculta');
});

// Voltar para tela principal
elementoVoltarButton.addEventListener('click', function () {
    elementoTelaPrevisao.classList.add('oculta');
    elementoTelaPrincipal.classList.remove('oculta');
});

function erroLocalizacao(error) {
    elementoCidade.textContent = 'Buscar localização';
    const urlIp = 'https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=pt';
    fetch(urlIp).then(chegou).then(mostraPeloIp);
}

function mostraPeloIp(dadosIp) {
    veioDoIp = true;
    const localIp = {
        coords: {
            longitude: dadosIp.longitude,
            latitude: dadosIp.latitude
        }
    };
    localizacao(localIp);
}

// Função para exibir os dados de previsão do tempo
function mostratempo(dadostempo) {
    // Temperatura do dia atual
    const temperaturaAtual = dadostempo.current.temperature_2m;
    elementoTemperatura.textContent = Math.round(temperaturaAtual) + '°';

    // Máxima e mínima do dia atual
    const maximaHoje = dadostempo.daily.temperature_2m_max[0];
    const minimaHoje = dadostempo.daily.temperature_2m_min[0];
    elementoMaxMin.textContent = 'Máx. ' + Math.round(maximaHoje) + '°' + ' / ' + 'Mín. ' + Math.round(minimaHoje) + '°';

    // Condição do tempo
    const condicao = dadostempo.current.weather_code;
    const ehDia = dadostempo.current.is_day;
    elementoCondicao.textContent = condicao;
    if (0 === condicao || 1 === condicao) {
        elementoCondicao.textContent = 'Céu limpo';
        if (elementoIcone) elementoIcone.textContent = 1 === ehDia ? '☀️' : '🌙';
    } else if (2 === condicao || 3 === condicao) {
        elementoCondicao.textContent = 'Nublado';
        if (elementoIcone) elementoIcone.textContent = '☁️';
    } else if (45 === condicao || 48 === condicao) {
        elementoCondicao.textContent = 'Neblina';
        if (elementoIcone) elementoIcone.textContent = '🌫️';
    } else if (51 === condicao || 56 === condicao || 53 === condicao || 55 === condicao || 57 === condicao) {
        elementoCondicao.textContent = 'Chuva';
        if (elementoIcone) elementoIcone.textContent = '🌧️';
    } else if (61 === condicao || 66 === condicao || 80 === condicao) {
        elementoCondicao.textContent = 'Chuva leve';
        if (elementoIcone) elementoIcone.textContent = '🌦️';
    } else if (63 === condicao || 81 === condicao) {
        elementoCondicao.textContent = 'Chuva moderada';
        if (elementoIcone) elementoIcone.textContent = '🌧️';
    } else if (65 === condicao || 67 === condicao || 82 === condicao) {
        elementoCondicao.textContent = 'Chuva forte';
        if (elementoIcone) elementoIcone.textContent = '⛈️';
    } else if (71 === condicao || 85 === condicao) {
        elementoCondicao.textContent = 'Neve leve';
        if (elementoIcone) elementoIcone.textContent = '❄️';
    } else if (73 === condicao || 77 === condicao) {
        elementoCondicao.textContent = 'Neve moderada';
        if (elementoIcone) elementoIcone.textContent = '🌨️';
    } else if (75 === condicao || 86 === condicao) {
        elementoCondicao.textContent = 'Neve forte';
        if (elementoIcone) elementoIcone.textContent = '❄️';
    } else if (95 === condicao || 97 === condicao) {
        elementoCondicao.textContent = 'Tempestade';
        if (elementoIcone) elementoIcone.textContent = '⛈️';
    } else if (96 === condicao || 99 === condicao) {
        elementoCondicao.textContent = 'Tempestade com granizo';
        if (elementoIcone) elementoIcone.textContent = '⛈️';
    }

    // PREVISÃO 5 DIAS
    const previsao = document.querySelectorAll('.dias');
    const detalheNome = document.querySelectorAll('.detalhe-nome');
    const preMax = document.querySelectorAll('.premax');
    const detalheMax = document.querySelectorAll('.detalhe-max');
    const preMin = document.querySelectorAll('.premin');
    const detalheMin = document.querySelectorAll('.detalhe-min');

    for (let i = 0; i <= 4; i++) {
        if (preMax[i]) preMax[i].textContent = Math.round(dadostempo.daily.temperature_2m_max[i]) + '°';
        if (preMin[i]) preMin[i].textContent = Math.round(dadostempo.daily.temperature_2m_min[i]) + '°';
        if (detalheMax[i]) detalheMax[i].textContent = Math.round(dadostempo.daily.temperature_2m_max[i]) + '°';
        if (detalheMin[i]) detalheMin[i].textContent = Math.round(dadostempo.daily.temperature_2m_min[i]) + '°';
    }
    for (let i = 2; i <= 4; i++) {
        const nomeDia = new Date(dadostempo.daily.time[i]).toLocaleDateString('pt-BR', { weekday: 'short', timeZone: 'UTC' });
        if (previsao[i]) previsao[i].textContent = nomeDia;
        if (detalheNome[i]) detalheNome[i].textContent = nomeDia;
    }

    const horaTexto = dadostempo.current.time;
    const horaAtual = Number(horaTexto.slice(11, 13));

    const lista = document.querySelector('.horas-lista');
    lista.innerHTML = '';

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

        let icone = '☁️';
        if (codigo === 0) icone = '☀️';
        else if (codigo <= 2) icone = '⛅';
        else if (codigo >= 95) icone = '⛈️';
        else if (codigo >= 51) icone = '🌧️';

        const y = altura(temps[n]);
        const antes = n > 0 ? (altura(temps[n - 1]) + y) / 2 : y;
        const depois = n < 23 ? (altura(temps[n + 1]) + y) / 2 : y;
        const ponto = n === 0 ? `<path class="ponto" d="M50 ${y} h0.01"/>` : '';

        lista.innerHTML += `
 <div class="horas-item">
 <p class="hora-nome">${n === 0 ? 'Agora' : hora}</p>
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
    if (uvHoje <= 2) elementoUv.textContent = 'Fraco';
    else if (uvHoje <= 5) elementoUv.textContent = 'Moderado';
    else elementoUv.textContent = 'Forte';

    elementoUmidade.textContent = dadostempo.current.relative_humidity_2m + '%';
    elementoSensacao.textContent = Math.round(dadostempo.current.apparent_temperature) + '°';
    elementoVento.textContent = Math.round(dadostempo.current.wind_speed_10m) + ' km/h';

    const direcaoGraus = dadostempo.current.wind_direction_10m;
    if (direcaoGraus <= 22.5) elementoVentoDirecao.textContent = 'Norte';
    else if (direcaoGraus <= 67.5) elementoVentoDirecao.textContent = 'Nordeste';
    else if (direcaoGraus <= 112.5) elementoVentoDirecao.textContent = 'Leste';
    else if (direcaoGraus <= 157.5) elementoVentoDirecao.textContent = 'Sudeste';
    else if (direcaoGraus <= 202.5) elementoVentoDirecao.textContent = 'Sul';
    else if (direcaoGraus <= 247.5) elementoVentoDirecao.textContent = 'Sudoeste';
    else if (direcaoGraus <= 292.5) elementoVentoDirecao.textContent = 'Oeste';
    else if (direcaoGraus <= 337.5) elementoVentoDirecao.textContent = 'Noroeste';
    else elementoVentoDirecao.textContent = 'Norte';

    elementoPressao.textContent = Math.round(dadostempo.current.pressure_msl) + ' hPa';
    elementoSol.textContent = dadostempo.daily.sunrise[0].slice(11);

    atualizarFundoClima(ehDia, condicao, horaAtual, dadostempo.current.cloud_cover);
}

navigator.geolocation.getCurrentPosition(localizacao, erroLocalizacao);

// =========================================================
// CONTROLE DOS TEMAS DE CLIMA + CHUVA + TEMPESTADE
// =========================================================
const climaBg = document.getElementById('clima-bg');
const climaFoto = document.getElementById('clima-foto');
const nuvensReais = document.getElementById('nuvens-reais');
const canvasChuva = document.getElementById('chuva-canvas');
const ctxChuva = canvasChuva.getContext('2d');

const FOTOS_CLIMA = {
    sol: 'imagem/dia/ceu-limpo.jpeg',
    noite: 'imagem/noite/ceu-limpo-noite.jpeg'
};

let gotas = [];
let qtdGotasAtual = 0;
let modoTempestade = false;
let flashOpacidade = 0;
let proximoRaio = Date.now() + 1400;
let raioAtual = null;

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

function gerarRaio() {
    const xInicio = Math.random() * canvasChuva.width * 0.7 + canvasChuva.width * 0.15;
    const pontos = [{ x: xInicio, y: 0 }];
    let x = xInicio;
    let y = 0;

    while (y < canvasChuva.height * 0.65) {
        x += (Math.random() - 0.5) * 45;
        y += Math.random() * 35 + 20;
        pontos.push({ x, y });
    }
    return pontos;
}

function animarChuva() {
    ctxChuva.clearRect(0, 0, canvasChuva.width, canvasChuva.height);

    // Clarão e relâmpago no modo tempestade
    if (modoTempestade) {
        if (Date.now() > proximoRaio) {
            flashOpacidade = 0.58;
            raioAtual = gerarRaio();
            proximoRaio = Date.now() + Math.random() * 3200 + 1400;
        }

        if (flashOpacidade > 0.01) {
            ctxChuva.fillStyle = `rgba(210, 228, 255, ${flashOpacidade})`;
            ctxChuva.fillRect(0, 0, canvasChuva.width, canvasChuva.height);
            flashOpacidade *= 0.86;
        }

        if (raioAtual && flashOpacidade > 0.18) {
            ctxChuva.beginPath();
            ctxChuva.moveTo(raioAtual[0].x, raioAtual[0].y);
            for (let i = 1; i < raioAtual.length; i++) {
                ctxChuva.lineTo(raioAtual[i].x, raioAtual[i].y);
            }
            ctxChuva.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, flashOpacidade * 1.4)})`;
            ctxChuva.lineWidth = 2.5;
            ctxChuva.shadowColor = '#a8d1ff';
            ctxChuva.shadowBlur = 18;
            ctxChuva.stroke();
            ctxChuva.shadowBlur = 0;
        }
    } else {
        flashOpacidade = 0;
        raioAtual = null;
    }

    // Gotas de chuva
    if (qtdGotasAtual > 0) {
        for (let g of gotas) {
            ctxChuva.beginPath();
            ctxChuva.strokeStyle = `rgba(215, 230, 255, ${g.opacity})`;
            ctxChuva.lineWidth = modoTempestade ? 1.4 : 1.1;
            ctxChuva.lineCap = 'round';
            ctxChuva.moveTo(g.x, g.y);
            ctxChuva.lineTo(g.x - (modoTempestade ? 2.2 : 0.8), g.y + g.length);
            ctxChuva.stroke();

            g.x -= modoTempestade ? 2.2 : 0.8;
            g.y += modoTempestade ? g.speed * 1.35 : g.speed;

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
    const ehTempestade = [95, 96, 97, 99].includes(codigoClima);
    const estaChovendo = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 97, 99].includes(codigoClima);
    const chuvaForte = [65, 67, 82, 95, 96, 97, 99].includes(codigoClima);
    const muitoNublado = [3, 45, 48].includes(codigoClima);

    const ehEntardecer = ehDia === 1 && (horaAtual >= 17 && horaAtual <= 19);
    const ehNoite = ehDia === 0 || horaAtual >= 20 || horaAtual <= 4;

    modoTempestade = ehTempestade;

    climaBg.classList.remove(
        'tema-dia',
        'tema-entardecer',
        'tema-noite',
        'tema-chuva',
        'tema-nublado-dia',
        'tema-tempestade'
    );

    if (ehTempestade) {
        climaBg.classList.add('tema-tempestade');
        climaFoto.style.backgroundImage = `url("${FOTOS_CLIMA.noite}")`;
    } else if (estaChovendo) {
        climaBg.classList.add('tema-chuva');
        climaFoto.style.backgroundImage = `url("${FOTOS_CLIMA.noite}")`;
    } else if (ehNoite) {
        climaBg.classList.add('tema-noite');
        climaFoto.style.backgroundImage = `url("${FOTOS_CLIMA.noite}")`;
    } else if (muitoNublado) {
        climaBg.classList.add('tema-nublado-dia');
        climaFoto.style.backgroundImage = `url("${FOTOS_CLIMA.sol}")`;
    } else if (ehEntardecer) {
        climaBg.classList.add('tema-entardecer');
        climaFoto.style.backgroundImage = `url("${FOTOS_CLIMA.sol}")`;
    } else {
        climaBg.classList.add('tema-dia');
        climaFoto.style.backgroundImage = `url("${FOTOS_CLIMA.sol}")`;
    }

    if (nuvensReais) {
        if (ehTempestade) {
            nuvensReais.style.opacity = '0.88';
        } else if (estaChovendo) {
            nuvensReais.style.opacity = '0.75';
        } else {
            const forca = ehNoite ? 0.2 : 0.3;
            nuvensReais.style.opacity = 0.05 + (nebulosidade / 100) * forca;
        }
    }

    if (chuvaForte) {
        configurarGotas(220);
    } else if (estaChovendo) {
        configurarGotas(75);
    } else {
        configurarGotas(0);
    }
}

// Helper só para gravar os cortes no console sem mexer na API
window.cena = function (temp, maxMin, condicao, ehDia, codigo, hora, nuvens) {
    elementoTemperatura.textContent = temp;
    elementoMaxMin.textContent = maxMin;
    elementoCondicao.textContent = condicao;
    atualizarFundoClima(ehDia, codigo, hora, nuvens);
};