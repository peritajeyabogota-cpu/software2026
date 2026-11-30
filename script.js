let currentSection = 1;
const totalSections = 13;

const sectionWeights = {
    1: 5, 2: 10, 3: 10, 4: 15, 5: 10, 6: 10,
    7: 15, 8: 10, 9: 10, 10: 10, 11: 5, 12: 5
};

const sectionQuestions = {
    2: [ { id: "soat", text: "SOAT" }, { id: "propertyCard", text: "Tarjeta Propiedad" }, { id: "accidentsReported", text: "Siniestros" }, { id: "techReview", text: "Tecnomecánica" }, { id: "hasInsurance", text: "Aseguradora" } ],
    4: [ { id: "engineOilLeak", text: "Fuga Aceite Motor" }, { id: "transmissionOilLeak", text: "Fuga Aceite Caja" }, { id: "coolantLeak", text: "Fuga Refrigerante" }, { id: "brakeFluidLeak", text: "Fuga Líq. Freno" }, { id: "powerSteeringLeak", text: "Fuga Dir. Hidráulica" }, { id: "differentialLeak", text: "Fuga Diferencial" } ],
    5: [ { id: "frontWindshield", text: "Panorámico Del." }, { id: "rearWindshield", text: "Panorámico Tras." }, { id: "windows", text: "Vidrios" }, { id: "wipers", text: "Plumillas" }, { id: "rightHeadlight", text: "Farola Der." }, { id: "leftHeadlight", text: "Farola Izq." }, { id: "rightBrakeLight", text: "Stop Der." }, { id: "leftBrakeLight", text: "Stop Izq." }, { id: "horn", text: "Bocina" }, { id: "battery", text: "Batería" }, { id: "fuses", text: "Fusibles" }, { id: "alternator", text: "Alternador" } ],
    6: [ { id: "leftFender", text: "Guardafango Izq. Tras." }, { id: "rightFender", text: "Guardafango Der. Tras." }, { id: "rightSide", text: "Guardafango Der. Del." }, { id: "leftSide", text: "Guardafango Izq. Del." }, { id: "leftRearDoor", text: "Puerta Tras. Der." }, { id: "rightRearDoor", text: "Puerta Tras. Izq." }, { id: "rightFrontDoor", text: "Puerta Del. Der." }, { id: "leftFrontDoor", text: "Puerta Del. Izq." }, { id: "rightRunningBoard", text: "Puerta Baúl" }, { id: "hood", text: "Capó" }, { id: "leftRunningBoard", text: "Estribo Izq. Del." }, { id: "rightRearRunningBoard", text: "Estribo Der. Tras." }, { id: "frontBumper", text: "Defensa Del." }, { id: "rearBumper", text: "Defensa Tras." }, { id: "roof", text: "Techo" } ],
    7: [ { id: "cylinderCompression", text: "Compresión" }, { id: "obdScan", text: "Escaneo OBD-II" } ],
    8: [ { id: "frontTires", text: "Llantas Del." }, { id: "rearTires", text: "Llantas Tras." }, { id: "spareTire", text: "Repuesto" }, { id: "tireWear", text: "Desgaste" }, { id: "rimsCondition", text: "Rines" } ],
    9: [ { id: "brakePads", text: "Pastillas" }, { id: "brakeDiscs", text: "Discos" }, { id: "frontShocks", text: "Amort. Del." }, { id: "rearShocks", text: "Amort. Tras." }, { id: "axleTips", text: "Puntas Ejes" }, { id: "axles", text: "Axiales" }, { id: "terminals", text: "Terminales" }, { id: "ballJoints", text: "Rótulas" }, { id: "bushings", text: "Bujes" }, { id: "controlArms", text: "Tijeras" }, { id: "steeringBox", text: "Caja Dir." }, { id: "bearings", text: "Rodamientos" }, { id: "chassis", text: "Chasís" } ],
    10: [ { id: "heating", text: "Calefacción" }, { id: "ac", text: "Aire Acond." }, { id: "radio", text: "Radio" }, { id: "alarm", text: "Alarma" }, { id: "upholstery", text: "Tapicería" }, { id: "dashboard", text: "Tablero" }, { id: "dashboardLights", text: "Luces Tablero" }, { id: "interiorLights", text: "Luces Int." }, { id: "seatBelts", text: "Cinturones" }, { id: "mirrors", text: "Espejos" }, { id: "powerWindows", text: "Elevavidrios" }, { id: "locks", text: "Seguros" } ],
    11: [ { id: "speakers", text: "Parlantes" }, { id: "powerPlant", text: "Planta" }, { id: "steeringWheel", text: "Timón" }, { id: "luxuryRims", text: "Rines Lujo" }, { id: "safetyFilm", text: "Película Seg." } ],
    12: [ { id: "acceleration", text: "Aceleración" }, { id: "handling", text: "Maniobrabilidad" }, { id: "alignment", text: "Alineación" }, { id: "braking", text: "Frenado" }, { id: "clutch", text: "Embrague" }, { id: "gearboxEngine", text: "Caja-Motor" }, { id: "vibrations", text: "Vibraciones" } ]
};

const sectionIcons = {
    2: "fa-file-contract", 4: "fa-tint", 5: "fa-bolt", 6: "fa-car-side",
    7: "fa-cogs", 8: "fa-circle-notch", 9: "fa-wrench", 10: "fa-chair",
    11: "fa-star", 12: "fa-road"
};

let evidenceCounter = 0;

