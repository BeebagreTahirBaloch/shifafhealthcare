'use strict';
(() => {
  const profiles = [{
    name: 'Dr. Saeed Amjid',
    title: 'Medical Officer — Internal Medicine',
    subtitle: 'Online Consultation Physician',
    image: 'assets/dr-saeed-amjid.jpeg',
    alt: 'Dr. Saeed Amjid, physician',
    experience: '2 years at Indus Hospital Health Network',
    summary: 'Medical Officer in Internal Medicine, with clinical experience in outpatient, inpatient, high-dependency and intensive care. Offers online consultations for acute illness, chronic disease management and diagnostic review.',
    specialties: ['General & internal medicine', 'Chronic disease management', 'Lab report & diagnostic review', 'Post-discharge follow-up', 'Preventive health & primary care']
  }];
  const grid = document.querySelector('#doctor-grid');
  for (const doctor of profiles) {
    const article = document.createElement('article'); article.className = 'doctor-card';
    const portrait = document.createElement('a'); portrait.className = 'doctor-portrait';
    portrait.href = 'assets/dr-saeed-amjid-profile.pdf';
    portrait.target = '_blank';
    portrait.rel = 'noopener noreferrer';
    portrait.setAttribute('aria-label', 'Open Dr. Saeed Amjid’s physician profile PDF');
    const img = document.createElement('img'); img.src = doctor.image; img.alt = doctor.alt; img.loading = 'lazy'; portrait.append(img);
    const body = document.createElement('div'); body.className = 'doctor-card-body';
    const kicker = document.createElement('p'); kicker.className = 'doctor-kicker'; kicker.textContent = doctor.subtitle;
    const name = document.createElement('h3'); name.textContent = doctor.name;
    const role = document.createElement('p'); role.className = 'doctor-role'; role.textContent = doctor.title;
    const experience = document.createElement('p'); experience.className = 'doctor-experience'; experience.textContent = doctor.experience;
    const summary = document.createElement('p'); summary.className = 'doctor-summary'; summary.textContent = doctor.summary;
    const specialHeading = document.createElement('h4'); specialHeading.textContent = 'Consultation areas';
    const list = document.createElement('ul'); list.className = 'doctor-specialties';
    for (const specialty of doctor.specialties) { const li = document.createElement('li'); li.textContent = specialty; list.append(li); }
    const book = document.createElement('a'); book.className = 'button button-primary'; book.href = 'index.html#booking'; book.textContent = 'Book a Consultation';
    body.append(kicker, name, role, experience, summary, specialHeading, list, book);
    article.append(portrait, body); grid.append(article);
  }
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
