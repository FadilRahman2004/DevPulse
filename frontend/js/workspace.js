// ============================================
// API CONFIG
// ============================================

const API_BASE = 'http://localhost:5000/api';

function getAuthHeader() {
    const token = localStorage.getItem('authToken');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
}

// ============================================
// LOAD WORKSPACE DATA
// ============================================

async function loadWorkspaceData() {
    try {
        // Load user's projects
        const projectsResponse = await fetch(`${API_BASE}/users/me/projects`, {
            headers: getAuthHeader()
        });
        
        const applicationsResponse = await fetch(`${API_BASE}/users/me/applications`, {
            headers: getAuthHeader()
        });
        
        if (!projectsResponse.ok || !applicationsResponse.ok) {
            throw new Error('Failed to load workspace data');
        }
        
        const projects = await projectsResponse.json();
        const applications = await applicationsResponse.json();
        
        renderProjects(projects);
        renderApplications(applications);
        
    } catch (error) {
        console.error('Error loading workspace:', error);
        alert('Error loading workspace data');
    }
}

function renderProjects(projects) {
    const container = document.querySelector('.projects-list');
    if (!container) return;
    
    if (projects.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); text-align: center;">No projects yet. Create one to get started!</p>';
        return;
    }
    
    container.innerHTML = projects.map(project => `
        <div class="workspace-project-card" data-status="${project.status}">
            <div class="project-card-header">
                <h3>${project.title}</h3>
                <span class="status-badge ${project.status}">${project.status.charAt(0).toUpperCase() + project.status.slice(1)}</span>
            </div>
            <p class="project-description">${project.description}</p>
            <div class="project-stats">
                <span>👥 ${project.currentMembers}/${project.maxMembers} Members</span>
                <span>⏰ ${new Date(project.deadline).toLocaleDateString()}</span>
            </div>
            <div class="project-actions">
                <button class="action-btn" onclick="viewProjectApplications('${project.id}')">View Applications</button>
                <select class="action-btn" onchange="changeProjectStatus('${project.id}', this.value)">
                    <option value="">Change Status...</option>
                    <option value="recruiting">Recruiting</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                </select>
            </div>
        </div>
    `).join('');
}

function renderApplications(applications) {
    const container = document.querySelector('.applications-list');
    if (!container) return;
    
    if (applications.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); text-align: center;">No applications yet.</p>';
        return;
    }
    
    container.innerHTML = applications.map(app => `
        <div class="application-card">
            <div class="app-header">
                <h3>${app.project?.title || 'Project'}</h3>
                <span class="app-status ${app.status}">${app.status.charAt(0).toUpperCase() + app.status.slice(1)}</span>
            </div>
            <p class="app-submitted">Submitted ${new Date(app.submittedAt).toLocaleDateString()}</p>
            <div class="app-details">
                <p><strong>Project Leader:</strong> ${app.project?.postedBy || 'Unknown'}</p>
                <p><strong>Your Message:</strong> ${app.message || 'No message provided'}</p>
            </div>
            <div class="app-actions">
                <button class="action-btn">View Project</button>
                ${app.status === 'approved' ? '<button class="action-btn">Join Workspace</button>' : ''}
                ${app.status === 'pending' ? '<button class="action-btn danger" onclick="withdrawApplication(\'${app.id}\')">Withdraw</button>' : ''}
            </div>
        </div>
    `).join('');
}

// ============================================
// TAB SWITCHING
// ============================================

function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    const tabEl = document.getElementById(tabName + 'Tab');
    if (tabEl) {
        tabEl.classList.add('active');
    }
    
    if (event) {
        event.target.classList.add('active');
    }
}

// ============================================
// FILTER BY STATUS
// ============================================

function filterByStatus(status) {
    document.querySelectorAll('.status-filter').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    const cards = document.querySelectorAll('.workspace-project-card');
    cards.forEach(card => {
        if (status === 'all' || card.dataset.status === status) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

// ============================================
// PROJECT MANAGEMENT
// ============================================

async function changeProjectStatus(projectId, newStatus) {
    if (!newStatus) return;
    
    try {
        const response = await fetch(`${API_BASE}/projects/${projectId}`, {
            method: 'PUT',
            headers: getAuthHeader(),
            body: JSON.stringify({ status: newStatus })
        });
        
        if (!response.ok) throw new Error('Failed to update project');
        
        alert('Project status updated!');
        loadWorkspaceData();
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

async function viewProjectApplications(projectId) {
    alert('View applications for project ' + projectId);
    // TODO: Implement detailed applications view
}

async function withdrawApplication(appId) {
    if (!confirm('Are you sure you want to withdraw this application?')) return;
    
    alert('Application withdrawn');
    loadWorkspaceData();
}

// ============================================
// MODAL FUNCTIONS
// ============================================

function openCreateProjectModal(event) {
    if (event) event.preventDefault();
    const modal = document.getElementById('createProjectModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeCreateProjectModal() {
    const modal = document.getElementById('createProjectModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

async function handleProjectFormSubmit(form) {
    const projectName = document.getElementById('projectName')?.value || '';
    const projectType = document.getElementById('projectType')?.value || '';

    if (!projectName || !projectType) {
        alert('Please fill in all required fields');
        return;
    }

    const button = form.querySelector('button[type="submit"]');
    if (button) {
        button.disabled = true;
        button.textContent = 'Creating...';
    }

    try {
        const response = await fetch(`${API_BASE}/projects`, {
            method: 'POST',
            headers: getAuthHeader(),
            body: JSON.stringify({
                title: projectName,
                type: projectType,
                description: '',
                maxMembers: 4,
                requiredSkills: [],
                deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
            })
        });

        if (!response.ok) throw new Error('Failed to create project');

        alert('Project created successfully!');
        closeCreateProjectModal();
        form.reset();
        loadWorkspaceData();
        
        if (button) {
            button.disabled = false;
            button.textContent = 'Create Project';
        }
    } catch (error) {
        alert('Error: ' + error.message);
        if (button) {
            button.disabled = false;
            button.textContent = 'Create Project';
        }
    }
}

function goToProfile() {
    if (!localStorage.getItem('authToken')) {
        window.location.href = 'login.html';
    } else {
        window.location.href = 'profile.html';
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

    // Load workspace data
    loadWorkspaceData();
    
    // Set up form
    const projectForm = document.querySelector('.project-form');
    if (projectForm) {
        projectForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleProjectFormSubmit(this);
        });
    }
});
