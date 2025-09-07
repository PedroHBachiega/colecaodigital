// Intersection Observer para animações de scroll
export function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observar elementos com classes de animação
  const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
  animatedElements.forEach(el => observer.observe(el));
}

// Efeito de parallax suave
export function initParallax() {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax');
    
    parallaxElements.forEach(element => {
      const speed = element.dataset.speed || 0.5;
      element.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });
}

// Efeito de digitação para títulos
export function initTypewriterEffect() {
  const typewriterElements = document.querySelectorAll('.typewriter');
  
  typewriterElements.forEach(element => {
    const text = element.textContent;
    element.textContent = '';
    element.style.borderRight = '2px solid';
    
    let i = 0;
    const typeInterval = setInterval(() => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(typeInterval);
        element.style.borderRight = 'none';
      }
    }, 100);
  });
}

// Efeito de contador animado
export function initCounters() {
  const counters = document.querySelectorAll('.counter');
  
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const duration = 2000; // 2 segundos
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
      current += increment;
      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };
    
    updateCounter();
  });
}

// Efeito de hover 3D para cards
export function init3DHover() {
  const cards = document.querySelectorAll('.card-3d');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

// Efeito de partículas flutuantes
export function initFloatingParticles() {
  const particleContainer = document.createElement('div');
  particleContainer.className = 'floating-particles';
  particleContainer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: -1;
    overflow: hidden;
  `;
  
  document.body.appendChild(particleContainer);
  
  for (let i = 0; i < 20; i++) {
    createParticle(particleContainer);
  }
}

function createParticle(container) {
  const particle = document.createElement('div');
  particle.className = 'particle';
  particle.style.cssText = `
    position: absolute;
    width: 4px;
    height: 4px;
    background: rgba(255, 204, 0, 0.3);
    border-radius: 50%;
    animation: float-particle ${Math.random() * 10 + 10}s linear infinite;
    left: ${Math.random() * 100}%;
    top: ${Math.random() * 100}%;
  `;
  
  container.appendChild(particle);
  
  // Remover partícula após a animação
  setTimeout(() => {
    if (particle.parentNode) {
      particle.parentNode.removeChild(particle);
      createParticle(container);
    }
  }, 15000);
}

// Efeito de cursor personalizado
export function initCustomCursor() {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    background: rgba(255, 204, 0, 0.5);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: all 0.1s ease;
    mix-blend-mode: difference;
  `;
  
  document.body.appendChild(cursor);
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
  });
  
  // Efeito de hover em botões
  const buttons = document.querySelectorAll('button, a, .btn-hover');
  buttons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(2)';
      cursor.style.background = 'rgba(255, 204, 0, 0.8)';
    });
    
    btn.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      cursor.style.background = 'rgba(255, 204, 0, 0.5)';
    });
  });
}

// Efeito de loading progressivo
export function initProgressiveLoading() {
  const loadingBars = document.querySelectorAll('.loading-bar');
  
  loadingBars.forEach(bar => {
    const progress = bar.dataset.progress || 0;
    const duration = 2000; // 2 segundos
    
    setTimeout(() => {
      bar.style.width = progress + '%';
      bar.style.transition = `width ${duration}ms ease-in-out`;
    }, 100);
  });
}

// Efeito de texto revelado
export function initRevealText() {
  const revealElements = document.querySelectorAll('.reveal-text');
  
  revealElements.forEach(element => {
    const text = element.textContent;
    element.innerHTML = '';
    
    [...text].forEach((char, index) => {
      const span = document.createElement('span');
      span.textContent = char;
      span.style.cssText = `
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.1s ease;
        transition-delay: ${index * 0.05}s;
        display: inline-block;
        ${char === ' ' ? 'width: 0.3em; flex-shrink: 0;' : ''}
        ${char === '\n' ? 'width: 100%; height: 0;' : ''}
      `;
      element.appendChild(span);
    });
    
    // Revelar texto quando visível
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const spans = entry.target.querySelectorAll('span');
          spans.forEach(span => {
            span.style.opacity = '1';
            span.style.transform = 'translateY(0)';
          });
        }
      });
    });
    
    observer.observe(element);
  });
}

// Inicializar todos os efeitos quando o DOM estiver carregado
export function initAllEffects() {
  if (typeof window !== 'undefined') {
    // Aguardar o DOM estar pronto
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        initScrollAnimations();
        initParallax();
        initTypewriterEffect();
        initCounters();
        init3DHover();
        initFloatingParticles();
        initCustomCursor();
        initProgressiveLoading();
        initRevealText();
      });
    } else {
      initScrollAnimations();
      initParallax();
      initTypewriterEffect();
      initCounters();
      init3DHover();
      initFloatingParticles();
      initCustomCursor();
      initProgressiveLoading();
      initRevealText();
    }
  }
}