function getCurrentDateTime() {
    return new Date().toLocaleString('es-CO', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
}
function sanitizeText(text) {
    if (!text) return '';
    const div = document.createElement('div'); div.textContent = text; return div.innerHTML;
}
function cleanNumber(str) {
    if (!str) return 0;
    const onlyDigits = String(str).replace(/[^\d]/g, '');
    return parseFloat(onlyDigits) || 0;
}
function formatCurrency(value) {
    if (!value || isNaN(value)) return '$0';
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(value);
}

function nextSection(sectionNumber) {
    document.getElementById(`section-${currentSection}`).classList.remove('active');
    document.getElementById(`section-${sectionNumber}`).classList.add('active');
    currentSection = sectionNumber;
    document.getElementById('progressBar').style.width = `${(sectionNumber / totalSections) * 100}%`;
    window.scrollTo(0, 0);
}
function backToForm() {
    if (confirm('¿Volver al formulario? Perderá el informe.')) {
        document.getElementById('finalReport').style.display = 'none';
        document.getElementById('evaluationForm').style.display = 'block';
        document.getElementById('finalReport').innerHTML = '';
        window.scrollTo(0, 0);
    }
}

// 🔓 Candado abierto: sin restricción de relleno
function validateSection(section) {
    if (section < totalSections) {
        nextSection(section + 1);
    } else {
        generateReport();
    }
}

function calculateScores() {
    const scores = {};
    for (const sectionId in sectionQuestions) {
        let total = 0, ans = 0;
        sectionQuestions[sectionId].forEach(q => {
            const el = document.getElementById(q.id);
            if (!el) return;
            const v = el.value;
            if (v === 'Bueno' || v === 'Sí') { total += 100; ans++; }
            else if (v === 'Regular') { total += 60; ans++; }
            else if (v === 'Malo' || v === 'No') { total += 0; ans++; }
            // 'N/A' se excluye
        });
        scores[sectionId] = ans > 0 ? Math.round(total / ans) : 0;
    }
    return scores;
}
function calculateGlobalScore(scores) {
    let tw = 0, twt = 0, penalty = 0;
    const chassisEl = document.getElementById('chassis');
    const isChassisBad = chassisEl && chassisEl.value === 'Malo';
    for (const s in scores) {
        if (sectionWeights[s]) {
            let sc = scores[s];
            if ((s == 4 || s == 7) && sc < 50) { sc -= 30; penalty += 15; }
            tw += sc * sectionWeights[s]; twt += sectionWeights[s];
        }
    }
    if (isChassisBad) return 65;
    return Math.max(0, Math.round(tw / twt) - penalty);
}

// ============================================
// 📸 EVIDENCIA ADICIONAL (imágenes con descripción)
// ============================================
function addEvidenceRow(fileDataUrl = '', description = '') {
    evidenceCounter++;
    const rowId = `evidence-row-${evidenceCounter}`;
    const list = document.getElementById('evidenceList');
    if (!list) return;

    const row = document.createElement('div');
    row.className = 'evidence-row';
    row.id = rowId;
    row.innerHTML = `
        <div class="evidence-preview-box">
            <img src="${fileDataUrl || ''}" alt="Evidencia" class="evidence-preview"
                 style="${fileDataUrl ? '' : 'display:none;'}"
                 ${fileDataUrl ? `data-base64="${fileDataUrl}"` : ''}>
            <label class="evidence-upload-label">
                <i class="fas fa-camera"></i>
                <span>${fileDataUrl ? 'Cambiar' : 'Subir foto'}</span>
                <input type="file" accept="image/*" class="evidence-input" style="display:none;">
            </label>
        </div>
        <div class="evidence-desc-box">
            <input type="text" class="evidence-desc" placeholder="Descripción de la imagen (ej: Rayón en puerta derecha)" value="${description.replace(/"/g, '&quot;')}">
        </div>
        <button type="button" class="evidence-remove" title="Eliminar">
            <i class="fas fa-trash"></i>
        </button>
    `;

    const input = row.querySelector('.evidence-input');
    const preview = row.querySelector('.evidence-preview');
    const label = row.querySelector('.evidence-upload-label span');

    input.addEventListener('change', e => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
            preview.src = ev.target.result;
            preview.style.display = 'block';
            preview.dataset.base64 = ev.target.result;
            label.textContent = 'Cambiar';
        };
        reader.readAsDataURL(file);
    });

    row.querySelector('.evidence-remove').addEventListener('click', () => {
        row.remove();
    });

    list.appendChild(row);
}

function renderAdditionalEvidence() {
    const rows = collectEvidenceRows();
    // Si no hay evidencias, no renderizamos la sección (así no deja huecos vacíos)
    if (rows.length === 0) return '';

    const cards = rows.map(r => `
        <div class="evidence-card">
            <div class="evidence-card-img">
                <img src="${r.dataUrl}" alt="${sanitizeText(r.description || 'Evidencia')}">
            </div>
            <div class="evidence-card-desc">
                <i class="fas fa-tag"></i> ${sanitizeText(r.description) || 'Sin descripción'}
            </div>
        </div>
    `).join('');

    return `
    <div class="report-section">
        <div class="section-header"><div class="icon-bg" style="background:#111;"><i class="fas fa-images"></i></div><h2>Evidencia Adicional</h2></div>
        <div class="evidence-grid">${cards}</div>
    </div>`;
}

