
document.querySelectorAll('.nav-menu a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }

        document.querySelector('.nav-menu').classList.remove('active');
        document.querySelector('.burger').classList.remove('active');
    });
});


document.querySelector('.burger').addEventListener('click', () => {
    document.querySelector('.nav-menu').classList.toggle('active');
    document.querySelector('.burger').classList.toggle('active');
});


document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const toggle = document.getElementById('theme-toggle');
    toggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});


const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});


document.querySelectorAll('.skill').forEach(skill => {
    skill.addEventListener('mouseenter', () => {
        skill.style.background = '#764ba2';
    });
    skill.addEventListener('mouseleave', () => {
        skill.style.background = '#667eea';
    });
});


const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target.querySelector('.progress-bar');
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.skill').forEach(skill => {
    skillObserver.observe(skill);
});


document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    alert(`Спасибо, ${name}! Ваше сообщение отправлено. Email: ${email}, Сообщение: ${message}`);
    this.reset();
});


const heroText = "Привет, я Доменик Бодров";
let i = 0;
const heroH2 = document.querySelector('#hero h2');
const typeWriter = () => {
    if (i < heroText.length) {
        heroH2.innerHTML += heroText.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
};
typeWriter();