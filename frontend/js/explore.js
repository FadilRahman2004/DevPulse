// ============================================
// API CONFIG
// ============================================

const API_BASE = 'http://localhost:5000/api';
let allProjects = [];

function getAuthHeader() {
    const token = localStorage.getItem('authToken');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
}

// ============================================
// LOAD PROJECTS
// ============================================

async function loadProjects() {
    try {
        const response = await fetch(`${API_BASE}/projects`);
        if (!response.ok) throw new Error('Failed to load projects');
        allProjects = await response.json();
        renderProjects(allProjects);
    } catch (error) {
        console.error('Error loading projects:', error);
        document.body.innerHTML += '<p style="color: red; text-align: center;">Failed to load projects. Make sure the backend is running.</p>';
    }
}

function renderProjects(projects) {
    const container = document.querySelector('.projects-grid');
    if (!container) return;
    
    container.innerHTML = projects.map(project => `
        <div class="project-card" onclick="viewProjectDetails('${project.id}')">
            <h3>${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-meta">
                <span class="badge ${project.type.toLowerCase()}">${project.type}</span>
                <span class="members">👥 ${project.currentMembers}/${project.maxMembers}</span>
            </div>
            <div class="project-deadline">⏰ ${new Date(project.deadline).toLocaleDateString()}</div>
        </div>
    `).join('');
}

// ============================================
// FILTER & SEARCH
// ============================================

function toggleFilterPanel() {
    const panel = document.getElementById('filterPanel');
    if (panel) panel.classList.toggle('show');
}

function resetFilters() {
    document.querySelectorAll('.filter-checkbox input').forEach(cb => cb.checked = false);
    document.getElementById('searchInput').value = '';
    renderProjects(allProjects);
    const resultCount = document.querySelector('.results-info');
    if (resultCount) resultCount.textContent = `Showing ${allProjects.length} projects`;
}

function filterProjects() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const typeFilters = Array.from(document.querySelectorAll('input[name="type"]:checked')).map(cb => cb.value);
    
    const filtered = allProjects.filter(project => {
        const matchesSearch = !searchTerm || 
                            project.title.toLowerCase().includes(searchTerm) ||
                            project.description.toLowerCase().includes(searchTerm);
        
        const matchesType = typeFilters.length === 0 || typeFilters.includes(project.type);
        
        return matchesSearch && matchesType;
    });
    
    renderProjects(filtered);
    const resultCount = document.querySelector('.results-info');
    if (resultCount) resultCount.textContent = `Showing ${filtered.length} projects`;
}

function sortProjects() {
    const sortValue = document.getElementById('sortBy')?.value || 'newest';
    let sorted = [...allProjects];
    
    if (sortValue === 'deadline') {
        sorted.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    } else if (sortValue === 'members') {
        sorted.sort((a, b) => b.currentMembers - a.currentMembers);
    }
    
    renderProjects(sorted);
}

// ============================================
// PROJECT DETAILS MODAL
// ============================================

async function viewProjectDetails(projectId) {
    try {
        const response = await fetch(`${API_BASE}/projects/${projectId}`);
        if (!response.ok) throw new Error('Failed to load project');
        const project = await response.json();
        
        const modal = document.getElementById('projectModal');
        if (!modal) return;
        
        document.getElementById('projectTitle').textContent = project.title;
        document.getElementById('projectDesc').textContent = project.description;
        document.getElementById('projectType').textContent = project.type;
        document.getElementById('projectMembers').textContent = `${project.currentMembers}/${project.maxMembers}`;
        document.getElementById('projectDeadline').textContent = new Date(project.deadline).toLocaleDateString();
        document.getElementById('projectSkills').textContent = (project.requiredSkills || []).join(', ') || 'Not specified';
        
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Store current project ID for application
        modal.dataset.projectId = projectId;
    } catch (error) {
        alert('Error loading project details: ' + error.message);
    }
}