function collectEvidenceRows() {
    const list = document.getElementById('evidenceList');
    if (!list) return [];
    const rows = list.querySelectorAll('.evidence-row');
    const out = [];
    rows.forEach(row => {
        const img = row.querySelector('.evidence-preview');
        const desc = row.querySelector('.evidence-desc');
        const dataUrl = img && img.dataset.base64 ? img.dataset.base64 : (img && img.src && img.src.startsWith('data:') ? img.src : '');
        if (!dataUrl) return;
        out.push({
            dataUrl,
            description: (desc.value || '').trim(),
        });
    });
    return out;
}

function generateReport() {
    document.getElementById('evaluationForm').style.display = 'none';
    document.getElementById('finalReport').style.display = 'block';

    const v = {
        brand: sanitizeText(document.getElementById('vehicleBrand').value) || '—',
        line: sanitizeText(document.getElementById('vehicleLine').value) || '—',
        model: sanitizeText(document.getElementById('vehicleModel').value) || '—',
        plate: sanitizeText(document.getElementById('vehiclePlate').value) || '—',
        chassis: sanitizeText(document.getElementById('vehicleChassis').value) || '—',
        motor: sanitizeText(document.getElementById('vehicleMotor').value) || '—',
        mileage: sanitizeText(document.getElementById('vehicleMileage').value) || '—',
        color: sanitizeText(document.getElementById('vehicleColor').value) || '—',
        obs: sanitizeText(document.getElementById('observations').value) || 'Sin observaciones.'
    };

    const scores = calculateScores();
    const global = calculateGlobalScore(scores);
    const isOk = global >= 75;
    const ringColor = isOk ? '#2ecc71' : '#e74c3c';

    const market = cleanNumber(document.getElementById('marketValue').value);
    const fase = cleanNumber(document.getElementById('fasecoldaValue').value);
    const expert = cleanNumber(document.getElementById('expertValue').value);
    const maxVal = Math.max(market, fase, expert) || 1;

    const makeEvalCard = (secId, title) => {
        const score = scores[secId] || 0;
        let colorClass = score >= 75 ? 'good' : (score >= 50 ? 'reg' : 'bad');
        const r = 16, c = 2 * Math.PI * r;
        const offset = c - (score / 100) * c;

        const items = sectionQuestions[secId].map(q => {
            const val = document.getElementById(q.id).value;
            let badgeClass = 'na', sym = '-';
            if (val === 'Bueno' || val === 'Sí') { badgeClass = 'good'; sym = '✓'; }
            else if (val === 'Regular') { badgeClass = 'reg'; sym = '~'; }
            else if (val === 'Malo' || val === 'No') { badgeClass = 'bad'; sym = '✗'; }
            return `<div class="eval-item"><span class="eval-item-name">${q.text}</span><span class="eval-badge ${badgeClass}">${sym}</span></div>`;
        }).join('');

        let imageHtml = '';
        if (secId === 7) imageHtml = `<div class="eval-image-fixed"><img src="Imagenmotor.png" alt="Motor"></div>`;
        if (secId === 9) imageHtml = `<div class="eval-image-fixed"><img src="Imagensuspension.png" alt="Suspensión"></div>`;
        if (secId === 8) imageHtml = `<div class="eval-image-fixed"><img src="Imagenllantas.png" alt="Llantas"></div>`;

        return `
            <div class="eval-card">
                <div class="eval-header">
                    <div class="eval-header-title"><i class="fas ${sectionIcons[secId]} car-icon"></i> ${title}</div>
                    <div class="eval-score ${colorClass}">${score}%</div>
                </div>
                ${imageHtml}
                <div class="eval-list">${items}</div>
                <div class="eval-footer">
                    <div class="gauge-circle">
                        <svg><circle class="bg" cx="22" cy="22" r="${r}"></circle><circle class="fill ${colorClass}" cx="22" cy="22" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${offset}"></circle></svg>
                    </div>
                    <span style="font-size:12px; color:#666; font-weight:600;">Nivel de cumplimiento</span>
                </div>
            </div>`;
    };

    const html = `
        <!-- HEADER -->
        <div class="report-header">
            <div class="header-brand">
                <img src="Logoperitajeya.png" alt="Logo Peritaje Ya" onerror="this.style.display='none'">
            </div>
            <div class="header-meta">
                <strong>Informe Técnico #${Math.floor(Math.random() * 10000)}</strong>
                ${getCurrentDateTime()}
            </div>
        </div>

        <!-- ALERTAS -->
        <div class="alert-grid">
            <div class="alert-box">
                <h3>Identificación del Vehículo</h3>
                <div class="alert-content">
                    <i class="fas fa-car icon" style="color:#555;"></i>
                    <div class="text">
                        <strong>Placa:</strong> ${v.plate}<br>
                        <strong>Vehículo:</strong> ${v.brand} ${v.line}<br>
                        <strong>Modelo:</strong> ${v.model} | <strong>Km:</strong> ${v.mileage}
                    </div>
                </div>
            </div>
            <div class="alert-box">
                <h3>Estado General</h3>
                <div class="alert-content" id="generalStatusBox" style="border-left: 4px solid ${isOk ? 'var(--good)' : 'var(--bad)'}; padding-left: 15px;">
                    <i class="fas ${isOk ? 'fa-check-circle' : 'fa-exclamation-triangle'} icon" id="generalStatusIcon" style="color:${isOk ? 'var(--good)' : 'var(--bad)'};"></i>
                    <div class="text">
                        <strong id="generalStatusText">${isOk ? 'APROBADO' : 'NO APROBADO'}</strong><br>
                        <span id="generalStatusSub">${isOk ? 'Cumple con los estándares mínimos.' : 'Requiere revisión detallada.'}</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- FICHA TÉCNICA -->
        <div class="report-section">
            <div class="section-header"><div class="icon-bg"><i class="fas fa-info-circle"></i></div><h2>Ficha Técnica</h2></div>
            <div class="data-table-container" style="margin-bottom:30px;">
                <table class="data-table">
                    <tr><th>Marca</th><td>${v.brand}</td></tr>
                    <tr><th>Línea</th><td>${v.line}</td></tr>
                    <tr><th>Modelo</th><td>${v.model}</td></tr>
                    <tr><th>Color</th><td>${v.color}</td></tr>
                </table>
                <table class="data-table">
                    <tr><th>No. Chasis</th><td>${v.chassis}</td></tr>
                    <tr><th>No. Motor</th><td>${v.motor}</td></tr>
                    <tr><th>Placa</th><td><span style="background:var(--primary);color:#fff;padding:2px 8px;border-radius:4px;font-weight:bold;">${v.plate}</span></td></tr>
                    <tr><th>Kilometraje</th><td>${v.mileage} km</td></tr>
                </table>
            </div>

            <div class="top-grid-layout">
                <div>
                    <div class="section-header" style="margin-bottom:15px; margin-top:10px;"><div class="icon-bg" style="background:var(--primary);"><i class="fas fa-camera"></i></div><h2 style="font-size:16px;">Registro Fotográfico</h2></div>
                    <div class="photos-grid-report">
                        <div class="report-photo-box"><img src="#" id="reportPhotoFront" alt="Frontal"></div>
                        <div class="report-photo-box"><img src="#" id="reportPhotoSide" alt="Lateral"></div>
                        <div class="report-photo-box"><img src="#" id="reportPhotoRear" alt="Trasera"></div>
                        <div class="report-photo-box"><img src="#" id="reportPhotoEngine" alt="Motor"></div>
                    </div>
                </div>
                <div>
                    ${makeEvalCard(2, 'Documentación')}
                </div>
            </div>
        </div>

        <!-- VALORES DE MERCADO -->
        <div class="report-section" style="background:#f8fafc;">
            <div class="section-header"><div class="icon-bg" style="background:#111;"><i class="fas fa-chart-bar"></i></div><h2>Valor de Mercado</h2></div>
            <div class="market-values">
                <div class="market-card">
                    <div class="title">Revista Motor</div>
                    <div class="value">${formatCurrency(market)}</div>
                    <div class="market-bar"><div class="market-bar-fill" id="barM"></div></div>
                </div>
                <div class="market-card">
                    <div class="title">Fasecolda</div>
                    <div class="value">${formatCurrency(fase)}</div>
                    <div class="market-bar"><div class="market-bar-fill" id="barF"></div></div>
                </div>
                <div class="market-card">
                    <div class="title">Peritaje Ya</div>
                    <div class="value">${formatCurrency(expert)}</div>
                    <div class="market-bar"><div class="market-bar-fill" id="barE"></div></div>
                </div>
            </div>
        </div>

        <!-- EVALUACIÓN DETALLADA -->
        <div class="report-section page-break">
            <div class="section-header"><div class="icon-bg"><i class="fas fa-clipboard-list"></i></div><h2>Sistemas Evaluados</h2></div>
            <div class="evaluation-grid">
                ${makeEvalCard(4, 'Fugas de Fluidos')}
                ${makeEvalCard(7, 'Estado del Motor')}
                ${makeEvalCard(9, 'Tren Delantero / Suspensión')}
                ${makeEvalCard(5, 'Sistema Eléctrico')}
                ${makeEvalCard(6, 'Inspección Visual / Carrocería')}
                ${makeEvalCard(8, 'Llantas')}
                ${makeEvalCard(10, 'Interior')}
                ${makeEvalCard(12, 'Prueba de Ruta')}
                ${makeEvalCard(11, 'Accesorios')}
            </div>
        </div>

        <!-- OBSERVACIONES -->
        <div class="report-section" style="background:#111; color:#fff; border:none;">
            <div class="section-header"><div class="icon-bg" style="background:var(--primary);"><i class="fas fa-comment-dots"></i></div><h2 style="color:#fff;">Observaciones del Perito</h2></div>
            <p style="font-size:15px; line-height:1.6; color:#ddd;">${v.obs}</p>
        </div>

        <!-- EVIDENCIA ADICIONAL (Fluye en la misma hoja si hay espacio) -->
        ${renderAdditionalEvidence()}

        <!-- RESULTADO GLOBAL -->
        <div class="report-verdict-section">
            <div class="verdict-container">
                <div class="verdict-score-large">
                    <svg>
                        <circle class="ring-bg" cx="90" cy="90" r="78"></circle>
                        <circle class="ring-fill ${isOk ? 'approved' : 'rejected'}" id="mainRingFill" cx="90" cy="90" r="78" stroke-dasharray="${2*Math.PI*78}" stroke-dashoffset="${2*Math.PI*78 - (global/100)*(2*Math.PI*78)}" style="stroke: ${ringColor};"></circle>
                    </svg>
                    <div class="number" id="mainScoreNumber">${global}%</div>
                    <div class="label">Puntaje Global</div>
                </div>
                <div class="verdict-info">
                    <h2 id="verdictH2" class="${isOk ? 'approved' : 'rejected'}">${isOk ? 'APROBADO' : 'NO APROBADO'}</h2>
                    <p>El vehículo ha sido evaluado en los sistemas críticos. El puntaje mínimo requerido para aprobación es del 75%.</p>
                    <div class="edit-result-link" onclick="enableGlobalScoreEdit(this)">Puntaje</div>
                </div>
                <div class="verdict-stamp ${isOk ? 'approved' : 'rejected'}" id="verdictStamp">
                    ${isOk ? 'APROBADO' : 'NO APROBADO'}
                </div>
            </div>
        </div>

        <!-- FIRMAS -->
        <div class="signatures-grid">
            <div class="signature-box">
                <div class="sig-line"></div>
                <div class="sig-title">Firma del Perito</div>
                <div class="sig-sub">Registro: _______________</div>
            </div>
            <div style="text-align:center; color:var(--text-muted); font-size:12px; font-style:italic;">
                Documento válido<br>por 7 días
            </div>
            <div class="signature-box">
                <div class="sig-line"></div>
                <div class="sig-title">Firma del Cliente</div>
                <div class="sig-sub">CC/NIT: _______________</div>
            </div>
        </div>

        <!-- CLÁUSULAS -->
        <div class="legal-box">
            <h4 style="text-align:center; text-transform:uppercase; color:var(--f1-red); font-size:11px; margin-bottom:8px;">DECLARACIONES, AUTORIZACIONES Y CONDICIONES DEL SERVICIO</h4>
            <p style="text-align:center; font-weight:bold; font-size:10px; margin-bottom:10px;">PERITAJE YA</p>

            <p><strong>Declaración de veracidad y procedencia del vehículo:</strong> Declaro bajo gravedad de juramento que toda la información y documentación suministrada a PERITAJE YA es veraz, completa y corresponde a la realidad. Así mismo, manifiesto que el vehículo presentado para la inspección es de procedencia lícita. En consecuencia, asumo de manera exclusiva cualquier responsabilidad de tipo penal, civil, administrativa o fiscal que se derive de esta orden de trabajo, eximiendo a PERITAJE YA de cualquier responsabilidad por información falsa, incompleta u omitida.</p>

            <p><strong>Autorización para consulta de información:</strong> Autorizo expresa e irrevocablemente a PERITAJE YA para consultar mi información personal y la del vehículo en el Registro Único Nacional de Tránsito (RUNT), así como en otras entidades públicas o privadas afiliadas o relacionadas, con el fin de solicitar, consultar y validar la información del vehículo identificado con la placa consignada en el informe de inspección.</p>

            <p><strong>Prestación del servicio:</strong> PERITAJE YA presta al cliente el servicio de peritaje automotriz, el cual puede incluir inspección técnica, validación de asegurabilidad y avalúo comercial referencial, de acuerdo con el alcance contratado y las condiciones establecidas en el presente informe.</p>

            <p><strong>Inspección de asegurabilidad:</strong> La empresa se compromete a realizar la inspección de asegurabilidad del vehículo conforme a los criterios técnicos, protocolos internos y convenios vigentes con las compañías aseguradoras, cuando aplique, aclarando que el dictamen emitido corresponde exclusivamente al estado observable del vehículo al momento de la inspección.</p>

            <p><strong>Avalúo comercial:</strong> PERITAJE YA se compromete a realizar el avalúo comercial del vehículo conforme a metodologías, referencias del mercado y procedimientos internos establecidos. El resultado del avalúo no compromete a la empresa con la comercialización del automotor, ni constituye una obligación de compra, venta o intermediación.</p>

            <p><strong>Notificaciones y reportes:</strong> PERITAJE YA bajo ninguna circunstancia realizará notificaciones, reportes, alertas o registros ante autoridades, aseguradoras o terceros respecto al vehículo durante la ejecución del peritaje, salvo que exista una obligación legal expresa que así lo exija.</p>

            <p><strong>Derecho de suspensión o retiro del vehículo:</strong> La empresa se reserva el derecho de suspender la inspección o retirar el vehículo del proceso cuando este represente un riesgo para la seguridad del personal, presente fallas mecánicas graves, condiciones estructurales peligrosas o cualquier situación que pueda comprometer la integridad del vehículo o de los inspectores.</p>

            <p><strong>No realización de reparaciones:</strong> PERITAJE YA no realiza ningún tipo de reparación, ajuste, mantenimiento ni modificación al vehículo inspeccionado. Todas las pruebas y verificaciones realizadas son únicamente de carácter diagnóstico y observacional.</p>

            <p><strong>Resultados del informe:</strong> La empresa no emite conceptos, resultados ni conclusiones distintas a las derivadas directamente de la inspección realizada. PERITAJE YA no recomienda talleres, empresas ni terceros para la reparación o intervención del vehículo.</p>

            <p><strong>Interpretación del informe:</strong> Los arreglos, reparaciones o decisiones que se deriven del informe de inspección no comprometen a PERITAJE YA, teniendo en cuenta que el informe puede estar sujeto a diversas interpretaciones técnicas por parte de terceros.</p>

            <p><strong>Exoneración por daños durante la inspección:</strong> PERITAJE YA no se hace responsable por daños que se presenten durante la inspección cuando estos se deban a condiciones preexistentes del vehículo, desgaste natural o falta de mantenimiento, incluyendo, pero sin limitarse a: bomba de gasolina eléctrica (por bajo nivel de combustible), correa de repartición (por incumplimiento de mantenimientos recomendados por el fabricante), bobinas electrónicas, guayas de acelerador, embrague, frenos, capó, elementos eléctricos, bombillos de farolas, luces de freno, luces exploradoras, motor, caja o transmisión, así como cualquier otro componente que falle por uso previo o deterioro anterior al ingreso del vehículo al peritaje.</p>

            <h4 style="margin-top:10px;">SISTEMAS TÉCNICOS EVALUADOS</h4>

            <p><strong>SUSPENSIÓN:</strong> <em>Alcance:</em> Inspección visual de componentes visibles (tijeras, barra estabilizadora, espirales, tensores, bujes, muñecos, soportes, brazos axiales, terminales, rótulas y muelles) y verificación básica del rebote del vehículo mediante fuerza manual. <em>No comprende:</em> evaluación del estado funcional interno de espirales, ballestas, barras de torsión, amortiguadores presurizados, sistemas hidráulicos o neumáticos, sensores, actuadores o controladores electrónicos, ni determinación de vida útil restante.</p>

            <p><strong>FRENOS:</strong> <em>Alcance:</em> Diagnóstico visual y verificación física básica del pedal de freno y freno de estacionamiento; revisión visual de discos, nivel de líquido y posibles fugas en líneas hidráulicas visibles. <em>No comprende:</em> determinación del nivel de desgaste o vida útil de pastillas, bandas, zapatas o elementos de fricción; estado funcional de guayas, bomba de freno, freno de mano ni sistemas de asistencia; validación de sensores, módulos EBD, ABS u otros; análisis de calidad del líquido ni pruebas de ruta.</p>

            <p><strong>DIRECCIÓN:</strong> <em>Alcance:</em> Verificación visual de fugas de aceite en caja de dirección y depósito del sistema hidráulico; inspección del estado visible de guardapolvos, brazos de dirección y axiales; presencia de pines de seguridad en terminales y rótulas cuando aplique. <em>No comprende:</em> mediciones de alineación (camber, caster, convergencia o divergencia); evaluación de suavidad, precisión o confort del timón; estado funcional interno de la caja de dirección, holguras internas, desgaste de componentes ni vida útil.</p>

            <p><strong>LLANTAS:</strong> <em>Alcance:</em> Inspección del estado del labrado y banda radial, verificando profundidades mínimas exigidas por la normativa técnica vigente. <em>No comprende:</em> revisión de componentes internos ni detección de deformaciones internas o externas no visibles a simple vista.</p>

            <p><strong>RINES:</strong> PERITAJE YA no valida si los rines presentan procesos previos de rectificación, reconstrucción, deformación estructural, fisuras o desbalanceo.</p>

            <p><strong>SISTEMA ELÉCTRICO:</strong> <em>Alcance:</em> Verificación del funcionamiento observable de sistemas eléctricos y electrónicos: techo corredizo, retrovisores eléctricos, limpiabrisas delantero y trasero, nivel de líquido limpiaparabrisas, luces (altas, bajas, direccionales, estacionarias, freno, reversa, placa, antiniebla, interior y exploradoras), aire acondicionado, calefacción, desempañador, tablero de instrumentos (radio, velocímetro, tacómetro, reloj, pito y testigos) y bloqueo central. <em>No comprende:</em> determinación de vida útil de componentes eléctricos ni potencia real de iluminación; inspección de conexiones eléctricas internas; validación de alarmas originales o genéricas, funciones automáticas de elevalunas, retracción de espejos ni sensores o módulos electrónicos de seguridad o confort.</p>

            <p><strong>TRANSMISIÓN DE POTENCIA:</strong> <em>Alcance:</em> Inspección visual del estado de ejes cardánicos y crucetas, verificación de fugas en diferencial, caja de transmisión y bomba de embrague; revisión del nivel de líquido de embrague cuando aplique y estado visible de guardapolvos de semiejes. <em>No comprende:</em> validación del funcionamiento interno de la caja de velocidades ni del diferencial; evaluación de desgaste interno del embrague, selectores de cambio, transmisiones automáticas, manuales, CVT o secuenciales; inspección de juntas homocinéticas, rodamientos, ruidos internos ni sistemas de tracción integral.</p>

            <p><strong>CHASIS:</strong> <em>Alcance:</em> Revisión visual de puntas de chasis delanteras y traseras, piso de carrocería, baúl, panel trasero, parales, traviesas, largueros, capota, soldaduras y sellantes estructurales, así como la originalidad del sistema de identificación. <em>No comprende:</em> medición de cotas estructurales, distancia entre ejes ni inspección de áreas no visibles sin desmontaje.</p>

            <p><strong>PINTURA:</strong> <em>Alcance:</em> Validación visual del estado de la pintura y medición del espesor de micras para identificar posibles intervenciones. <em>No comprende:</em> determinación de si la pintura es de fábrica ni pruebas de tono, imprimación o adherencia.</p>

            <p><strong>ACCESORIOS:</strong> <em>Alcance:</em> Inventario visual de accesorios adicionales al equipamiento original y estimación referencial de su valor. <em>No comprende:</em> validación del estado funcional ni comercial real de los accesorios.</p>

            <p><strong>MOTOR:</strong> <em>Alcance:</em> Revisión visual de fugas de fluidos, sistema de escape en baja, radiador, niveles de aceite y refrigerante, estado de correas y originalidad de identificación. <em>No comprende:</em> diagnóstico con el motor en funcionamiento ni análisis interno del motor; evaluación de desgaste interno, emisiones contaminantes, ruidos normales ni calidad de fluidos.</p>

            <p><strong>CARROCERÍA:</strong> <em>Alcance:</em> Inspección visual de tapicería, componentes de confort, amortiguadores de baúl y capó, lámina, pintura y ajustes de piezas externas. <em>No comprende:</em> validación de estanqueidad, ruidos ni estructuras internas no visibles.</p>

            <p><strong>VALORES COMERCIALES - PERITAJE YA:</strong> Los valores entregados son referenciales, basados en fuentes del mercado colombiano y no constituyen un valor definitivo de compra, venta o aseguramiento.</p>

            <p><strong>TESTIGOS DE ALERTA (TABLERO):</strong> Se verifica el encendido y apagado correcto de los testigos al iniciar el vehículo. <em>No comprende:</em> diagnóstico de fallas electrónicas ni lectura de códigos mediante escáner.</p>

            <p style="margin-top:10px; font-size:9px; font-style:italic; text-align:center;">Este informe es confidencial y propiedad de PERITAJE YA. Su distribución está sujeta a autorización. Este documento tiene vigencia hasta cumplir 7 días después de la inspección visual realizada. La evaluación se basa en una inspección visual y pruebas funcionales al momento de la revisión. PERITAJE YA no se hace responsable por fallas mecánicas que se presenten posterior a la inspección.</p>
        </div>

        <!-- BOTONES (ocultos al imprimir) -->
        <div class="action-buttons">
            <button onclick="backToForm()" class="btn-action back"><i class="fas fa-arrow-left"></i> Corregir Datos</button>
            <button onclick="window.print()" class="btn-action print"><i class="fas fa-print"></i> Imprimir</button>
            <button onclick="saveAsPDF(event)" class="btn-action pdf"><i class="fas fa-file-pdf"></i> Guardar PDF</button>
            <button onclick="saveToDatabase(event)" class="btn-action save-db"><i class="fas fa-database"></i> Guardar en Base de Datos</button>
            <button onclick="newEvaluation()" class="btn-action back"><i class="fas fa-plus"></i> Nueva Evaluación</button>
        </div>
    `;

    document.getElementById('finalReport').innerHTML = html;

    requestAnimationFrame(() => {
        const barM = document.getElementById('barM');
        const barF = document.getElementById('barF');
        const barE = document.getElementById('barE');
        if (barM) barM.style.width = `${(market/maxVal)*100}%`;
        if (barF) barF.style.width = `${(fase/maxVal)*100}%`;
        if (barE) barE.style.width = `${(expert/maxVal)*100}%`;
    });

    loadReportImages();
    window.scrollTo(0, 0);
}

