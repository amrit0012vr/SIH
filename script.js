// Dark Mode Toggles
document.querySelectorAll('#eggToggleHeader').forEach(toggle => {
    toggle.addEventListener('change', () => {
        document.body.classList.toggle('dark-mode');
    });
});


// Role-based Login Redirection
const studentBtn = document.getElementById('studentLogin');
const facultyBtn = document.getElementById('facultyLogin');

if (studentBtn) {
    studentBtn.addEventListener('click', () => {
        window.location.href = 'index.html';
    });
}

if (facultyBtn) {
    facultyBtn.addEventListener('click', () => {
        window.location.href = 'faculty.html';
    });
}
