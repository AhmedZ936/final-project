const courses = [
    { title: "Automation Track",  desc: "Master n8n, Make.com, and AI agents.",     level: "Intermediate", duration: "6 Weeks", tag: "🤖 Automation" },
    { title: "Python Backend",    desc: "Build APIs with Python from zero.",          level: "Beginner",     duration: "8 Weeks", tag: "🐍 Python"     },
    { title: "AI Engineering",    desc: "LLMs, vector DBs, and AI pipelines.",       level: "Advanced",     duration: "10 Weeks", tag: "🧠 AI"         }
  ];

  function renderCourses() {
    const container = document.getElementById('courses-container');
    if (!container) return;
  
    courses.forEach(function(course) {
      const card = document.createElement('div');
      card.className = 'col-md-4';
      card.innerHTML = `
        <div class="course-card p-4 h-100">
          <span class="course-tag">${course.tag}</span>
          <h5 class="text-gold mt-3 mb-2">${course.title}</h5>
          <p class="text-ash mb-4">${course.desc}</p>
          <div class="d-flex justify-content-between mt-auto">
            <small class="text-ash">⏱ ${course.duration}</small>
            <small class="text-ash">📊 ${course.level}</small>
          </div>
          <a href="../pages/courses.html" class="btn-pill d-block text-center mt-3">View Track</a>
        </div>
      `;
      container.appendChild(card);
    });
  }
  
  function validateSignup() {
    const form = document.getElementById('signupForm');
    if (!form) return;
  
    form.addEventListener('submit', function(e) {
      e.preventDefault();
  
      const name     = document.getElementById('nameInput');
      const email    = document.getElementById('emailInput');
      const password = document.getElementById('passwordInput');
      const track    = document.getElementById('trackSelect');
      const terms    = document.getElementById('termsCheck');
  
      let valid = true;
  
      document.querySelectorAll('.error-msg').forEach(function(el) { el.textContent = ''; });
      document.querySelectorAll('.form-input').forEach(function(el) { el.classList.remove('input-error'); });
  
      if (name.value.trim().length < 2) {
        document.getElementById('nameError').textContent = 'Please enter your full name.';
        name.classList.add('input-error');
        valid = false;
      }
      const emailRagex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRagex.test(email.value.trim())){
        document.getElementById('emailError').textContent = 'Enter a valid email address.';
        email.classList.add('input-error');
        valid = false;

      }
      if (password.value.length < 8) {
        document.getElementById('passwordError').textContent = 'Password must be at least 8 characters.';
        password.classList.add('input-error');
        valid = false;
      }
      if (track.value === '') {
        document.getElementById('trackError').textContent = 'Please select a track.';
        track.classList.add('input-error');
        valid = false;
      }
      if (!terms.checked) {
        document.getElementById('termsError').textContent = 'You must accept the terms.';
        valid = false;
      }
  
      if (valid) {
        const successMsg = document.getElementById('successMsg');
        successMsg.classList.remove('d-none');
        form.reset();

        setTimeout(function(){
          successMsg.classList.add('d-done');
        }, 4000);
      }
    });
  }

  function initFAQ() {
    const questions = document.querySelectorAll('.faq-question');
    if (questions.length === 0) return;
  
    questions.forEach(function(btn) {
      btn.addEventListener('click', function() {
        const answer = this.nextElementSibling;
        const isOpen = this.classList.contains('open');
  
        document.querySelectorAll('.faq-question').forEach(function(q) {
          q.classList.remove('open');
          q.nextElementSibling.classList.remove('open');
        });
  
        if (!isOpen) {
          this.classList.add('open');
          answer.classList.add('open');
        }
      });
    });
  }
  
  function initNavbar() {
    const navbar = document.querySelector('.navbar-custom');
    if (!navbar) return;
  
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10,8,4,0.97)';
        navbar.style.boxShadow = '0 4px 20px rgba(201,168,76,0.1)';
      } else {
        navbar.style.background = 'var(--ink)';
        navbar.style.boxShadow = 'none';
      }
    });
  }
  
  renderCourses();
  validateSignup();
  initFAQ();
  initNavbar();