// --- 1. PRESERVED ARTISTIC BASELINE STATES ---
const artBaselines = {
    'yellow-flower': { scale: 1.0,  skew: -2, opacity: 1.0 },
    'green-flower':  { scale: 1.05, skew: 4,  opacity: 0.95 },
    'blue-flower':   { scale: 0.95, skew: 1,  opacity: 0.90 }
};

// --- 2. 24 DISAGGREGATED TIME-SERIES DATA MATRIX ---
const sunflowerDataMatrix = Array.from({ length: 24 }, (_, i) => {
    const seed = Math.sin(i * 1.5); 
    const seedCos = Math.cos(i * 2.2);
    
    // Set up diverse geographic structural baselines
    const baseIncome = Math.round(65000 + (seed * 25000));
    const targetAgePercentage = Math.min(0.58, Math.max(0.12, 0.32 + (seedCos * 0.22)));
    const populationDensity = Math.min(0.98, Math.max(0.15, 0.55 + (seed * 0.4)));

    // Generate historic time-series data trends (2020 -> 2026)
    // Alternates sub-regions between high-growth booming economies and declining wilting trends
    const isBlooming = i % 2 === 0;
    const growthTrendDirection = isBlooming ? 1.25 : 0.72; 
    const currentIncome = Math.round(baseIncome * growthTrendDirection);
    const historicalTrendText = isBlooming ? "📈 High-Growth Economic Boom (+25%)" : "📉 Sub-Region Economic Decline (-28%)";

    return {
        id: i,
        regionCode: `Zone-${100 + i}`,
        medianIncome: currentIncome,
        incomeHistory: historicalTrendText,
        isBloomingEconomy: isBlooming, 
        targetAgePercentage: targetAgePercentage,
        populationDensity: populationDensity
    };
});

let container;
const sourceMasterIds = ['yellow-flower', 'green-flower', 'blue-flower'];
const totalClones = 24;
const clonesArray = [];

let animationActive = true;
let startTime;

function initMosaicGenerator() {
    container = document.getElementById('flower-container');
    startTime = performance.now();

    const masterTemplates = {};
    sourceMasterIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) masterTemplates[id] = el.innerHTML;
    });

    container.innerHTML = '';

    // Check screen width for responsive sizing layout
    const isMobile = window.innerWidth < 960;
    const elementW = isMobile ? 40 : 60;   
    const elementH = isMobile ? 55 : 80;

    // Center point initialization inside the active viewport stage area
    const startX = (container.clientWidth / 2) - elementW;  
    const startY = (container.clientHeight / 2) - elementH; 

    for (let i = 0; i < totalClones; i++) {
        const chosenId = sourceMasterIds[i % sourceMasterIds.length];
        const rawSVGData = masterTemplates[chosenId];

        if (!rawSVGData) continue;

        const clone = document.createElement('div');
        clone.className = 'sunflower-clone';
        clone.innerHTML = rawSVGData;
        clone.setAttribute('data-index', i);

        clone.style.left = `${startX}px`;
        clone.style.top = `${startY}px`;

        const baseArt = artBaselines[chosenId];
        clone.style.transform = `translate(0px, 0px) scale(${baseArt.scale}) skewX(${baseArt.skew}deg)`;
        clone.style.opacity = baseArt.opacity;

        // --- GENERATIVE FLOW FIELD SEED CONFIGURATIONS ---
        const profile = {
            element: clone,
            flowerType: chosenId, 
            dataMetrics: sunflowerDataMatrix[i], 
            
            // Unique tracking seeds to offset harmonic layered coordinates
            seedX: Math.random() * 50 + i * 10,
            seedY: Math.random() * 50 + i * 20,
            seedScale: Math.random() * 100,
            
            // Speed properties governing independent motion rates
            baseSpeed: 0.0004 + Math.random() * 0.0004,
            
            // Cached coordinates utilized for fluidly shifting positions
            lastDriftX: 0,
            lastDriftY: 0
        };

        container.appendChild(clone);
        clonesArray.push(profile);
    }

    requestAnimationFrame(animate);
}

