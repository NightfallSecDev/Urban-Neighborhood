document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('map-matrix')) {
        initMapMatrix();
    }
    initScrollReveal();
});

const amenities = [
    { id: 1, type: 'Cafe', name: 'The Foundry Coffee', x: 20, y: 30, distance: 0.2, time: '3 min walk' },
    { id: 2, type: 'Metro', name: 'Central Station', x: 75, y: 15, distance: 0.5, time: '8 min walk' },
    { id: 3, type: 'School', name: 'Urban Prep Academy', x: 80, y: 80, distance: 1.2, time: '5 min drive' },
    { id: 4, type: 'Gym', name: 'Concrete Fitness', x: 30, y: 70, distance: 0.1, time: '1 min walk' },
    { id: 5, type: 'Park', name: 'Riverfront Park', x: 50, y: 50, distance: 0.8, time: '12 min walk' },
];

function initMapMatrix() {
    const mapContainer = document.getElementById('map-matrix');
    
    // Add property central pin
    const centerPin = document.createElement('div');
    centerPin.className = 'pin active';
    centerPin.style.left = '50%';
    centerPin.style.top = '50%';
    centerPin.style.backgroundColor = 'var(--midnight-blue)';
    centerPin.style.zIndex = '5';
    
    const centerTooltip = document.createElement('div');
    centerTooltip.className = 'pin-tooltip';
    centerTooltip.textContent = 'Property Location';
    centerPin.appendChild(centerTooltip);
    mapContainer.appendChild(centerPin);

    // Add amenity pins
    amenities.forEach(amenity => {
        const pin = document.createElement('div');
        pin.className = 'pin';
        pin.style.left = `${amenity.x}%`;
        pin.style.top = `${amenity.y}%`;
        pin.dataset.id = amenity.id;
        
        const tooltip = document.createElement('div');
        tooltip.className = 'pin-tooltip';
        tooltip.textContent = `${amenity.name} (${amenity.type})`;
        
        pin.appendChild(tooltip);
        mapContainer.appendChild(pin);

        // Hover effect for distance calculator
        pin.addEventListener('mouseenter', () => handlePinHover(amenity));
        pin.addEventListener('mouseleave', resetCalculator);
        
        // Stagger animation
        setTimeout(() => {
            pin.classList.add('active');
        }, Math.random() * 1000 + 500);
    });
}

function handlePinHover(amenity) {
    const calcEngine = document.getElementById('calc-engine');
    
    calcEngine.innerHTML = `
        <div class="calc-title">Neighborhood Matrix Calculator</div>
        <div class="calc-result">
            <span style="color: var(--concrete-gray);">Target:</span>
            <span style="font-weight: 600;">${amenity.name}</span>
        </div>
        <div class="calc-result">
            <span style="color: var(--concrete-gray);">Distance:</span>
            <span style="color: var(--safety-orange); font-weight: 600;">${amenity.distance} miles</span>
        </div>
        <div class="calc-result" style="border: none; padding-bottom: 0;">
            <span style="color: var(--concrete-gray);">Est. Travel Time:</span>
            <span style="color: var(--safety-orange); font-weight: 600;">${amenity.time}</span>
        </div>
    `;
}

function resetCalculator() {
    const calcEngine = document.getElementById('calc-engine');
    calcEngine.innerHTML = `
        <div class="calc-title">Neighborhood Matrix Calculator</div>
        <div class="calc-result" style="border: none;">
            <span style="color: var(--concrete-gray);">Hover over amenities to calculate travel time</span>
        </div>
    `;
}

// Global function to update specs from right panel
window.updateProperty = function(name, price, bed, bath, sqft) {
    const specs = document.getElementById('property-specs');
    if(!specs) return;
    
    specs.querySelector('.spec-header').textContent = name;
    specs.querySelector('.spec-price').textContent = price;
    
    const values = specs.querySelectorAll('.spec-value');
    if(values.length >= 3) {
        values[0].textContent = bed;
        values[1].textContent = bath;
        values[2].textContent = sqft;
    }
}

// Intersection Observer for Scroll Reveal Animations
function initScrollReveal() {
    // Select elements to animate
    const reveals = document.querySelectorAll('.feature-card, .property-card, .metric-item, .vibe-content, .vibe-image, .about-content, .about-visual, .contact-info, .contact-form-container, .section-title');
    
    // Setup initial classes
    reveals.forEach((el, index) => {
        el.classList.add('reveal');
        
        // Stagger delays based on layout context (basic logic)
        if (el.classList.contains('feature-card') || el.classList.contains('metric-item') || el.classList.contains('property-card')) {
            const delay = (index % 4) + 1;
            el.style.transitionDelay = `${delay * 0.15}s`;
        }
    });

    // Create the observer
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        root: null,
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -30px 0px"
    });

    // Start observing
    reveals.forEach(el => revealObserver.observe(el));
}
