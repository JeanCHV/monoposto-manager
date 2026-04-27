/* =============================================
   MONOPOSTO LIVERYS — script.js
   ============================================= */

// Colores oficiales por equipo
const TEAM_COLORS = {
    'Oracle Red Bull Racing':                          '#3671C6',
    'McLaren Formula 1 Team':                          '#FF8000',
    'McLaren Mastercard F1 Team':                      '#FF8000',
    'Scuderia Ferrari HP':                             '#E8002D',
    'Mercedes-AMG PETRONAS Formula One Team':          '#27F4D2',
    'Aston Martin Aramco Formula One Team':            '#229971',
    'BWT Alpine F1 Team':                              '#FF87BC',
    'BWT Alpine Formula 1 Team':                       '#FF87BC',
    'Williams Racing':                                 '#64C4FF',
    'Atlassian Williams Racing':                       '#64C4FF',
    'Kick Sauber F1 Team':                             '#52E252',
    'Stake F1 Team Kick Sauber':                       '#52E252',
    'Audi Revolut F1 Team':                            '#999999',
    'MoneyGram Haas F1 Team':                          '#B6BABD',
    'TGR Haas F1 Team':                                '#B6BABD',
    'Visa Cash App RB Formula One Team':               '#6692FF',
    'Visa Cash App Racing Bulls Formula One Team':     '#6692FF',
    'Cadillac Formula 1 Team':                         '#B0002E',
};

// Pilotos asociados a cada equipo por temporada
const DRIVERS = {
    2024: {
        'Oracle Red Bull Racing':                       ['Max Verstappen', 'Sergio Pérez'],
        'McLaren Formula 1 Team':                       ['Lando Norris', 'Oscar Piastri'],
        'Scuderia Ferrari HP':                          ['Charles Leclerc', 'Carlos Sainz Jr.'],
        'Mercedes-AMG PETRONAS Formula One Team':       ['Lewis Hamilton', 'George Russell'],
        'Aston Martin Aramco Formula One Team':         ['Fernando Alonso', 'Lance Stroll'],
        'BWT Alpine F1 Team':                           ['Pierre Gasly', 'Esteban Ocon'],
        'Williams Racing':                              ['Alexander Albon', 'Franco Colapinto'],
        'Kick Sauber F1 Team':                          ['Valtteri Bottas', 'Zhou Guanyu'],
        'MoneyGram Haas F1 Team':                       ['Nico Hülkenberg', 'Kevin Magnussen'],
        'Visa Cash App RB Formula One Team':            ['Yuki Tsunoda', 'Liam Lawson'],
    },
    2025: {
        'Oracle Red Bull Racing':                       ['Max Verstappen', 'Yuki Tsunoda'],
        'McLaren Formula 1 Team':                       ['Lando Norris', 'Oscar Piastri'],
        'Scuderia Ferrari HP':                          ['Charles Leclerc', 'Lewis Hamilton'],
        'Mercedes-AMG PETRONAS Formula One Team':       ['George Russell', 'Andrea Kimi Antonelli'],
        'Aston Martin Aramco Formula One Team':         ['Fernando Alonso', 'Lance Stroll'],
        'BWT Alpine Formula 1 Team':                    ['Pierre Gasly', 'Franco Colapinto'],
        'Atlassian Williams Racing':                    ['Alexander Albon', 'Carlos Sainz Jr.'],
        'Stake F1 Team Kick Sauber':                    ['Nico Hülkenberg', 'Gabriel Bortoleto'],
        'MoneyGram Haas F1 Team':                       ['Oliver Bearman', 'Esteban Ocon'],
        'Visa Cash App Racing Bulls Formula One Team':  ['Liam Lawson', 'Isack Hadjar'],
    },
    2026: {
        'Oracle Red Bull Racing':                       ['Max Verstappen', 'Isack Hadjar'],
        'McLaren Mastercard F1 Team':                   ['Lando Norris', 'Oscar Piastri'],
        'Scuderia Ferrari HP':                          ['Charles Leclerc', 'Lewis Hamilton'],
        'Mercedes-AMG PETRONAS Formula One Team':       ['George Russell', 'Andrea Kimi Antonelli'],
        'Aston Martin Aramco Formula One Team':         ['Fernando Alonso', 'Lance Stroll'],
        'BWT Alpine Formula 1 Team':                    ['Pierre Gasly', 'Franco Colapinto'],
        'Atlassian Williams Racing':                    ['Alexander Albon', 'Carlos Sainz Jr.'],
        'Audi Revolut F1 Team':                         ['Nico Hülkenberg', 'Gabriel Bortoleto'],
        'TGR Haas F1 Team':                             ['Esteban Ocon', 'Oliver Bearman'],
        'Visa Cash App Racing Bulls Formula One Team':  ['Liam Lawson', 'Arvid Lindblad'],
        'Cadillac Formula 1 Team':                      ['Sergio Pérez', 'Valtteri Bottas'],
    },
};

let temporadasData = null;

async function cargarDatos() {
    const res = await fetch('recursos/json/data.json');
    temporadasData = await res.json();
    mostrarLiverys('2024');
}

function getEquipos(year) {
    const t = temporadasData.temporadas.find(t => t.temporada === parseInt(year));
    return t ? t.equipos : [];
}

function initials(nombre) {
    return nombre.split(' ').slice(0, 2).map(w => w[0]).join('');
}

function mostrarLiverys(temporada) {
    const container = document.getElementById('liverys-container');
    const label     = document.getElementById('season-label');
    const countEl   = document.getElementById('teams-count');

    container.innerHTML = '';
    label.textContent   = `Temporada ${temporada}`;

    const equipos = getEquipos(temporada);
    countEl.textContent = `${equipos.length} equipos`;

    if (!equipos.length) {
        container.innerHTML = `
            <div class="empty-state">
                <p>No hay liverys cargadas para esta temporada.</p>
            </div>`;
        return;
    }

    const pilotos = DRIVERS[parseInt(temporada)] || {};

    equipos.forEach(equipo => {
        const color    = TEAM_COLORS[equipo] || '#555555';
        const drivers  = pilotos[equipo] || [];
        const drText   = drivers.length ? drivers.join(' · ') : 'Pilotos por confirmar';

        // Ruta de descarga — cuando existan los archivos, cambiá tieneDescarga a true
        const archivo       = `recursos/liverys/${temporada}/${equipo.replace(/\s+/g, '_')}.zip`;
        const tieneDescarga = false;

        const card = document.createElement('div');
        card.className = 'livery-card';
        card.innerHTML = `
            <div class="card-color-bar" style="background:${color}"></div>
            <div class="card-img-wrap">
                <span class="card-placeholder">${initials(equipo)}</span>
            </div>
            <div class="card-body">
                <div class="card-team">${equipo}</div>
                <div class="card-drivers">${drText}</div>
            </div>
            <div class="card-footer">
                ${tieneDescarga
                    ? `<a class="btn-download" href="${archivo}" download>&#8595; Descargar</a>`
                    : `<span class="btn-download disabled">&#8595; Descargar</span>
                       <span class="badge-soon">Próximamente</span>`
                }
            </div>`;
        container.appendChild(card);
    });
}

// Tabs de temporada
document.querySelectorAll('.season-tab').forEach(tab => {
    tab.addEventListener('click', function () {
        document.querySelectorAll('.season-tab').forEach(t => {
            t.classList.remove('active');
            t.setAttribute('aria-selected', 'false');
        });
        this.classList.add('active');
        this.setAttribute('aria-selected', 'true');
        mostrarLiverys(this.dataset.year);
    });
});

cargarDatos();