// --- 3. LAYERED HARMONIC ENGINE (PURE GENERATIVE MOTION) ---
function animate(timestamp) {
    if (!animationActive) return;
    const elapsed = timestamp - startTime;

    if (elapsed < 5000) {
        const remainingSeconds = Math.ceil((5000 - elapsed) / 1000);
        document.getElementById('status-text').innerText = `Simulating kinetic chaos... (${remainingSeconds}s)`;
    }

    if (elapsed >= 5000) {
        animationActive = false;
        triggerMosaicLayout();
        return;
    }

    const isMobile = window.innerWidth < 960;

    clonesArray.forEach(clone => {
        const t = timestamp * clone.baseSpeed;
        
        // Multi-layered waves running at different frequencies simulate complex fluid turbulence
        const layer1X = Math.sin(t + clone.seedX);
        const layer2X = Math.sin(t * 2.3 + clone.seedY) * 0.5;
        const layer3X = Math.cos(t * 4.7 + clone.seedX) * 0.2;
        
        const layer1Y = Math.cos(t * 0.9 + clone.seedY);
        const layer2Y = Math.sin(t * 2.8 + clone.seedX) * 0.4;
        const layer3Y = Math.sin(t * 5.2 + clone.seedY) * 0.2;

        // Dynamic fluid bounding constraints 
        const driftRangeX = container.clientWidth * (isMobile ? 0.20 : 0.32);
        const driftRangeY = container.clientHeight * (isMobile ? 0.20 : 0.32);

        const floatX = (layer1X + layer2X + layer3X) * driftRangeX;
        const floatY = (layer1Y + layer2Y + layer3Y) * driftRangeY;
        
        // Cache positions so the transition to the structural grid is smooth
        clone.lastDriftX = floatX;
        clone.lastDriftY = floatY;
        
        // Natural visual ripples (breathing scale changes and sways) while moving
        const naturalRippleScale = 1.0 + Math.sin(t * 3.5 + clone.seedScale) * 0.07;
        const naturalRippleRotation = Math.cos(t * 1.2 + clone.seedX) * 6; 

        const baseArt = artBaselines[clone.flowerType];
        const currentScale = baseArt.scale * naturalRippleScale;
        const currentSkew = baseArt.skew + (Math.sin(t * 1.8) * 1.5);

        clone.element.style.transform = `translate(${floatX}px, ${floatY}px) scale(${currentScale}) skewX(${currentSkew}deg) rotate(${naturalRippleRotation}deg)`;
    });

    requestAnimationFrame(animate);
}

