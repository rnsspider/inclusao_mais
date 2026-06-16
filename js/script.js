document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".carousel img");
    const prevButton = document.getElementById("prev");
    const nextButton = document.getElementById("next");
    const text = document.getElementById("carousel-text");
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('nav');


    //Isso evita erros no caso de os elementos não estarem presentes no HTML.
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    const captions = [
        "Transforme vidas com sua doação",
        "Juntos podemos criar um futuro melhor",
        "Cada ação conta para a inclusão social"
    ];
//Adicionar Verificação de Existência: Verifique se os elementos realmente existem
//  antes de adicionar eventos. Por exemplo:
    if (prevButton && nextButton) {
        prevButton.addEventListener("click", () => {
            stopAutoSlide();
            prevSlide();
            startAutoSlide();
        });
    
        nextButton.addEventListener("click", () => {
            stopAutoSlide();
            nextSlide();
            startAutoSlide();
        });
    }

//Verificar o menuToggle no Carregamento da Página: Adicionar o seguinte após o carregamento
//  da página para garantir que o menuToggle será encontrado:
window.addEventListener("load", () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('nav');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }
});

    let currentSlide = 0;
    const intervalTime = 5000; // Tempo de transição automática (em milissegundos)
    let slideInterval;

    function updateSlide(index) {
        slides.forEach((slide, i) => {
            slide.style.display = i === index ? "block" : "none";   
        });
        text.textContent = captions[index];
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlide(currentSlide);
    }

    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, intervalTime);
    }

    function stopAutoSlide() {
        clearInterval(slideInterval);
    }

    prevButton.addEventListener("click", () => {
        stopAutoSlide();
        prevSlide();
        startAutoSlide();
    });

    nextButton.addEventListener("click", () => {
        stopAutoSlide();
        nextSlide();
        startAutoSlide();
    });

    // Inicializar o carrossel
    updateSlide(currentSlide);
    startAutoSlide();

    // Exibir o menu hambúrguer em telas menores
    function checkScreenSize() {
        if (window.innerWidth <= 768) {
            menuToggle.style.display = 'flex';
            navLinks.classList.remove('active');
        } else {
            menuToggle.style.display = 'none';
            navLinks.classList.add('active');
        }
    }

    window.addEventListener('resize', checkScreenSize);
    checkScreenSize(); // Verificar o tamanho da tela ao carregar a página

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Fechar o menu ao clicar em um link
    const links = document.querySelectorAll('nav a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

});

