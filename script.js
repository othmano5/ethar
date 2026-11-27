'use strict';

// محتوى المشاريع التجريبية. عدّل النصوص والصور هنا لتخصيص تفاصيل المعرض.
const projects = {
  nabt: {
    title: 'نبت — حياة أكثر خضرة.',
    category: 'متجر إلكتروني · تطوير الويب',
    image: 'assets/images/nabt.webp',
    imageAlt: 'نموذج متجر نبت الإلكتروني للنباتات على حاسوب محمول',
    description: 'تصوّر لمتجر نباتات منزليّة يجعل اكتشاف النبتة المناسبة تجربة هادئة وواضحة. ألوان طبيعية، ومساحات مريحة، وواجهة تضع المنتج في قلب الاهتمام.',
    challenge: 'كيف نسهّل على الزائر اختيار نبتة تناسب مساحته وخبرته؟ يبدأ التصوّر بتصفّح بسيط حسب النوع والعناية، مع معلومات واضحة قبل الشراء.',
    features: ['صفحة رئيسية لعرض النباتات والمجموعات', 'تصوّر لبطاقات منتجات وفلاتر حسب الفئة', 'تصميم متجاوب للهاتف والحاسوب', 'بنية مقترحة لتفاصيل المنتج وسلة المشتريات'],
    member: 'المجال المقترح لايثار قدحنون · الواجهات الأمامية',
    tech: 'HTML / CSS / JavaScript',
    service: 'frontend'
  },
  madar: {
    title: 'مدار — ليوم أكثر وضوحًا.',
    category: 'إدارة المهام · تطبيق ويب',
    image: 'assets/images/madar.webp',
    imageAlt: 'تصوّر لوحة مدار لإدارة المهام والأسبوع مع شاشة هاتف مرافقة',
    description: 'تصوّر لمساحة عمل تجمع المهام والتقويم في مكان واحد. تساعد الطالب أو الفريق الصغير على ترتيب الأولويات ومتابعة ما أُنجز دون تشتيت.',
    challenge: 'كيف نحافظ على ترابط المهام والمواعيد وأعضاء الفريق؟ يقترح المشروع قاعدة بيانات منظّمة وواجهات برمجية واضحة خلف لوحة الاستخدام.',
    features: ['تصوّر للمهام بحسب الحالة والأولوية', 'تقويم أسبوعي ومواعيد للمشاريع', 'نموذج بيانات للمستخدمين والمهام', 'تصميم مقترح لواجهات REST API'],
    member: 'المجال المقترح لكولتان بوشي · الخلفيات وقواعد البيانات',
    tech: 'Node.js / SQL / REST APIs',
    service: 'backend'
  },
  wijha: {
    title: 'وجهة — رحلتك تبدأ بفكرة.',
    category: 'السفر والاكتشاف · تصميم واجهات',
    image: 'assets/images/wijha.webp',
    imageAlt: 'تصوّر واجهات تطبيق وجهة لاكتشاف الوجهات السياحية على هاتفين',
    description: 'دراسة تصوّرية لتجربة اكتشاف أماكن جديدة. تعتمد على الصور الواضحة، ومحتوى سهل المسح، ومسار قصير من الإلهام إلى تفاصيل الوجهة.',
    challenge: 'كيف يتحوّل تصفّح صور السفر إلى قرار واضح؟ يركّز التصميم على تبسيط البحث وترتيب معلومات المكان في خطوات مفهومة.',
    features: ['مسار مقترح لاكتشاف الوجهات والبحث', 'تصميم صفحة تفاصيل المكان', 'مكوّنات واجهة وألوان متناسقة', 'تصوّر لنموذج أولي تفاعلي على Figma'],
    member: 'المجال المقترح لسوزان فلاحة · تصميم تجربة المستخدم',
    tech: 'Figma / UI Design / Prototyping',
    service: 'design'
  }
};

const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const projectCards = [...document.querySelectorAll('[data-project-card]')];
const projectDialog = document.querySelector('#project-dialog');
const messageDialog = document.querySelector('#message-dialog');
const serviceSelect = document.querySelector('#service');
const contactForm = document.querySelector('#contact-form');
const messagePreview = document.querySelector('#message-preview');
const copyStatus = document.querySelector('#copy-status');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let activeProject = null;

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
  menuToggle.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
  mobileNav.hidden = !open;
}

menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) {
    setMenu(false);
    menuToggle.focus();
  }
});

window.matchMedia('(min-width: 641px)').addEventListener('change', event => {
  if (event.matches) setMenu(false);
});

function filterProjects(category) {
  const selectedFilter = filterButtons.find(button => button.dataset.filter === category);
  if (!selectedFilter) return;
  let visibleCount = 0;
  filterButtons.forEach(button => {
    const active = button === selectedFilter;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  projectCards.forEach(card => {
    const visible = category === 'all' || card.dataset.category === category;
    card.hidden = !visible;
    if (visible) visibleCount++;
  });
  document.querySelector('.projects-grid').classList.toggle('is-filtered', category !== 'all');
  document.querySelector('#filter-status').textContent = category === 'all'
    ? `تظهر جميع المشاريع وعددها ${visibleCount}`
    : `تظهر ${visibleCount} من المشاريع في مجال ${selectedFilter.textContent.trim()}`;
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => filterProjects(button.dataset.filter));
});

document.querySelectorAll('[data-member-work]').forEach(button => {
  button.addEventListener('click', () => {
    filterProjects(button.dataset.memberWork);
    document.querySelector('#work').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    filterButtons.find(filter => filter.dataset.filter === button.dataset.memberWork).focus({ preventScroll: true });
  });
});

