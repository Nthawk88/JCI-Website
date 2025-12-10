document.addEventListener('DOMContentLoaded', function() {
    const drones = [
        {
            id: 1,
            name: 'SkyVision X7',
            type: 'professional',
            description: 'The new gold standard for drone cinematography. Used in documentaries, sports documentation, and search-and-rescue missions.',
            featured: true,
            image: 'assets/images/skyvision-x7.jpg'
        },
        {
            id: 2,
            name: 'SkyVision Pro 5',
            type: 'professional',
            description: 'Professional-grade drone with 4K camera and advanced stabilization for filmmakers.',
            featured: true,
            image: 'assets/images/skyvision-pro5.jpg'
        },
        {
            id: 3,
            name: 'SkyVision Cinema X',
            type: 'cinema',
            description: 'Designed specifically for cinematic productions with 8K video capability.',
            featured: true,
            image: 'assets/images/skyvision-cinema-x.jpg'
        },
        {
            id: 4,
            name: 'SkyVision Consumer 3',
            type: 'consumer',
            description: 'Perfect for photography enthusiasts and hobbyists. Easy to use with professional results.',
            featured: true,
            image: 'assets/images/skyvision-consumer3.jpg'
        },
        {
            id: 5,
            name: 'SkyVision Racing R1',
            type: 'racing',
            description: 'High-speed racing drone with FPV capabilities for competitive racing.',
            featured: true,
            image: 'assets/images/skyvision-racing-r1.jpg'
        },
        {
            id: 6,
            name: 'SkyVision Mini',
            type: 'consumer',
            description: 'Compact and portable drone perfect for travel and everyday photography.',
            featured: false,
            image: 'assets/images/skyvision-mini.jpg'
        },
        {
            id: 7,
            name: 'SkyVision Enterprise',
            type: 'professional',
            description: 'Enterprise solution for commercial applications and industrial inspections.',
            featured: false,
            image: 'assets/images/skyvision-enterprise.jpg'
        },
        {
            id: 8,
            name: 'SkyVision Cinema Pro',
            type: 'cinema',
            description: 'Ultimate cinema drone with RAW video recording and professional color grading.',
            featured: false,
            image: 'assets/images/skyvision-cinema-pro.jpg'
        }
    ];

    const dronesGrid = document.getElementById('dronesGrid');
    const dronesList = document.getElementById('dronesList');
    const typeFilters = document.querySelectorAll('.type-filter');

    let currentFilter = 'all';

    function renderDrones(filterType = 'all') {
        const filteredDrones = filterType === 'all'
            ? drones
            : drones.filter(drone => drone.type === filterType);

        const filteredFeatured = filteredDrones
            .filter(d => d.featured)
            .slice(0, 5);
        renderFeaturedDrones(filteredFeatured, filterType);

        renderAllDrones(filteredDrones, filterType);
    }

    function renderFeaturedDrones(featuredDrones, filterType) {
        if (!dronesGrid) return;

        dronesGrid.innerHTML = '';

        if (featuredDrones.length === 0) {
            const empty = document.createElement('p');
            empty.textContent = `No featured drones available for ${filterLabel(filterType)}.`;
            empty.className = 'empty-state';
            dronesGrid.appendChild(empty);
            return;
        }

        featuredDrones.forEach(drone => {
            const card = createDroneCard(drone, true);
            dronesGrid.appendChild(card);
        });
    }

    function renderAllDrones(dronesToRender, filterType) {
        if (!dronesList) return;

        dronesList.innerHTML = '';

        if (dronesToRender.length === 0) {
            const empty = document.createElement('p');
            empty.textContent = `No drones found for ${filterLabel(filterType)}.`;
            empty.className = 'empty-state';
            dronesList.appendChild(empty);
            return;
        }

        dronesToRender.forEach(drone => {
            const item = createDroneListItem(drone);
            dronesList.appendChild(item);
        });
    }

    function filterLabel(filterType) {
        return filterType === 'all'
            ? 'all categories'
            : `${filterType.charAt(0).toUpperCase() + filterType.slice(1)} category`;
    }

    function createDroneCard(drone, isFeatured) {
        const card = document.createElement('div');
        card.className = 'drone-card';
        card.innerHTML = `
            <div class="drone-card-image">
                <img src="${drone.image}" alt="${drone.name}" onerror="this.onerror=null; this.style.display='none'; this.parentElement.innerHTML='🚁';">
            </div>
            <div class="drone-card-content">
                <h3>${drone.name}</h3>
                <p class="drone-card-type">${drone.type.charAt(0).toUpperCase() + drone.type.slice(1)}</p>
                <p class="drone-card-description">${drone.description}</p>
                <div class="drone-card-button">
                    <a href="store.html" class="btn-primary">Buy Now</a>
                </div>
            </div>
        `;
        return card;
    }

    function createDroneListItem(drone) {
        const item = document.createElement('div');
        item.className = 'drone-list-item';
        item.innerHTML = `
            <div class="drone-list-item-image">
                <img src="${drone.image}" alt="${drone.name}" onerror="this.onerror=null; this.style.display='none';">
            </div>
            <div class="drone-list-item-content">
                <h4>${drone.name}</h4>
                <p class="drone-list-item-type">${drone.type.charAt(0).toUpperCase() + drone.type.slice(1)}</p>
                <p class="drone-list-item-description">${drone.description}</p>
            </div>
        `;
        item.addEventListener('click', function() {
            console.log('Viewing drone:', drone.name);
        });
        return item;
    }

    typeFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            typeFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            
            currentFilter = this.getAttribute('data-type');
            renderDrones(currentFilter);
        });
    });

    renderDrones();
});