function loadReportImages() {
    const ids = ['Front', 'Side', 'Rear', 'Engine'];
    ids.forEach(id => {
        const input = document.getElementById(`photo${id}`);
        const img = document.getElementById(`reportPhoto${id}`);
        if (input && input.files && input.files[0] && img) {
            const reader = new FileReader();
            reader.onload = e => { img.src = e.target.result; };
            reader.readAsDataURL(input.files[0]);
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Preview de fotos principales
    ['Front', 'Side', 'Rear', 'Engine'].forEach(id => {
        const input = document.getElementById(`photo${id}`);
        const preview = document.getElementById(`preview${id}`);
        if (input && preview) {
            input.addEventListener('change', e => {
                const file = e.target.files[0];
                if (file) {
                    preview.src = URL.createObjectURL(file);
                    preview.style.display = 'block';
                } else {
                    preview.style.display = 'none';
                }
            });
        }
    });

    // Formateo automático de moneda
    ['marketValue', 'fasecoldaValue', 'expertValue', 'accessoriesValue', 'claimValue'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('blur', () => {
                const n = cleanNumber(el.value);
                if (n > 0) el.value = formatCurrency(n).replace(/\s/g, '');
            });
        }
    });

    // Botón agregar evidencia adicional
    const addEvidenceBtn = document.getElementById('addEvidenceBtn');
    if (addEvidenceBtn) {
        addEvidenceBtn.addEventListener('click', () => addEvidenceRow());
    }
});