function closeProjectDetails() {
    const modal = document.getElementById('projectModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

// ============================================
// APPLY TO PROJECT
// ============================================

function openApplicationForm() {
    const modal = document.getElementById('projectModal');
    if (!modal || !modal.dataset.projectId) return;
    
    const appModal = document.getElementById('applicationModal');
    if (appModal) {
        appModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeApplicationModal() {
    const appModal = document.getElementById('applicationModal');
    if (appModal) {
        appModal.classList.remove('show');
    }
}

async function applyToProject(event) {
    if (event) event.preventDefault();
    
    const modal = document.getElementById('projectModal');
    const projectId = modal.dataset.projectId;
    const message = document.getElementById('applicationMessage')?.value || '';
    const button = event?.target.querySelector('button[type="submit"]');
    
    if (button) {
        button.disabled = true;
        button.textContent = 'Applying...';
    }
    
    try {
        const response = await fetch(`${API_BASE}/projects/${projectId}/apply`, {
            method: 'POST',
            headers: getAuthHeader(),
            body: JSON.stringify({ message })
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Application failed');
        }
        
        alert('Application submitted successfully!');
        closeApplicationModal();
        closeProjectDetails();
        
        if (button) {
            button.disabled = false;
            button.textContent = 'Submit Application';
        }
    } catch (error) {
        alert('Error: ' + error.message);
        if (button) {
            button.disabled = false;
            button.textContent = 'Submit Application';
        }
    }
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (!localStorage.getItem('authToken')) {
        window.location.href = 'login.html';
        return;
    }
    
    // Load projects
    loadProjects();
    
    // Set up event listeners
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', filterProjects);
    }
    
    const filterCheckboxes = document.querySelectorAll('input[name="type"]');
    filterCheckboxes.forEach(cb => {
        cb.addEventListener('change', filterProjects);
    });
    
    // Close modals on outside click
    document.addEventListener('click', function(e) {
        const projectModal = document.getElementById('projectModal');
        const appModal = document.getElementById('applicationModal');
        
        if (projectModal && e.target === projectModal) {
            closeProjectDetails();
        }
        if (appModal && e.target === appModal) {
            closeApplicationModal();
        }
    });
    
    // Close on escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeApplicationModal();
            closeProjectDetails();
        }
    });
});
    document.getElementById('resultsCount').textContent = `Showing ${visibleCount} projects`;
}

function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.querySelectorAll('.filter-checkbox input').forEach(cb => cb.checked = false);
    filterProjects();
}

function sortProjects() {
    const sortBy = document.getElementById('sortSelect').value;
    const grid = document.getElementById('projectsGrid');
    const cards = Array.from(grid.querySelectorAll('.project-card'));
    
    // Sort based on selection
    cards.sort((a, b) => {
        switch(sortBy) {
            case 'deadline':
                return a.querySelector('.project-meta').textContent.localeCompare(
                       b.querySelector('.project-meta').textContent);
            case 'popular':
                return parseInt(b.querySelector('.meta-item').textContent) -
                       parseInt(a.querySelector('.meta-item').textContent);
            default:
                return 0;
        }
    });
    
    // Re-append sorted cards
    cards.forEach(card => grid.appendChild(card));
}

// ============================================
// PROJECT DETAILS MODAL
// ============================================

function viewProjectDetails(cardElement) {
    const title = cardElement.querySelector('.project-title').textContent;
    const description = cardElement.querySelector('.project-description').textContent;
    const skills = Array.from(cardElement.querySelectorAll('.skill-tag'))
        .map(s => s.textContent);
    
    document.getElementById('modalProjectTitle').textContent = title;
    document.getElementById('modalProjectDescription').textContent = description;
    
    const skillsContainer = document.getElementById('modalSkills');
    skillsContainer.innerHTML = skills.map(s => `<span class="skill-tag">${s}</span>`).join('');
    
    const modal = document.getElementById('projectDetailsModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeProjectDetails() {
    const modal = document.getElementById('projectDetailsModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function applyToProject() {
    closeProjectDetails();
    const modal = document.getElementById('applicationModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// ============================================
// APPLICATION MODAL
// ============================================

function closeApplicationModal() {
    const modal = document.getElementById('applicationModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function submitApplication(event) {
    event.preventDefault();
    
    const message = document.getElementById('applicationMessage').value;
    const availability = document.getElementById('availability').value;
    
    console.log('Application submitted:', {
        message: message,
        availability: availability
    });
    
    alert('Application submitted! The project leader will review your application.');
    closeApplicationModal();
    document.querySelector('.application-form').reset();
}

// ============================================
// MODAL CLOSE ON ESCAPE & OUTSIDE CLICK
// ============================================

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeProjectDetails();
        closeApplicationModal();
    }
});

window.addEventListener('click', function(event) {
    const projectModal = document.getElementById('projectDetailsModal');
    const appModal = document.getElementById('applicationModal');
    
    if (event.target === projectModal) {
        closeProjectDetails();
    }
    if (event.target === appModal) {
        closeApplicationModal();
    }
});

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('Explore page loaded');
    filterProjects();
});
