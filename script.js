function toggleTheme() {
    const body = document.body;
    const button = document.querySelector('.theme-toggle');

    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        button.textContent = '☀️ Light Mode';
        localStorage.setItem('theme', 'dark');
    } else {
        button.textContent = '🌙 Dark Mode';
        localStorage.setItem('theme', 'light');
    }
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);

    section.scrollIntoView({
        behavior: 'smooth'
    });
}

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';

if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    document.querySelector('.theme-toggle').textContent = '☀️ Light Mode';
}