function enableGlobalScoreEdit(element) {
    const verdictSection = element.closest('.report-verdict-section');
    const scoreNumber = verdictSection.querySelector('#mainScoreNumber');
    const currentScore = parseInt(scoreNumber.textContent);
    
    const input = document.createElement('input');
    input.type = 'number'; input.min = 0; input.max = 100; input.value = currentScore;
    input.style.cssText = `font-size:52px; font-weight:900; width:130px; text-align:center; background:#222; color:#fff; border:2px solid var(--primary); border-radius:8px; z-index:2; position:relative;`;
    
    scoreNumber.textContent = '';
    scoreNumber.appendChild(input);
    input.focus(); input.select();
    
    function saveScore() {
        let newScore = parseInt(input.value);
        if (isNaN(newScore) || newScore < 0) newScore = 0;
        if (newScore > 100) newScore = 100;
        
        const isOk = newScore >= 75;
        scoreNumber.innerHTML = `${newScore}%`;
        
        const h2 = verdictSection.querySelector('#verdictH2');
        h2.textContent = isOk ? 'APROBADO' : 'NO APROBADO';
        h2.className = isOk ? 'approved' : 'rejected';
        
        const stamp = verdictSection.querySelector('#verdictStamp');
        stamp.textContent = isOk ? 'APROBADO' : 'NO APROBADO';
        stamp.className = `verdict-stamp ${isOk ? 'approved' : 'rejected'}`;
        
        const ringFill = verdictSection.querySelector('#mainRingFill');
        ringFill.className = `ring-fill ${isOk ? 'approved' : 'rejected'}`;
        ringFill.style.stroke = isOk ? '#2ecc71' : '#e74c3c';
        const circumference = 2 * Math.PI * 78;
        ringFill.style.strokeDashoffset = circumference - (newScore / 100) * circumference;
        
        const alertIcon = document.getElementById('generalStatusIcon');
        const alertText = document.getElementById('generalStatusText');
        const alertSub = document.getElementById('generalStatusSub');
        const alertBox = document.getElementById('generalStatusBox');
        if (alertIcon && alertText) {
            alertIcon.className = `fas ${isOk ? 'fa-check-circle' : 'fa-exclamation-triangle'} icon`;
            alertIcon.style.color = isOk ? 'var(--good)' : 'var(--bad)';
            alertText.textContent = isOk ? 'APROBADO' : 'NO APROBADO';
            if (alertSub) alertSub.textContent = isOk ? 'Cumple con los estándares mínimos.' : 'Requiere revisión detallada.';
            if (alertBox) alertBox.style.borderLeftColor = isOk ? 'var(--good)' : 'var(--bad)';
        }
    }
    
    input.addEventListener('blur', saveScore);
    input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') { e.preventDefault(); this.blur(); }
    });
}