function openDialog(dialog) {
  if (dialog.open) return;
  dialog.showModal();
  document.body.classList.add('has-dialog');
}

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('close', () => {
    document.body.classList.toggle('has-dialog', Boolean(document.querySelector('dialog[open]')));
  });
  // الإغلاق بالنقر خارج حدود النافذة، مع إبقاء النقر داخل المحتوى دون تأثير.
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) dialog.close();
  });
});

document.querySelectorAll('[data-close-dialog]').forEach(button => {
  button.addEventListener('click', () => document.getElementById(button.dataset.closeDialog).close());
});

function showProject(projectId) {
  const project = projects[projectId];
  if (!project) return;
  activeProject = project;
  const image = document.querySelector('#dialog-image');
  image.src = project.image;
  image.alt = project.imageAlt;
  document.querySelector('#dialog-category').textContent = project.category;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-description').textContent = project.description;
  document.querySelector('#dialog-challenge').textContent = project.challenge;
  document.querySelector('#dialog-member').textContent = project.member;
  document.querySelector('#dialog-tech').textContent = project.tech;
  const featureList = document.querySelector('#dialog-features');
  featureList.replaceChildren(...project.features.map(feature => {
    const item = document.createElement('li');
    item.textContent = feature;
    return item;
  }));
  openDialog(projectDialog);
  projectDialog.querySelector('.dialog-scroll').scrollTop = 0;
}

document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => showProject(button.dataset.project));
});

function chooseService(service) {
  if (![...serviceSelect.options].some(option => option.value === service)) return;
  serviceSelect.value = service;
  document.querySelector('#contact').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  serviceSelect.focus({ preventScroll: true });
}

document.querySelectorAll('[data-service]').forEach(button => {
  button.addEventListener('click', () => chooseService(button.dataset.service));
});

document.querySelector('#similar-project').addEventListener('click', () => {
  if (!activeProject) return;
  const service = activeProject.service;
  projectDialog.close();
  chooseService(service);
  const message = document.querySelector('#message');
  if (!message.value.trim()) {
    message.value = `أرغب في مناقشة فكرة مشابهة لمشروع ${activeProject.title.split(' — ')[0]}، والتفاصيل هي: `;
  }
});

const nameInput = document.querySelector('#full-name');
const messageInput = document.querySelector('#message');

function validateText(input, minimum, errorMessage) {
  input.setCustomValidity(input.value.trim().length < minimum ? errorMessage : '');
}

nameInput.addEventListener('input', () => validateText(nameInput, 2, 'اكتب اسمًا من حرفين على الأقل.'));
messageInput.addEventListener('input', () => validateText(messageInput, 10, 'اكتب 10 أحرف مفيدة على الأقل لوصف فكرتك.'));

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  validateText(nameInput, 2, 'اكتب اسمًا من حرفين على الأقل.');
  validateText(messageInput, 10, 'اكتب 10 أحرف مفيدة على الأقل لوصف فكرتك.');
  if (!contactForm.reportValidity()) return;
  const name = nameInput.value.trim();
  const email = document.querySelector('#email').value.trim();
  const service = serviceSelect.selectedOptions[0].textContent;
  messagePreview.value = [
    'مرحبًا فريق شِفرة،',
    '',
    'لديّ فكرة مشروع وأرغب في مناقشتها معكم.',
    '',
    `الاسم: ${name}`,
    `البريد الإلكتروني: ${email}`,
    `نوع المشروع: ${service}`,
    '',
    'تفاصيل الفكرة:',
    messageInput.value.trim(),
    '',
    'بانتظار الحديث معكم. شكرًا!'
  ].join('\n');
  copyStatus.textContent = '';
  openDialog(messageDialog);
});

document.querySelector('#copy-message').addEventListener('click', async () => {
  const copyButton = document.querySelector('#copy-message');
  copyButton.disabled = true;
  let copied = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(messagePreview.value);
      copied = true;
    }
  } catch {
    // قد يمنع المتصفح النسخ في الملفات المحلية. التحديد اليدوي يبقى متاحًا.
  }
  if (!copied) {
    messagePreview.focus();
    messagePreview.select();
    try { copied = document.execCommand('copy'); } catch { copied = false; }
  }
  copyStatus.textContent = copied
    ? 'تم نسخ الرسالة. يمكنك مشاركتها الآن.'
    : 'تعذّر النسخ التلقائي. النص محدّد؛ انسخه يدويًا أو نزّل الملف.';
  copyButton.disabled = false;
});

document.querySelector('#download-message').addEventListener('click', () => {
  const blob = new Blob(['\uFEFF', messagePreview.value], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'shifra-project-message.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  copyStatus.textContent = 'تم تجهيز ملف الرسالة للتنزيل.';
});

// تحديث الرابط النشط دون التأثير على الوصول المباشر إلى روابط الأقسام.
if ('IntersectionObserver' in window) {
  const navLinks = [...document.querySelectorAll('.desktop-nav a')];
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach(link => {
      const active = link.getAttribute('href') === `#${visible.target.id}`;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-15% 0px -55% 0px', threshold: [0, 0.1, 0.5] });
  navLinks.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section) observer.observe(section);
  });
}

// تبقى النصوص والصور وروابط الأقسام متاحة أيضًا عند تعطيل JavaScript.
document.querySelector('#current-year').textContent = String(new Date().getFullYear());
