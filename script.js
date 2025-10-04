// Menú hamburguesa
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');

    hamburger.addEventListener('click', () => {
      mobileNav.style.display = mobileNav.style.display === 'flex' ? 'none' : 'flex';
    });

// Slider para cambiar de idioma

document.addEventListener('DOMContentLoaded', () => {
    const languageToggles = document.querySelectorAll('.language-toggle');
    const esFlags = document.querySelectorAll('.es-flag');
    const enFlags = document.querySelectorAll('.en-flag');
    const htmlElement = document.documentElement;

    // Función para sincronizar los interruptores y las banderas
    function syncSwitchers(isChecked) {
        languageToggles.forEach(toggle => toggle.checked = isChecked);
        if (isChecked) {
            esFlags.forEach(flag => flag.classList.remove('active'));
            enFlags.forEach(flag => flag.classList.add('active'));
        } else {
            esFlags.forEach(flag => flag.classList.add('active'));
            enFlags.forEach(flag => flag.classList.remove('active'));
        }
    }

    // Función para actualizar textos 
    function updateTexts(lang) {
        document.querySelectorAll('[data-en], [data-es]').forEach(element => {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA' || element.tagName === 'LABEL') {
                if (lang === 'en' && element.dataset.en) {
                    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                        element.placeholder = element.dataset.en;
                    } else if (element.tagName === 'LABEL') {
                        element.textContent = element.dataset.en;
                    }
                } else if (lang === 'es' && element.dataset.es) {
                    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                        element.placeholder = element.dataset.es;
                    } else if (element.tagName === 'LABEL') {
                        element.textContent = element.dataset.es;
                    }
                }
            } else {
                element.textContent = element.dataset[lang] || element.textContent;
            }
        });

        const contactFormLabels = {
            name: { es: 'Nombre', en: 'Name' },
            email: { es: 'Email', en: 'Email' },
            subject: { es: 'Asunto', en: 'Subject' },
            message: { es: 'Mensaje', en: 'Message' }
        };

        for (const key in contactFormLabels) {
            const label = document.querySelector(`label[for="${key}"]`);
            if (label) {
                label.textContent = contactFormLabels[key][lang];
            }
        }

        const downloadCvBtn = document.getElementById('download-cv-btn');
        if (downloadCvBtn) {
            downloadCvBtn.textContent = downloadCvBtn.dataset[lang];
        }
        
        document.querySelectorAll('nav a').forEach(link => {
            link.textContent = link.dataset[lang] || link.textContent;
        });

        document.querySelectorAll('.mobile-nav a').forEach(link => {
            link.textContent = link.dataset[lang] || link.textContent;
        });
    }

    // Configuración inicial del idioma
    const savedLang = localStorage.getItem('lang') || 'es';
    htmlElement.lang = savedLang;
    const isEnglish = savedLang === 'en';
    
    syncSwitchers(isEnglish);
    updateTexts(savedLang);

    // Event listeners para los interruptores
    languageToggles.forEach(toggle => {
        toggle.addEventListener('change', (event) => {
            const isChecked = event.target.checked;
            const currentLang = isChecked ? 'en' : 'es';
            htmlElement.lang = currentLang;
            localStorage.setItem('lang', currentLang);
            
            syncSwitchers(isChecked);
            updateTexts(currentLang);
        });
    });

    // Event listeners para las banderas
    function setLanguage(lang) {
        const isChecked = lang === 'en';
        syncSwitchers(isChecked);
        htmlElement.lang = lang;
        localStorage.setItem('lang', lang);
        updateTexts(lang);
    }
    
    esFlags.forEach(flag => {
        flag.addEventListener('click', () => setLanguage('es'));
    });
    
    enFlags.forEach(flag => {
        flag.addEventListener('click', () => setLanguage('en'));
    });
});