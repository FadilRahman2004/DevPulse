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
// LOAD USER PROFILE
// ============================================

async function loadUserProfile() {
    try {
        const response = await fetch(`${API_BASE}/users/me`, {
            headers: getAuthHeader()
        });
        
        if (!response.ok) throw new Error('Failed to load profile');
        
        const user = await response.json();
        
        // Update profile header
        document.getElementById('profileName').textContent = user.fullName;
        document.getElementById('profileBranch').textContent = (user.branch || 'BCE') + ' - ' + (user.year || 3) + ' Year';
        document.getElementById('profileEmail').textContent = user.email;
        
        // Update about tab
        const bioEl = document.querySelector('.profile-section p');
        if (bioEl) bioEl.textContent = user.bio || 'No bio added yet.';
        
        // Update skills
        const skillsContainer = document.querySelector('.skills-container');
        if (skillsContainer && user.skills) {
            skillsContainer.innerHTML = user.skills.map((skill, idx) => `
                <div class="skill-item">
                    <span class="skill-name">${skill}</span>
                    <div class="skill-bar">
                        <div class="skill-level" style="width: ${80 - idx * 10}%"></div>
                    </div>
                </div>
            `).join('');
        }
        
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

// ============================================
// TAB SWITCHING
// ============================================

function switchProfileTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.profile-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.profile-tabs .tab-btn').forEach(btn => {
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
// EDIT PROFILE
// ============================================

function editProfile() {
    const modal = document.getElementById('editProfileModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeEditProfile() {
    const modal = document.getElementById('editProfileModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

async function submitProfileEdit(event) {
    if (event) event.preventDefault();
    
    const fullName = document.querySelector('.edit-profile-form input[name="fullName"]')?.value;
    const bio = document.querySelector('.edit-profile-form textarea')?.value;
    const button = event?.target.querySelector('button[type="submit"]');
    
    if (!fullName) {
        alert('Full name is required');
        return;
    }
    
    if (button) {
        button.disabled = true;
        button.textContent = 'Saving...';
    }
    
    try {
        const response = await fetch(`${API_BASE}/users/me`, {
            method: 'PUT',
            headers: getAuthHeader(),
            body: JSON.stringify({ fullName, bio })
        });
        
        if (!response.ok) throw new Error('Failed to update profile');
        
        const data = await response.json();
        localStorage.setItem('currentUser', JSON.stringify(data.user));
        
        alert('Profile updated successfully!');
        closeEditProfile();
        loadUserProfile();
        
        if (button) {
            button.disabled = false;
            button.textContent = 'Save Changes';
        }
    } catch (error) {
        alert('Error: ' + error.message);
        if (button) {
            button.disabled = false;
            button.textContent = 'Save Changes';
        }
    }
}

// ============================================
// NAVIGATION
// ============================================

function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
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

    // Load user profile
    loadUserProfile();

    // Set up form submission
    const editForm = document.querySelector('.edit-profile-form');
    if (editForm) {
        editForm.addEventListener('submit', submitProfileEdit);
    }

    // Close modal on outside click
    document.getElementById('editProfileModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeEditProfile();
        }
    });

    // Close modal on escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeEditProfile();
        }
    });
});
