const projectsData = [
    {
        id: 1,
        title: "Student Management System",
        category: "python",
        image: "https://via.placeholder.com/600x400/1e293b/3b82f6?text=Student+Management",
        tags: ["Python", "Menu-Driven", "Database"],
        description: "A basic menu-driven python project designed for a school. It allows users to seamlessly manage student records, update information, and handle school data efficiently.",
        github: "#", // Add your github link here
        live: "#"    // Add your live project link here if you have one
    }
];

const projectsGrid = document.getElementById('projects-grid');
const searchInput = document.getElementById('project-search');
const filterBtns = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body');
const closeModalBtn = document.querySelector('.close-modal');

// Render Projects
function renderProjects(projects) {
    projectsGrid.innerHTML = '';
    if(projects.length === 0) {
        projectsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">No projects found.</p>';
        return;
    }

    projects.forEach(proj => {
        const card = document.createElement('div');
        card.className = 'project-card reveal active';
        card.innerHTML = `
            <img src="${proj.image}" alt="${proj.title}" class="project-img" loading="lazy">
            <div class="project-info">
                <div class="project-tags">${proj.tags.join(' • ')}</div>
                <h3 class="project-title">${proj.title}</h3>
            </div>
            <div class="project-overlay">
                <button class="btn primary-btn view-btn" data-id="${proj.id}">View Details</button>
                <div class="hero-buttons" style="margin:0; gap: 10px;">
                    <a href="${proj.github}" class="social-links" style="margin:0;"><i class="fab fa-github" style="background:#fff; color:#000; width:35px; height:35px; line-height:35px; border-radius:50%; text-align:center;"></i></a>
                    <a href="${proj.live}" class="social-links" style="margin:0;"><i class="fas fa-external-link-alt" style="background:#fff; color:#000; width:35px; height:35px; line-height:35px; border-radius:50%; text-align:center;"></i></a>
                </div>
            </div>
        `;
        projectsGrid.appendChild(card);
    });

    // Attach modal events
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            openModal(id);
        });
    });
}

// Initial Render
renderProjects(projectsData);

// Search Logic
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
    
    let filtered = projectsData.filter(p => p.title.toLowerCase().includes(term) || p.tags.some(t => t.toLowerCase().includes(term)));
    if (activeFilter !== 'all') {
        filtered = filtered.filter(p => p.category === activeFilter);
    }
    renderProjects(filtered);
});

// Filter Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        const filter = e.target.getAttribute('data-filter');
        const term = searchInput.value.toLowerCase();

        let filtered = projectsData;
        if (filter !== 'all') {
            filtered = filtered.filter(p => p.category === filter);
        }
        if (term) {
            filtered = filtered.filter(p => p.title.toLowerCase().includes(term) || p.tags.some(t => t.toLowerCase().includes(term)));
        }
        renderProjects(filtered);
    });
});

// Modal Logic
function openModal(id) {
    const proj = projectsData.find(p => p.id === id);
    if(!proj) return;
    
    modalBody.innerHTML = `
        <div class="modal-body-content">
            <img src="${proj.image}" alt="${proj.title}">
            <h3>${proj.title}</h3>
            <p style="color: var(--primary-color); font-size: 0.9rem; margin-bottom: 1rem;">${proj.tags.join(' • ')}</p>
            <p>${proj.description}</p>
            <div style="display:flex; gap: 1rem; margin-top: 1.5rem;">
                <a href="${proj.github}" class="btn primary-btn"><i class="fab fa-github"></i> GitHub</a>
                <a href="${proj.live}" class="btn secondary-btn glass"><i class="fas fa-external-link-alt"></i> Live Demo</a>
            </div>
        </div>
    `;
    modal.classList.add('show');
}

closeModalBtn.addEventListener('click', () => modal.classList.remove('show'));
window.addEventListener('click', (e) => {
    if(e.target === modal) modal.classList.remove('show');
});