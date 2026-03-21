// Hireable Portfolio Script - Professional & Optimized
document.addEventListener('DOMContentLoaded', function() {
  
  // Mobile Navigation Toggle
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
  });

  // Close mobile menu when clicking link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
    });
  });

  // Smooth Scrolling
  document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Typing Effect
  const typedTexts = ['Ankit Kumar', 'Frontend Developer', 'JavaScript Enthusiast'];
  let textIndex = 0;
  let charIndex = 0;
  const typedElement = document.querySelector('.typed-text');
  
  function typeText() {
    if (charIndex <= typedTexts[textIndex].length) {
      typedElement.textContent = typedTexts[textIndex].slice(0, charIndex);
      charIndex++;
      setTimeout(typeText, 100);
    } else {
      setTimeout(() => {
        charIndex = typedTexts[textIndex].length;
        setTimeout(deleteText, 2000);
      }, 1000);
    }
  }
  
  function deleteText() {
    if (charIndex > 0) {
      typedElement.textContent = typedTexts[textIndex].slice(0, charIndex - 1);
      charIndex--;
      setTimeout(deleteText, 50);
    } else {
      textIndex = (textIndex + 1) % typedTexts.length;
      setTimeout(typeText, 500);
    }
  }
  
  typeText();

  // Scroll Animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
  });

  // Stats Counter Animation
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  });
  
  document.querySelector('.about-stats')?.parentElement && statsObserver.observe(document.querySelector('.about-stats')?.parentElement);

  function animateCounters() {
    const counters = document.querySelectorAll('.stat h3');
    counters.forEach(counter => {
      const target = parseFloat(counter.textContent);
      const increment = target / 100;
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = Math.floor(current * 10) / 10;
        }
      }, 30);
    });
  }

// Improved EmailJS Contact Form Handler (Fixed)
  const contactForm = document.getElementById('contactForm');
  if (contactForm && emailjs) {
    // Initialize EmailJS with existing public key
    emailjs.init("dlPe1F3uBXdSNxZZr");
    
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);
      
      // Client-side validation
      if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
        showNotification('Please fill all required fields', 'error');
        return;
      }
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
      }
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;
      
      try {
        const response = await emailjs.send('service_9aepnm9', 'template_tz8q8pf', {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject || 'Portfolio Contact Form',
          message: data.message
        });
        
        console.log('EmailJS Success:', response);
        showNotification('✅ Message sent successfully! I\'ll get back to you soon.', 'success');
        contactForm.reset();
        
      } catch (error) {
        console.error('EmailJS Error:', error);
        showNotification(`❌ Failed to send: ${error.text || error.message}. Check console/dashboard.`, 'error');
      } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    });
  }


  // Notification System
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Auto remove
    setTimeout(() => {
      notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 4000);
  }

  // Particle Background (Performance Optimized)
  initParticleBackground();

});

// Particle Background
  function initParticleBackground() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: 0, y: 0 };
  let time = 0; // For pulsing

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  // Mouse tracking for interaction
  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  class Particle {
    constructor() {
      this.reset();
    }
    
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.baseSize = Math.random() * 2 + 1;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
    }
    
    update() {
      // Mouse attraction (stronger glow near mouse)
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const distance = Math.hypot(dx, dy);
      
      if (distance < 120) {
        this.speedX += dx * 0.015;
        this.speedY += dy * 0.015;
      }
      
      // Gentle drift + friction
      this.speedX *= 0.98;
      this.speedY *= 0.98;
      this.x += this.speedX;
      this.y += this.speedY;
      
      // Boundary wrap
      if (this.x > canvas.width) this.x = 0;
      if (this.x < 0) this.x = canvas.width;
      if (this.y > canvas.height) this.y = 0;
      if (this.y < 0) this.y = canvas.height;
    }
    
    getSize() {
      // Pulsing size for premium feel
      return this.baseSize * (0.8 + 0.4 * Math.sin(time * 0.02 + this.x * 0.01));
    }
    
    draw() {
      const mouseDist = Math.hypot(mouse.x - this.x, mouse.y - this.y);
      
      ctx.save();
      ctx.globalAlpha = 0.6 + 0.3 * (1 - Math.min(1, mouseDist / 120)); // Brighter near mouse
      
      if (mouseDist < 120) {
        // Full glow near mouse only
        ctx.shadowColor = 'rgba(59, 130, 246, 0.7)';
        ctx.shadowBlur = 12;
        ctx.filter = 'blur(0.5px)';
      } else {
        // Simple distant particles
        ctx.shadowBlur = 0;
      }
      
      // Core with light glow
      ctx.fillStyle = '#60a5fa';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.getSize(), 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();
    }
  }

  // Ultra low perf: 40 particles
  for (let i = 0; i < 40; i++) {
    particles.push(new Particle());
  }

  function animate() {
    time += 1;
    
    // Faster trail fade (higher alpha = quicker clear)
    ctx.fillStyle = 'rgba(15, 23, 42, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Update & draw particles
    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });
    
    // Ultra optimized connections: short range, sparse, near mouse only
    const mouseDist = Math.hypot(mouse.x - particles[0]?.x || 0, mouse.y - particles[0]?.y || 0);
    if (mouseDist < 200) { // Only draw near mouse
      for (let i = 0; i < particles.length; i += 4) {
        for (let j = i + 1; j < particles.length; j += 4) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx*dx + dy*dy; // Avoid sqrt perf
          if (distSq < 900) { // 30px sq
            ctx.lineWidth = 1.2;
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.6 - Math.sqrt(distSq)/30})`;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    }
    
    requestAnimationFrame(animate);
  }
  
  animate();
}

// Notification Styles (Injected)
const style = document.createElement('style');
style.textContent = `
  .notification {
    position: fixed;
    top: 20px;
    right: -400px;
    padding: 1rem 1.5rem;
    border-radius: 12px;
    color: white;
    font-weight: 500;
    box-shadow: var(--shadow);
    z-index: 10000;
    transform: translateX(0);
    transition: all 0.3s ease;
  }
  
  .notification.show {
    right: 20px;
  }
  
  .notification-success { background: linear-gradient(135deg, #10b981, #059669); }
  .notification-error { background: linear-gradient(135deg, #ef4444, #dc2626); }
  .notification-info { background: linear-gradient(135deg, #3b82f6, #1d4ed8); }
`;
document.head.appendChild(style);

// Intersection Observer for scroll hints (Performance)
if ('IntersectionObserver' in window) {
  const hintObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
      }
    });
  });
  
  document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0.9';
    hintObserver.observe(section);
  });
}



