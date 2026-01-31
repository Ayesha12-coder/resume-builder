// DOM Elements
const deleteModal = document.getElementById('deleteModal');
const previewModal = document.getElementById('previewModal');
const closeModalBtns = document.querySelectorAll('.close-modal');
const cancelBtn = document.querySelector('.btn-cancel');
const deleteBtn = document.querySelector('.btn-delete');
const resumePreviewContainer = document.getElementById('resumePreviewContainer');
const downloadModalBtn = document.querySelector('.btn-download-modal');
const editModalBtn = document.querySelector('.btn-edit-modal');

// Search functionality
const searchInput = document.querySelector('.search-input');
searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    const resumeCards = document.querySelectorAll('.resume-card');
    
    resumeCards.forEach(card => {
        const title = card.querySelector('.resume-title').textContent.toLowerCase();
        const description = card.querySelector('.resume-description').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

// Filter functionality
const filterSelect = document.querySelector('.filter-select');
filterSelect.addEventListener('change', function() {
    const filterValue = this.value;
    const resumeCards = Array.from(document.querySelectorAll('.resume-card'));
    
    switch(filterValue) {
        case 'Sort by: Recent':
            // Simulate sorting by date
            resumeCards.sort((a, b) => {
                const dateA = new Date(a.querySelector('.resume-date').textContent.replace('Created: ', ''));
                const dateB = new Date(b.querySelector('.resume-date').textContent.replace('Created: ', ''));
                return dateB - dateA;
            });
            break;
        case 'Sort by: Name':
            resumeCards.sort((a, b) => {
                const titleA = a.querySelector('.resume-title').textContent;
                const titleB = b.querySelector('.resume-title').textContent;
                return titleA.localeCompare(titleB);
            });
            break;
        case 'Sort by: Last Modified':
            // Simulate sorting by modification
            resumeCards.sort(() => Math.random() - 0.5); // Random for demo
            break;
    }
    
    // Reorder in DOM
    const resumesGrid = document.getElementById('resumesGrid');
    resumesGrid.innerHTML = '';
    resumeCards.forEach(card => {
        resumesGrid.appendChild(card);
    });
});

// Resume actions
let currentResumeId = null;

function viewResume(id) {
    currentResumeId = id;
    
    // Update preview with resume data
    updateResumePreview(id);
    
    // Show modal
    previewModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function editResume(id) {
    alert(`Editing resume #${id}. Redirecting to editor...`);
    // In a real app, this would redirect to the resume builder with resume data
    // window.location.href = `resume-builder.html?resumeId=${id}`;
}

function downloadResume(id) {
    // Simulate download
    const resumeTitle = document.querySelector(`.resume-card:nth-child(${id}) .resume-title`).textContent;
    
    // Create download link
    const link = document.createElement('a');
    link.href = '#';
    link.download = `${resumeTitle.replace(/\s+/g, '_')}_Resume.pdf`;
    
    // Simulate download
    link.click();
    
    // Show success message
    showNotification(`Resume "${resumeTitle}" is being downloaded as PDF`, 'success');
    
    // Update download count
    const downloadSpan = document.querySelector(`.resume-card:nth-child(${id}) .resume-meta span:nth-child(2)`);
    const currentCount = parseInt(downloadSpan.textContent.match(/\d+/)[0]);
    downloadSpan.innerHTML = `<i class="fas fa-download"></i> Downloaded: ${currentCount + 1} times`;
}

function deleteResume(id) {
    currentResumeId = id;
    const resumeTitle = document.querySelector(`.resume-card:nth-child(${id}) .resume-title`).textContent;
    
    // Update modal message
    deleteModal.querySelector('p').textContent = `Are you sure you want to delete "${resumeTitle}"? This action cannot be undone.`;
    
    // Show modal
    deleteModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Modal functionality
closeModalBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        deleteModal.style.display = 'none';
        previewModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
});

cancelBtn.addEventListener('click', function() {
    deleteModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

deleteBtn.addEventListener('click', function() {
    if (currentResumeId) {
        const resumeCard = document.querySelector(`.resume-card:nth-child(${currentResumeId})`);
        const resumeTitle = resumeCard.querySelector('.resume-title').textContent;
        
        // Remove from DOM with animation
        resumeCard.style.transform = 'scale(0.8)';
        resumeCard.style.opacity = '0';
        
        setTimeout(() => {
            resumeCard.remove();
            showNotification(`Resume "${resumeTitle}" deleted successfully`, 'success');
            
            // Update total count
            const totalCount = document.querySelector('.stat-card:nth-child(1) h3');
            totalCount.textContent = parseInt(totalCount.textContent) - 1;
        }, 300);
    }
    
    deleteModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Download from modal
downloadModalBtn.addEventListener('click', function() {
    downloadResume(currentResumeId);
    previewModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Edit from modal
editModalBtn.addEventListener('click', function() {
    editResume(currentResumeId);
    previewModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target === deleteModal) {
        deleteModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    if (e.target === previewModal) {
        previewModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Update resume preview function
function updateResumePreview(id) {
    const resumeCard = document.querySelector(`.resume-card:nth-child(${id})`);
    if (!resumeCard) return;
    
    const title = resumeCard.querySelector('.resume-title').textContent;
    const description = resumeCard.querySelector('.resume-description').textContent;
    const badge = resumeCard.querySelector('.resume-badge').textContent;
    
    // Sample resume data (in real app, this would come from database)
    const sampleData = {
        1: {
            name: "John Doe",
            title: "Senior Software Developer",
            summary: "Experienced software developer with 8+ years in web application development. Skilled in JavaScript, React, Node.js, and cloud technologies. Passionate about creating efficient, scalable solutions.",
            contact: "john.doe@example.com | (555) 123-4567 | San Francisco, CA",
            experience: [
                {
                    position: "Senior Software Developer",
                    company: "Tech Solutions Inc.",
                    duration: "Jan 2020 - Present",
                    description: "Led a team of 5 developers in creating enterprise-level applications. Improved system performance by 40% through optimization techniques."
                }
            ],
            skills: ["JavaScript", "React", "Node.js", "AWS", "Python", "Docker", "Git", "Agile Methodology"]
        },
        2: {
            name: "Jane Smith",
            title: "Marketing Manager",
            summary: "Creative marketing professional with 6+ years of experience in digital marketing, brand strategy, and campaign management.",
            contact: "jane.smith@example.com | (555) 987-6543 | New York, NY",
            experience: [
                {
                    position: "Marketing Manager",
                    company: "Creative Agency Ltd.",
                    duration: "Mar 2019 - Present",
                    description: "Managed digital marketing campaigns with $2M+ budget. Increased social media engagement by 150%."
                }
            ],
            skills: ["Digital Marketing", "SEO", "Social Media", "Content Strategy", "Analytics", "Brand Management"]
        }
    };
    
    const data = sampleData[id] || sampleData[1];
    
    // Update preview content
    const previewHTML = `
        <div class="resume-preview">
            <div class="preview-header">
                <h2 class="preview-name">${data.name}</h2>
                <h3 class="preview-title">${data.title}</h3>
                <p style="color: #6b7280; margin-top: 5px;">Template: ${badge}</p>
            </div>
            <div class="preview-section">
                <h4>Contact Information</h4>
                <p>${data.contact}</p>
            </div>
            <div class="preview-section">
                <h4>Professional Summary</h4>
                <p>${data.summary}</p>
            </div>
            <div class="preview-section">
                <h4>Work Experience</h4>
                ${data.experience.map(exp => `
                    <div class="preview-item">
                        <h5>${exp.position} - ${exp.company}</h5>
                        <p class="preview-duration">${exp.duration}</p>
                        <p>${exp.description}</p>
                    </div>
                `).join('')}
            </div>
            <div class="preview-section">
                <h4>Skills</h4>
                <div class="skills-preview">
                    ${data.skills.map(skill => `<span>${skill}</span>`).join('')}
                </div>
            </div>
            <div class="preview-section">
                <h4>About This Resume</h4>
                <p><strong>Template:</strong> ${badge} Style</p>
                <p><strong>Description:</strong> ${description}</p>
            </div>
        </div>
    `;
    
    resumePreviewContainer.innerHTML = previewHTML;
}

// Notification system
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        notification.remove();
    });
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${type === 'success' ? '#10b981' : '#dc2626'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', function() {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers to all action buttons
    document.querySelectorAll('.view-btn, .edit-btn, .download-btn, .delete-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
    
    // Make entire resume card clickable (for mobile)
    document.querySelectorAll('.resume-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.resume-card-actions')) {
                const id = Array.from(this.parentNode.children).indexOf(this) + 1;
                viewResume(id);
            }
        });
    });
    
    // Update total resume count based on actual cards
    const totalCards = document.querySelectorAll('.resume-card').length;
    document.querySelector('.stat-card:nth-child(1) h3').textContent = totalCards;
});