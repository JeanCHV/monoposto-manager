/* =============================================
   MONOPOSTO LIVERYS — script.js
   ============================================= */


let temporadasData = null;

async function cargarDatos() {
    const res = await fetch('recursos/json/data.json');
    temporadasData = await res.json();
    mostrarLiverys('2024');
}


function getTemporada(year) {
    return temporadasData.temporadas.find(t => t.temporada === parseInt(year));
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

    const tempData = getTemporada(temporada);
    if (!tempData || !tempData.equipos || tempData.equipos.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>No hay liverys cargadas para esta temporada.</p>
            </div>`;
        countEl.textContent = '0 equipos';
        return;
    }

    const equipos = tempData.equipos;
    countEl.textContent = `${equipos.length} equipos`;

    // Mapear pilotos a equipos
    // Si el equipo tiene un array de pilotos, úsalo; si no, busca por nombre
    let pilotosPorEquipo = {};
    if (Array.isArray(tempData.pilotos)) {
        // Si los pilotos tienen equipo asignado en el objeto, úsalo
        tempData.pilotos.forEach(p => {
            if (p.equipo) {
                if (!pilotosPorEquipo[p.equipo]) pilotosPorEquipo[p.equipo] = [];
                pilotosPorEquipo[p.equipo].push(p.nome);
            }
        });
    }

    equipos.forEach((equipoObj, idx) => {
        // Puede ser string o {id, nome, color}
        const equipo = typeof equipoObj === 'string' ? equipoObj : equipoObj.nome;
        const color  = equipoObj.color || '#555555';
        // Pilotos: si el equipo tiene pilotos en el objeto, úsalos; si no, busca por nombre
        let drivers = [];
        if (equipoObj.pilotos && Array.isArray(equipoObj.pilotos)) {
            drivers = equipoObj.pilotos;
        } else if (pilotosPorEquipo[equipo]) {
            drivers = pilotosPorEquipo[equipo];
        } else if (Array.isArray(tempData.pilotos)) {
            // Buscar por nombre si no hay asignación directa
            drivers = tempData.pilotos.filter(p => p.equipo === equipo).map(p => p.nome);
        }
        const drText = drivers.length ? drivers.join(' · ') : 'Pilotos por confirmar';

        // Sprite: cada logo es de 256x256px, en un grid de 4x3 (para 10 equipos sobra espacio)
        // El orden es el mismo que el array de equipos
        const logoSize = 256;
        const logosPerRow = 4;
        const row = Math.floor(idx / logosPerRow);
        const col = idx % logosPerRow;
        const bgPos = `-${col * logoSize}px -${row * logoSize}px`;

        // Ruta de descarga — cuando existan los archivos, cambiá tieneDescarga a true
        const archivo       = `recursos/liverys/${temporada}/${equipo.replace(/\s+/g, '_')}.zip`;
        const tieneDescarga = false;

        const card = document.createElement('div');
        card.className = 'livery-card';
        card.innerHTML = `
            <div class="card-color-bar" style="background:${color}"></div>
            <div class="card-img-wrap">
                <span class="team-logo-sprite" style="background-image:url('recursos/img/2024/team_logos.png');background-position:${bgPos};"></span>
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