// --- 4. STRUCTURED CRYSTALLIZATION ENGINE (DATA VISUALIZATION) ---
function triggerMosaicLayout() {
    const isMobile = window.innerWidth < 960;
    const cols = isMobile ? 4 : 6; 
    const rows = isMobile ? 6 : 4; 

    const elementHalfW = isMobile ? 40 : 60;
    const elementHalfH = isMobile ? 55 : 80;

    const viewWidth = container.clientWidth;
    const viewHeight = container.clientHeight;

    const cellWidth = viewWidth / cols;
    const cellHeight = viewHeight / rows;

    clonesArray.forEach((clone, index) => {
        const colIndex = index % cols;
        const rowIndex = Math.floor(index / cols);

        // Absolute target coordinates inside the grid cell
        const finalLeft = (colIndex * cellWidth) + (cellWidth / 2) - elementHalfW;
        const finalTop = (rowIndex * cellHeight) + (cellHeight / 2) - elementHalfH;

        const baseArt = artBaselines[clone.flowerType];
        const data = clone.dataMetrics; 

        // Base structural dimension scales mapped from demographics
        const mobileScaleModifier = isMobile ? 0.65 : 1.0; 
        const baseScale = baseArt.scale * (0.4 + (data.targetAgePercentage * 2.2)) * mobileScaleModifier;
        const saturationPercent = Math.round(data.populationDensity * 220);
        const baseOpacity = Math.min(1, 0.3 + (data.populationDensity * 0.7));

        // Inject dynamic stroke weight variables directly into the nested SVG paths
        const allPaths = clone.element.querySelectorAll('path, stroke, circle, polyline');
        const strokeAddition = data.populationDensity * (isMobile ? 2.2 : 4.8); 
        allPaths.forEach(path => {
            const currentStroke = parseFloat(path.getAttribute('stroke-width')) || 2;
            path.setAttribute('stroke-width', (currentStroke + strokeAddition).toFixed(1));
        });

        // Dynamic state function evaluating blooming or wilting history variables
        const applyLifeStateTransform = (isHovered = false) => {
            let finalScale = baseScale;
            let finalSkew = baseArt.skew;
            let finalRotation = 0;
            let finalOpacity = baseOpacity;
            let finalFilter = `saturate(${saturationPercent}%) hue-rotate(${colIndex * 15}deg)`;

            if (data.isBloomingEconomy) {
                // HIGH-GROWTH HISTORIC TIMELINE (BLOOM STATE EFFECT)
                if (isHovered) {
                    finalScale *= 1.35; // Flower opens and scales up on focus
                    finalRotation = -6;  // Rotates into proud, tall posture alignment
                    finalFilter += ` brightness(1.25) drop-shadow(0 0 14px rgba(255,204,0,0.65))`;
                }
            } else {
                // ECONOMIC DECLINE TIMELINE (WILT STATE EFFECT)
                finalScale *= 0.72; // Shrinks down
                finalSkew += index % 2 === 0 ? 16 : -16; // Slumps sideways 
                finalRotation = index % 2 === 0 ? 28 : -28; // Head droops heavily down
                finalOpacity *= 0.50; // Fades out into a ghosted outline layer
                
                if (isHovered) {
                    finalScale *= 0.85; 
                    finalOpacity = Math.min(1, finalOpacity * 1.8);
                    finalFilter += ` saturate(15%) brightness(0.55)`; // Strips color away entirely
                }
            }

            // Fire transformation rules smoothly
            clone.element.style.transform = `translate(0px, 0px) scale(${finalScale}) skewX(${finalSkew}deg) rotate(${finalRotation}deg)`;
            clone.element.style.opacity = finalOpacity;
            clone.element.style.filter = finalFilter;
        };

        // Instantly transition positions relative to old trailing vectors, then trigger easing transitions
        clone.element.style.transform = `translate(${clone.lastDriftX}px, ${clone.lastDriftY}px) scale(${baseScale})`;
        
        setTimeout(() => {
            clone.element.style.transition = 'all 1.6s cubic-bezier(0.25, 1, 0.5, 1)';
            applyLifeStateTransform(false);
            clone.element.style.left = `${finalLeft}px`;
            clone.element.style.top = `${finalTop}px`;
        }, 20);

        // RE-ENABLE INTERACTION CAPABILITIES
        clone.element.style.pointerEvents = 'auto'; 
        
        const activateInspectorNode = () => {
            document.getElementById('county-title').innerText = `Sub-Matrix Node: ${data.regionCode}`;
            document.getElementById('val-income').innerText = `$${data.medianIncome.toLocaleString()}`;
            document.getElementById('val-trend-label').innerText = data.incomeHistory;
            
            // Adjust label text color based on economic performance indicators
            const labelEl = document.getElementById('val-trend-label');
            labelEl.style.color = data.isBloomingEconomy ? "#00ff66" : "#ff4444";

            document.getElementById('val-age').innerText = `${Math.round(data.targetAgePercentage * 100)}% Concentration`;
            document.getElementById('val-density').innerText = `${Math.round(data.populationDensity * 100)}% Urban Load`;

            // Mutate item into its focused blooming/wilting visual state
            applyLifeStateTransform(true);
        };

        const deactivateInspectorNode = () => {
            applyLifeStateTransform(false);
        };

        // Desktop Pointer Mapping
        clone.element.addEventListener('mouseenter', activateInspectorNode);
        clone.element.addEventListener('mouseleave', deactivateInspectorNode);
        
        // Mobile Touch Gestures Mapping
        clone.element.addEventListener('touchstart', (e) => {
            e.preventDefault();
            // Force reset any other active hovered items before highlighting the selected node
            clonesArray.forEach(c => c.element.dispatchEvent(new Event('mouseleave')));
            activateInspectorNode();
        });
    });

    // Notify user layout is interactive
    document.getElementById('status-text').innerText = isMobile ? "Crystallized. Tap nodes to read stats." : "Crystallized. Hover nodes to read stats.";
    document.getElementById('status-indicator').style.background = "#00ff66";
    document.getElementById('data-dashboard').classList.add('visible');
}

document.addEventListener('DOMContentLoaded', initMosaicGenerator);