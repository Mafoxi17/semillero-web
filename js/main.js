document.addEventListener('DOMContentLoaded', async () => {
    // 1. Initialize Libraries
    lucide.createIcons();
    AOS.init({ once: true, offset: 100, duration: 600 });
    const lightbox = GLightbox({ selector: '.glightbox' });

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('flex');
    });

    // 3. Fetch Data and Populate DOM
    try {
        const response = await fetch('./data/content.json');
        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();

        populateData(data);
        // Refresh icons and animations as we added elements dynamically
        lucide.createIcons();
        lightbox.reload();
        AOS.refresh();

    } catch (error) {
        console.error("No se pudo cargar el archivo JSON:", error);
    }

    // 4. Handle Contact Form
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Gracias por tu mensaje. Nos pondremos en contacto pronto.');
        contactForm.reset();
    });

    const swiper = new Swiper('.heroSwiper', {
        loop: true,
        effect: 'fade',
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
});

function populateData(data) {
    /* HERO */
    document.getElementById('heroTitle').innerHTML = data.semillero.nombre + '<br><span class="text-primary text-5xl md:text-6xl max-w-full truncate block mt-2">' + data.semillero.lema + '</span>';
    document.getElementById('heroSubtitle').textContent = data.semillero.resumen;
    document.getElementById('footerText').textContent = '© ' + new Date().getFullYear() + ' ' + data.semillero.nombre + '. Todos los derechos reservados.';

    /* ABOUT */
    document.getElementById('aboutHistory').textContent = data.sobre_nosotros.historia;
    document.getElementById('aboutMission').textContent = data.sobre_nosotros.mision;
    document.getElementById('aboutVision').textContent = data.sobre_nosotros.vision;

    const linesContainer = document.getElementById('aboutLinesList');
    data.sobre_nosotros.lineas.forEach(linea => {
        linesContainer.innerHTML += `
            <div class="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div class="bg-primary/10 p-2 rounded-full mt-1">
                    <i data-lucide="check-circle" class="w-4 h-4 text-primary"></i>
                </div>
                <div>
                    <h4 class="font-semibold text-foreground">${linea.titulo}</h4>
                    <p class="text-sm text-muted-foreground mt-1">${linea.descripcion}</p>
                </div>
            </div>
        `;
    });

    if (data.sobre_nosotros.objetivos) {
        const objContainer = document.getElementById('aboutObjectivesContainer');
        data.sobre_nosotros.objetivos.forEach((obj, idx) => {
            if (objContainer) {
                objContainer.innerHTML += `
                    <div class="card p-5 hover:-translate-y-1 transition-transform border-t-4 border-t-primary" data-aos="fade-up" data-aos-delay="${idx * 100}">
                        <div class="flex items-start gap-3">
                            <i data-lucide="crosshair" class="w-5 h-5 text-primary shrink-0 mt-1"></i>
                            <p class="text-sm font-medium text-foreground/80">${obj}</p>
                        </div>
                    </div>
                `;
            }
        });
    }

    /* EVENTS */
    const eventsContainer = document.getElementById('eventsContainer');
    data.eventos.proximos.forEach(evento => {
        eventsContainer.innerHTML += `
            <div class="card flex flex-col group overflow-hidden">
                <div class="p-6 flex-1 flex flex-col gap-2">
                    <div class="text-xs font-semibold text-primary mb-2 flex items-center gap-1"><i data-lucide="calendar" class="w-3 h-3"></i> ${evento.fecha}</div>
                    <h3 class="font-bold text-xl leading-tight group-hover:text-primary transition-colors">${evento.titulo}</h3>
                    <p class="text-sm text-muted-foreground line-clamp-3 mt-2 flex-1">${evento.descripcion}</p>
                    <div class="mt-4 pt-4 border-t flex items-center text-sm text-muted-foreground">
                        <i data-lucide="map-pin" class="w-4 h-4 mr-2"></i> ${evento.lugar}
                    </div>
                </div>
            </div>
        `;
    });

    if (data.eventos.pasados) {
        const pastEventsContainer = document.getElementById('pastEventsContainer');
        data.eventos.pasados.forEach((evento, idx) => {
            if (pastEventsContainer) {
                pastEventsContainer.innerHTML += `
                    <div class="card flex flex-col group overflow-hidden bg-muted/30 border-dashed" data-aos="fade-up" data-aos-delay="${idx * 100}">
                        <div class="p-6 flex-1 flex flex-col gap-2">
                            <div class="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1"><i data-lucide="check-square" class="w-3 h-3"></i> Realizado: ${evento.fecha}</div>
                            <h3 class="font-bold text-lg leading-tight">${evento.titulo}</h3>
                            <p class="text-sm text-muted-foreground line-clamp-2 mt-2 flex-1">${evento.descripcion}</p>
                        </div>
                    </div>
                `;
            }
        });
    }

    /* TEAMS */
    const teamsContainer = document.getElementById('teamsContainer');
    data.equipos.forEach((equipo, index) => {
        const integrantesHTML = equipo.integrantes.map(inte => `
            <div class="flex flex-col items-center p-4 bg-background rounded-xl border shadow-sm">
                <div class="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-primary/20 bg-muted">
                    <img src="${inte.foto}" alt="${inte.nombre}" class="w-full h-full object-cover">
                </div>
                <h4 class="font-semibold text-center">${inte.nombre}</h4>
                <p class="text-xs text-muted-foreground text-center mt-1 badge">${inte.rol}</p>
            </div>
        `).join('');

        teamsContainer.innerHTML += `
            <div class="space-y-6" data-aos="${index % 2 === 0 ? 'fade-right' : 'fade-left'}">
                <div class="border-b pb-4">
                    <h3 class="text-2xl font-bold">${equipo.nombre}</h3>
                    <p class="text-muted-foreground">${equipo.descripcion}</p>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    ${integrantesHTML}
                </div>
            </div>
        `;
    });

    /* RESEARCH */
    const researchContainer = document.getElementById('researchContainer');
    data.resultados_investigacion.forEach(res => {
        researchContainer.innerHTML += `
            <div class="card overflow-hidden flex flex-col">
                <div class="h-48 overflow-hidden bg-muted">
                    <img src="${res.imagen}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="${res.proyecto}">
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-bold mb-2">${res.proyecto}</h3>
                    <p class="text-muted-foreground text-sm">${res.descripcion}</p>
                </div>
            </div>
        `;
    });

    /* PRODUCTS */
    const productsContainer = document.getElementById('productsContainer');
    data.productos_academicos.forEach(prod => {
        productsContainer.innerHTML += `
            <div class="bg-primary-foreground/10 border border-primary-foreground/20 rounded-xl p-6 text-left hover:bg-primary-foreground/20 transition-colors">
                <div class="flex justify-between items-start mb-4">
                    <div class="badge bg-primary-foreground text-primary rounded-md px-2 py-1 flex gap-1 items-center">
                        <i data-lucide="${prod.tipo === 'Libro' ? 'book' : 'file-text'}" class="w-3 h-3"></i> ${prod.tipo}
                    </div>
                    <span class="text-sm font-semibold opacity-70">${prod.anio}</span>
                </div>
                <h3 class="font-bold text-lg mb-2">${prod.titulo}</h3>
                <p class="text-sm opacity-80 mb-6 flex items-center gap-2"><i data-lucide="users" class="w-4 h-4"></i> ${prod.autores}</p>
                <a href="${prod.enlace}" target="_blank" download class="text-sm font-medium flex items-center group/link hover:text-white">
                    Ver documento <i data-lucide="arrow-right" class="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform"></i>
                </a>
            </div>
        `;
    });

    /* NOTICIAS */
    if (data.noticias) {
        const newsContainer = document.getElementById('newsContainer');
        data.noticias.forEach((news, idx) => {
            if (newsContainer) {
                newsContainer.innerHTML += `
                    <div class="card overflow-hidden group cursor-pointer" data-aos="fade-up" data-aos-delay="${idx * 100}">
                        <div class="h-48 overflow-hidden relative">
                            <img src="${news.imagen}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="${news.titulo}">
                            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <span class="absolute bottom-3 left-4 text-xs font-medium text-white bg-primary/90 px-2 py-1 rounded">${news.fecha}</span>
                        </div>
                        <div class="p-5">
                            <h3 class="text-lg font-bold mb-2 group-hover:text-primary transition-colors">${news.titulo}</h3>
                            <p class="text-sm text-muted-foreground line-clamp-3">${news.resumen}</p>
                        </div>
                    </div>
                `;
            }
        });
    }

    /* TESTIMONIOS */
    if (data.testimonios) {
        const testContainer = document.getElementById('testimonialsContainer');
        data.testimonios.forEach((test, idx) => {
            if (testContainer) {
                testContainer.innerHTML += `
                    <div class="card p-6 flex flex-col justify-between items-center text-center relative" data-aos="zoom-in" data-aos-delay="${idx * 100}">
                        <i data-lucide="quote" class="w-8 h-8 text-primary/20 absolute top-4 right-4"></i>
                        <p class="text-muted-foreground italic mb-6">"${test.comentario}"</p>
                        <div class="flex items-center gap-3">
                            <img src="${test.avatar}" alt="${test.nombre}" class="w-12 h-12 rounded-full object-cover border-2 border-primary/20">
                            <div class="text-left">
                                <h4 class="font-bold text-sm text-foreground">${test.nombre}</h4>
                                <p class="text-xs text-primary">${test.rol}</p>
                            </div>
                        </div>
                    </div>
                `;
            }
        });
    }

    /* CONVOCATORIAS */
    if (data.convocatorias) {
        const callsContainer = document.getElementById('callsContainer');
        data.convocatorias.forEach((conv, idx) => {
            if (callsContainer) {
                callsContainer.innerHTML += `
                    <div class="card p-5 border-l-4 border-l-primary flex flex-col md:flex-row gap-4 items-start md:items-center justify-between" data-aos="fade-up" data-aos-delay="${idx * 100}">
                        <div class="flex-1">
                            <div class="flex items-center gap-2 mb-2">
                                <span class="badge bg-green-500/10 text-green-600 text-xs px-2 py-0.5 rounded">${conv.estado}</span>
                                <span class="text-xs text-muted-foreground"><i data-lucide="clock" class="w-3 h-3 inline"></i> ${conv.fecha_cierre}</span>
                            </div>
                            <h3 class="font-bold text-lg mb-1">${conv.titulo}</h3>
                            <p class="text-sm text-muted-foreground">${conv.descripcion}</p>
                        </div>
                        <button class="btn btn-outline whitespace-nowrap text-sm h-9">Ver detalles <i data-lucide="chevron-right" class="w-4 h-4 ml-1"></i></button>
                    </div>
                `;
            }
        });
    }

    /* GALLERY */
    const galleryContainer = document.getElementById('galleryContainer');
    data.galeria.forEach(img => {
        galleryContainer.innerHTML += `
            <a href="${img.src}" data-type="image" data-gallery="galleria-principal" class="glightbox block overflow-hidden rounded-xl border bg-muted aspect-square relative group">
                <img src="${img.src}" alt="${img.caption}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-center">
                    <span class="text-white text-sm font-medium"><i data-lucide="zoom-in" class="w-6 h-6 mx-auto mb-2"></i> ${img.caption}</span>
                </div>
            </a>
        `;
    });

    /* CONTACT & FOOTER */
    const contactInfoContainer = document.getElementById('contactInfoContainer');
    contactInfoContainer.innerHTML = `
        <div class="flex items-center gap-4">
            <div class="bg-primary-foreground/10 p-3 rounded-full"><i data-lucide="mail" class="w-5 h-5"></i></div>
            <div><p class="text-sm font-medium opacity-70">Email</p><p class="font-semibold">${data.semillero.correo}</p></div>
        </div>
        <div class="flex items-center gap-4 mt-4">
            <div class="bg-primary-foreground/10 p-3 rounded-full"><i data-lucide="map-pin" class="w-5 h-5"></i></div>
            <div><p class="text-sm font-medium opacity-70">Ubicación</p><p class="font-semibold">${data.semillero.ubicacion}</p></div>
        </div>
    `;

    // Socials
    const socials = document.getElementById('footerSocials');
    for (const [red, link] of Object.entries(data.semillero.redes)) {
        if (link && link !== "#" || link === "#") { // adding all for demo
            const iconName = red === 'facebook' ? 'facebook' :
                red === 'twitter' ? 'twitter' :
                    red === 'instagram' ? 'instagram' : 'linkedin';
            socials.innerHTML += `<a href="${link}" class="text-muted-foreground hover:text-foreground transition-colors"><i data-lucide="${iconName}" class="w-5 h-5"></i></a>`;
        }
    }
}
