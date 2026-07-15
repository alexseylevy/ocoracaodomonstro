document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Efeito da Navbar ao Rolar ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 2. Animação de Revelação (Scroll Reveal) ---
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('.reveal');
    sections.forEach(section => {
        observer.observe(section);
    });

    // --- 3. Sistema de Folhas Caindo Lentamente ---
    const leavesContainer = document.getElementById('leaves-container');
    const leafIcons = ['🍂', '🍃', '🌿']; // Ícones que representam as folhas

    function createLeaf() {
        const leaf = document.createElement('span');
        leaf.classList.add('leaf');
        
        // Randomiza o ícone
        leaf.innerText = leafIcons[Math.floor(Math.random() * leafIcons.length)];
        
        // Randomiza a posição horizontal (0 a 100% da largura da tela)
        leaf.style.left = Math.random() * 100 + 'vw';
        
        // Randomiza o tamanho
        const size = (Math.random() * 10 + 10) + 'px';
        leaf.style.fontSize = size;
        
        // Randomiza a duração da queda (entre 5s e 10s para ser suave)
        const duration = (Math.random() * 5 + 7) + 's';
        leaf.style.animationDuration = duration;
        
        // Randomiza a opacidade
        leaf.style.opacity = Math.random() * 0.5 + 0.2;

        leavesContainer.appendChild(leaf);

        // Remove a folha após a animação terminar para não pesar o navegador
        setTimeout(() => {
            leaf.remove();
        }, parseFloat(duration) * 1000);
    }

    // Cria uma folha a cada 800ms
    setInterval(createLeaf, 800);

    // --- 4. Scroll Suave para os Links Internos ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70, // Compensa a altura da navbar
                    behavior: 'smooth'
                });
            }
        });
    });
});