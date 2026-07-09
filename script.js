(function(){
  const form = document.getElementById('regForm');
  const fullName = document.getElementById('fullName');
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');
  const course = document.getElementById('course');
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirmPassword');
  const successMessage = document.getElementById('successMessage');
  const resetBtn = document.getElementById('resetBtn');
  const themeToggle = document.getElementById('themeToggle');

  const setError = (el, msg) => {
    const span = document.querySelector(`.error[data-for="${el.id}"]`);
    span.textContent = msg || '';
    if(msg) el.classList.add('invalid'); else el.classList.remove('invalid');
  };

  const isEmpty = v => !v || !v.trim();
  const isValidEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const isValidPhone = v => /^\d{10}$/.test(v.replace(/\D/g,''));

  function validateField(el){
    const id = el.id;
    const val = el.value || '';
    if(isEmpty(val)){
      setError(el,'This field is required');
      return false;
    }
    if(id==='email'){
      if(!isValidEmail(val)) { setError(el,'Enter a valid email'); return false; }
    }
    if(id==='phone'){
      if(!isValidPhone(val)) { setError(el,'Enter a valid 10-digit phone number'); return false; }
    }
    if(id==='password'){
      if(val.length < 6){ setError(el,'Password must be at least 6 characters'); return false; }
    }
    if(id==='confirmPassword'){
      if(val !== password.value){ setError(el,'Passwords do not match'); return false; }
    }

    setError(el,'');
    return true;
  }

  [fullName,email,phone,course,password,confirmPassword].forEach(el=>{
    el.addEventListener('input',()=>validateField(el));
    el.addEventListener('blur',()=>validateField(el));
  });

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    let valid = true;
    [fullName,email,phone,course,password,confirmPassword].forEach(el=>{
      valid = validateField(el) && valid;
    });
    if(!valid) return;

    const student = {
      fullName: fullName.value.trim(),
      email: email.value.trim(),
      phone: phone.value.trim(),
      course: course.value,
      createdAt: new Date().toISOString()
    };

    // Save to localStorage (optional feature)
    try{
      const key = 'students';
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      existing.push(student);
      localStorage.setItem(key, JSON.stringify(existing));
    }catch(err){ console.warn('Could not save to localStorage',err) }

    successMessage.hidden = false;
    form.reset();
    // clear validation texts
    document.querySelectorAll('.error').forEach(s=>s.textContent='');

    // Auto-hide success after a short time
    setTimeout(()=>{ successMessage.hidden = true }, 3500);
  });

  resetBtn.addEventListener('click', ()=>{
    form.reset();
    document.querySelectorAll('.error').forEach(s=>s.textContent='');
    successMessage.hidden = true;
  });

  // Theme toggle
  function applyTheme(checked){
    if(checked) document.body.setAttribute('data-theme','dark'); else document.body.removeAttribute('data-theme');
    try{ localStorage.setItem('prefersDark', checked ? '1':'0') }catch(e){}
  }
  themeToggle.addEventListener('change', (e)=> applyTheme(e.target.checked));
  // Initialize theme from storage or prefers-color-scheme
  (function initTheme(){
    try{
      const pref = localStorage.getItem('prefersDark');
      if(pref!==null) applyTheme(pref==='1');
      else applyTheme(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
      themeToggle.checked = document.body.getAttribute('data-theme')==='dark';
    }catch(e){}
  })();
})();