function saveAsPDF(event) {
    const element = document.getElementById('finalReport');
    const btn = event.currentTarget;
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generando...';
    btn.disabled = true;

    html2pdf().set({
        margin: 10,
        filename: `Peritaje_${document.getElementById('vehiclePlate').value || 'reporte'}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    }).from(element).save().then(() => {
        btn.innerHTML = originalHTML;
        btn.disabled = false;
    });
}

async function saveToDatabase(event) {
    const btn = event.currentTarget;
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Guardando...';
    btn.disabled = true;

    try {
        const payload = {
            vehicle: {
                brand: document.getElementById('vehicleBrand').value,
                line: document.getElementById('vehicleLine').value,
                model: document.getElementById('vehicleModel').value,
                plate: document.getElementById('vehiclePlate').value,
                chassis: document.getElementById('vehicleChassis').value,
                motor: document.getElementById('vehicleMotor').value,
                mileage: document.getElementById('vehicleMileage').value,
                color: document.getElementById('vehicleColor').value,
            },
            market: {
                revistaMotor: cleanNumber(document.getElementById('marketValue').value),
                fasecolda: cleanNumber(document.getElementById('fasecoldaValue').value),
                peritajeYa: cleanNumber(document.getElementById('expertValue').value),
            },
            scores: calculateScores(),
            globalScore: (() => {
                const el = document.getElementById('mainScoreNumber');
                if (!el) return calculateGlobalScore(calculateScores());
                return parseInt(el.textContent) || 0;
            })(),
            observations: document.getElementById('observations').value,
            photos: await collectPhotosAsBase64(),
            evidence: collectEvidenceRows(),
            createdAt: new Date().toISOString(),
            version: '1.0',
        };

        console.log('📦 Payload listo para guardar:', payload);

        // AWAIT SIMULADO
        await new Promise(r => setTimeout(r, 900));

        btn.innerHTML = '<i class="fas fa-check"></i> Guardado ✓';
        btn.style.background = '#059669';
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.disabled = false;
        }, 2500);

        alert('✅ Informe guardado correctamente.\n\n(Nota: configura Supabase en saveToDatabase para persistencia real).');
    } catch (err) {
        console.error(err);
        btn.innerHTML = '<i class="fas fa-times"></i> Error';
        btn.style.background = '#dc2626';
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.disabled = false;
        }, 2500);
    }
}

function collectPhotosAsBase64() {
    return new Promise(resolve => {
        const ids = ['Front', 'Side', 'Rear', 'Engine'];
        const out = {};
        let pending = ids.length;
        let done = false;

        const finish = () => { if (done) return; done = true; resolve(out); };

        ids.forEach(id => {
            const input = document.getElementById(`photo${id}`);
            if (!input || !input.files || !input.files[0]) {
                if (--pending === 0) finish();
                return;
            }
            const reader = new FileReader();
            reader.onload = e => {
                out[id.toLowerCase()] = e.target.result;
                if (--pending === 0) finish();
            };
            reader.onerror = () => { if (--pending === 0) finish(); };
            reader.readAsDataURL(input.files[0]);
        });

        if (pending === 0) finish();
    });
}

function newEvaluation() {
    if (confirm('¿Iniciar nueva evaluación? Se perderán los datos.')) {
        document.getElementById('evaluationForm').reset();
        document.getElementById('evaluationForm').style.display = 'block';
        document.getElementById('finalReport').style.display = 'none';
        document.getElementById('finalReport').innerHTML = '';
        currentSection = 1;
        document.querySelectorAll('.form-section').forEach(s => s.classList.remove('active'));
        document.getElementById('section-1').classList.add('active');
        document.getElementById('progressBar').style.width = `${(1 / totalSections) * 100}%`;

        ['Front', 'Side', 'Rear', 'Engine'].forEach(id => {
            const p = document.getElementById(`preview${id}`);
            if (p) { p.src = ''; p.style.display = 'none'; }
        });

        const evList = document.getElementById('evidenceList');
        if (evList) evList.innerHTML = '';
        evidenceCounter = 0;

        window.scrollTo(0, 0);
    }
}
