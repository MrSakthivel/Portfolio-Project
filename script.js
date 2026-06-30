
// tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab).classList.add('active');
        if (btn.dataset.tab === 'skills') {
            document.querySelectorAll('.bar-fill').forEach(f => { f.style.width = f.dataset.w + '%'; });
        }
    });
});

// reveal on scroll
const reveals = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
}, { threshold: 0.15 });
reveals.forEach(el => obs.observe(el));

// active nav on scroll
const navLinks = document.querySelectorAll('.navlinks a');
const secs = document.querySelectorAll('section, header.hero');
document.addEventListener('scroll', () => {
    let current = '';
    secs.forEach(s => { const r = s.getBoundingClientRect(); if (r.top <= 120 && r.bottom > 120) current = s.id; });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
});
