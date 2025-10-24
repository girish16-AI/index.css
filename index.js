/* =========================================================================
   Storage keys and initializations
   ========================================================================= */
const STORAGE_KEY = 'mic_fund_records_v1';
const STUDENT_STORAGE_KEY = 'mic_student_database_v1';
const THEME_STORAGE_KEY = 'mic_theme';
const STUDENT_USERS_KEY = 'mic_student_users';
const LECTURER_USERS_KEY = 'mic_lecturer_users';
const CURRENT_USER_KEY = 'mic_current_user';

let records = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
let studentDatabase = JSON.parse(localStorage.getItem(STUDENT_STORAGE_KEY) || '[]');
let studentUsers = JSON.parse(localStorage.getItem(STUDENT_USERS_KEY) || '[]');
let lecturerUsers = JSON.parse(localStorage.getItem(LECTURER_USERS_KEY) || '[]');
let currentUser = JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || null);

/* =========================================================================
   Utilities
   ========================================================================= */
function saveRecords(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function saveStudentDatabase(){
  localStorage.setItem(STUDENT_STORAGE_KEY, JSON.stringify(studentDatabase));
}

function saveStudentUsers() {
  localStorage.setItem(STUDENT_USERS_KEY, JSON.stringify(studentUsers));
}

function saveLecturerUsers() {
  localStorage.setItem(LECTURER_USERS_KEY, JSON.stringify(lecturerUsers));
}

function saveCurrentUser(user) {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  currentUser = user;
}

function formatMoney(n){ return '₹ ' + Number(n).toLocaleString('en-IN',{maximumFractionDigits:2}) }
function nowISO(){ return new Date().toISOString(); }

/* =========================================================================
   Authentication and UI Management
   ========================================================================= */
function showLogin() {
  document.getElementById('loginSection').style.display = 'flex';
  document.getElementById('mainApp').style.display = 'none';
}

function showMainApp() {
  document.getElementById('loginSection').style.display = 'none';
  document.getElementById('mainApp').style.display = 'block';
  updateUserUI();
  initMainApp();
}

function updateUserUI() {
  if (currentUser) {
    const userName = document.getElementById('userName');
    const mobileUserName = document.getElementById('mobileUserName');
    const userAvatar = document.getElementById('userAvatar');
    const mobileUserAvatar = document.getElementById('mobileUserAvatar');
    
    const displayName = currentUser.name || currentUser.username || 'User';
    const firstLetter = displayName.charAt(0).toUpperCase();
    
    if (userName) userName.textContent = displayName;
    if (mobileUserName) mobileUserName.textContent = displayName;
    if (userAvatar) userAvatar.textContent = firstLetter;
    if (mobileUserAvatar) mobileUserAvatar.textContent = firstLetter;
    
    // Show admin features for lecturers
    if (currentUser.type === 'lecturer') {
      document.body.classList.add('admin-logged-in');
    } else {
      document.body.classList.remove('admin-logged-in');
    }
  }
}

function logout() {
  localStorage.removeItem(CURRENT_USER_KEY);
  currentUser = null;
  showLogin();
  alert('Logged out successfully!');
}

// Logout event listeners
document.getElementById('logoutBtn').addEventListener('click', logout);
document.getElementById('mobileLogoutBtn').addEventListener('click', logout);

/* =========================================================================
   Login System
   ========================================================================= */

// User type selector
document.querySelectorAll('.user-type').forEach(type => {
  type.addEventListener('click', function() {
    document.querySelectorAll('.user-type').forEach(t => t.classList.remove('selected'));
    this.classList.add('selected');
    
    const userType = this.dataset.type;
    showUserForms(userType);
  });
});

// Show appropriate forms based on user type
function showUserForms(userType) {
  // Hide all forms first
  document.querySelectorAll('.login-form').forEach(form => {
    form.classList.add('hidden');
  });
  
  // Show appropriate forms
  if (userType === 'student') {
    document.getElementById('studentLoginForm').classList.remove('hidden');
  } else if (userType === 'lecturer') {
    document.getElementById('lecturerLoginForm').classList.remove('hidden');
  }
}

// Form toggles
document.getElementById('studentRegisterToggle').addEventListener('click', function() {
  document.getElementById('studentLoginForm').classList.add('hidden');
  document.getElementById('studentRegisterForm').classList.remove('hidden');
});

document.getElementById('studentLoginToggle').addEventListener('click', function() {
  document.getElementById('studentRegisterForm').classList.add('hidden');
  document.getElementById('studentLoginForm').classList.remove('hidden');
});

document.getElementById('lecturerRegisterToggle').addEventListener('click', function() {
  document.getElementById('lecturerLoginForm').classList.add('hidden');
  document.getElementById('lecturerRegisterForm').classList.remove('hidden');
});

document.getElementById('lecturerLoginToggle').addEventListener('click', function() {
  document.getElementById('lecturerRegisterForm').classList.add('hidden');
  document.getElementById('lecturerLoginForm').classList.remove('hidden');
});

// Student login form submission
document.getElementById('studentLoginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const roll = document.getElementById('studentRoll').value.trim();
  const password = document.getElementById('studentPassword').value;
  
  // Reset errors
  resetErrors('student');
  
  // Validation
  let isValid = true;
  
  if (!roll) {
    showError('studentRollError', 'Roll number is required');
    document.getElementById('studentRoll').classList.add('input-error');
    isValid = false;
  }
  
  if (!password) {
    showError('studentPasswordError', 'Password is required');
    document.getElementById('studentPassword').classList.add('input-error');
    isValid = false;
  }
  
  if (!isValid) return;
  
  // Check if user exists
  const student = studentUsers.find(user => user.roll === roll && user.password === password);
  
  if (student) {
    // Save current user and show main app
    saveCurrentUser({
      type: 'student',
      name: student.name,
      roll: student.roll,
      dept: student.dept
    });
    
    showMainApp();
  } else {
    alert('Invalid roll number or password');
  }
});

// Student registration form submission
document.getElementById('studentRegisterForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = document.getElementById('studentRegName').value.trim();
  const roll = document.getElementById('studentRegRoll').value.trim();
  const dept = document.getElementById('studentRegDept').value;
  const password = document.getElementById('studentRegPassword').value;
  const confirmPassword = document.getElementById('studentRegConfirmPassword').value;
  
  // Reset errors
  resetErrors('studentReg');
  
  // Validation
  let isValid = true;
  
  if (!name) {
    showError('studentNameError', 'Full name is required');
    document.getElementById('studentRegName').classList.add('input-error');
    isValid = false;
  }
  
  if (!roll) {
    showError('studentRegRollError', 'Roll number is required');
    document.getElementById('studentRegRoll').classList.add('input-error');
    isValid = false;
  }
  
  if (!dept) {
    showError('studentDeptError', 'Department is required');
    document.getElementById('studentRegDept').classList.add('input-error');
    isValid = false;
  }
  
  if (password.length < 6) {
    showError('studentRegPasswordError', 'Password must be at least 6 characters');
    document.getElementById('studentRegPassword').classList.add('input-error');
    isValid = false;
  }
  
  if (password !== confirmPassword) {
    showError('studentConfirmPasswordError', 'Passwords do not match');
    document.getElementById('studentRegConfirmPassword').classList.add('input-error');
    isValid = false;
  }
  
  // Check if roll number already exists
  if (studentUsers.find(user => user.roll === roll)) {
    showError('studentRegRollError', 'Roll number already registered');
    document.getElementById('studentRegRoll').classList.add('input-error');
    isValid = false;
  }
  
  if (!isValid) return;
  
  // Register student
  studentUsers.push({
    name,
    roll,
    dept,
    password
  });
  
  saveStudentUsers();
  
  alert('Registration successful! Please sign in.');
  
  // Switch to login form
  document.getElementById('studentRegisterForm').classList.add('hidden');
  document.getElementById('studentLoginForm').classList.remove('hidden');
  
  // Pre-fill roll number
  document.getElementById('studentRoll').value = roll;
});

// Lecturer login form submission
document.getElementById('lecturerLoginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const username = document.getElementById('lecturerUsername').value.trim();
  const password = document.getElementById('lecturerPassword').value;
  
  // Reset errors
  resetErrors('lecturer');
  
  // Validation
  let isValid = true;
  
  if (!username) {
    showError('lecturerUsernameError', 'Username is required');
    document.getElementById('lecturerUsername').classList.add('input-error');
    isValid = false;
  }
  
  if (!password) {
    showError('lecturerPasswordError', 'Password is required');
    document.getElementById('lecturerPassword').classList.add('input-error');
    isValid = false;
  }
  
  if (!isValid) return;
  
  // Check if user exists
  const lecturer = lecturerUsers.find(user => user.username === username && user.password === password);
  
  if (lecturer) {
    // Save current user and show main app
    saveCurrentUser({
      type: 'lecturer',
      name: lecturer.name,
      username: lecturer.username,
      dept: lecturer.dept
    });
    
    showMainApp();
  } else {
    alert('Invalid username or password');
  }
});

// Lecturer registration form submission
document.getElementById('lecturerRegisterForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = document.getElementById('lecturerRegName').value.trim();
  const username = document.getElementById('lecturerRegUsername').value.trim();
  const dept = document.getElementById('lecturerRegDept').value;
  const password = document.getElementById('lecturerRegPassword').value;
  const confirmPassword = document.getElementById('lecturerRegConfirmPassword').value;
  
  // Reset errors
  resetErrors('lecturerReg');
  
  // Validation
  let isValid = true;
  
  if (!name) {
    showError('lecturerNameError', 'Full name is required');
    document.getElementById('lecturerRegName').classList.add('input-error');
    isValid = false;
  }
  
  if (!username) {
    showError('lecturerRegUsernameError', 'Username is required');
    document.getElementById('lecturerRegUsername').classList.add('input-error');
    isValid = false;
  }
  
  if (!dept) {
    showError('lecturerDeptError', 'Department is required');
    document.getElementById('lecturerRegDept').classList.add('input-error');
    isValid = false;
  }
  
  if (password.length < 6) {
    showError('lecturerRegPasswordError', 'Password must be at least 6 characters');
    document.getElementById('lecturerRegPassword').classList.add('input-error');
    isValid = false;
  }
  
  if (password !== confirmPassword) {
    showError('lecturerConfirmPasswordError', 'Passwords do not match');
    document.getElementById('lecturerRegConfirmPassword').classList.add('input-error');
    isValid = false;
  }
  
  // Check if username already exists
  if (lecturerUsers.find(user => user.username === username)) {
    showError('lecturerRegUsernameError', 'Username already taken');
    document.getElementById('lecturerRegUsername').classList.add('input-error');
    isValid = false;
  }
  
  if (!isValid) return;
  
  // Register lecturer
  lecturerUsers.push({
    name,
    username,
    dept,
    password
  });
  
  saveLecturerUsers();
  
  alert('Registration successful! Please sign in.');
  
  // Switch to login form
  document.getElementById('lecturerRegisterForm').classList.add('hidden');
  document.getElementById('lecturerLoginForm').classList.remove('hidden');
  
  // Pre-fill username
  document.getElementById('lecturerUsername').value = username;
});

// Helper functions
function showError(elementId, message) {
  const element = document.getElementById(elementId);
  element.textContent = message;
  element.style.display = 'block';
}

function resetErrors(prefix) {
  document.querySelectorAll(`[id^="${prefix}"]`).forEach(element => {
    if (element.classList.contains('error-message')) {
      element.style.display = 'none';
    }
    if (element.classList.contains('form-input')) {
      element.classList.remove('input-error');
    }
  });
}

/* =========================================================================
   Color Theme Selector
   ========================================================================= */
const themeButton = document.getElementById('themeButton');
const themeDropdown = document.getElementById('themeDropdown');
const themeOptions = document.querySelectorAll('.theme-option');
const mainThemeButton = document.getElementById('mainThemeButton');
const mainThemeDropdown = document.getElementById('mainThemeDropdown');
const mainThemeOptions = document.querySelectorAll('#mainThemeDropdown .theme-option');
const mobileThemeButton = document.getElementById('mobileThemeButton');
const mobileThemeDropdown = document.getElementById('mobileThemeDropdown');
const mobileThemeOptions = document.querySelectorAll('#mobileThemeDropdown .theme-option');

// Toggle dropdown visibility
themeButton.addEventListener('click', (e) => {
  e.stopPropagation();
  themeDropdown.classList.toggle('show');
});

mainThemeButton.addEventListener('click', (e) => {
  e.stopPropagation();
  mainThemeDropdown.classList.toggle('show');
});

mobileThemeButton.addEventListener('click', (e) => {
  e.stopPropagation();
  mobileThemeDropdown.classList.toggle('show');
});

// Close dropdown when clicking outside
document.addEventListener('click', () => {
  themeDropdown.classList.remove('show');
  mainThemeDropdown.classList.remove('show');
  mobileThemeDropdown.classList.remove('show');
});

// Apply selected theme
function setupThemeOptions(options) {
  options.forEach(option => {
    option.addEventListener('click', function() {
      const theme = this.dataset.theme;
      applyTheme(theme);
      themeDropdown.classList.remove('show');
      mainThemeDropdown.classList.remove('show');
      mobileThemeDropdown.classList.remove('show');
    });
  });
}

setupThemeOptions(themeOptions);
setupThemeOptions(mainThemeOptions);
setupThemeOptions(mobileThemeOptions);

// Theme definitions
const themes = {
  blue: {
    primary: '#4f46e5',
    primaryDark: '#4338ca',
    primaryLight: '#818cf8',
    secondary: '#06b6d4',
    secondaryDark: '#0891b2',
    accent: '#f59e0b',
    accentDark: '#d97706'
  },
  green: {
    primary: '#10b981',
    primaryDark: '#059669',
    primaryLight: '#34d399',
    secondary: '#84cc16',
    secondaryDark: '#65a30d',
    accent: '#f59e0b',
    accentDark: '#d97706'
  },
  purple: {
    primary: '#8b5cf6',
    primaryDark: '#7c3aed',
    primaryLight: '#a78bfa',
    secondary: '#d946ef',
    secondaryDark: '#c026d3',
    accent: '#f59e0b',
    accentDark: '#d97706'
  },
  orange: {
    primary: '#f59e0b',
    primaryDark: '#d97706',
    primaryLight: '#fbbf24',
    secondary: '#ea580c',
    secondaryDark: '#c2410c',
    accent: '#8b5cf6',
    accentDark: '#7c3aed'
  },
  pink: {
    primary: '#ec4899',
    primaryDark: '#db2777',
    primaryLight: '#f472b6',
    secondary: '#d946ef',
    secondaryDark: '#c026d3',
    accent: '#8b5cf6',
    accentDark: '#7c3aed'
  },
  cyan: {
    primary: '#06b6d4',
    primaryDark: '#0891b2',
    primaryLight: '#22d3ee',
    secondary: '#0ea5e9',
    secondaryDark: '#0284c7',
    accent: '#8b5cf6',
    accentDark: '#7c3aed'
  }
};

// Apply theme function
function applyTheme(themeName) {
  const theme = themes[themeName];
  
  // Update CSS variables
  document.documentElement.style.setProperty('--primary', theme.primary);
  document.documentElement.style.setProperty('--primary-dark', theme.primaryDark);
  document.documentElement.style.setProperty('--primary-light', theme.primaryLight);
  document.documentElement.style.setProperty('--secondary', theme.secondary);
  document.documentElement.style.setProperty('--secondary-dark', theme.secondaryDark);
  document.documentElement.style.setProperty('--accent', theme.accent);
  document.documentElement.style.setProperty('--accent-dark', theme.accentDark);
  
  // Update gradient
  document.documentElement.style.setProperty('--gradient-primary', `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`);
  
  // Update body class for background
  document.body.className = `theme-${themeName}`;
  
  // Save theme preference
  localStorage.setItem(THEME_STORAGE_KEY, themeName);
}

// Load saved theme on page load
function loadSavedTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'blue';
  applyTheme(savedTheme);
}

/* =========================================================================
   Main Application Functionality
   ========================================================================= */

// Single Page Navigation
function showSection(sectionId) {
  // Hide all sections
  document.querySelectorAll('.content-section').forEach(section => {
    section.classList.remove('active');
  });
  
  // Show target section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add('active');
  }
  
  // Update navigation active state
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    link.classList.remove('active');
  });
  
  // Set active state on clicked link
  document.querySelectorAll(`[data-section="${sectionId}"]`).forEach(link => {
    link.classList.add('active');
  });
  
  // Close mobile menu if open
  document.getElementById('mobileMenu').classList.remove('show');
  
  // Refresh data when switching to specific sections
  if (sectionId === 'dashboard') {
    setTimeout(refreshUI, 100);
  } else if (sectionId === 'students') {
    refreshStudentTable();
  } else if (sectionId === 'home') {
    updateHomeStats();
  }
}

// Update navigation event listeners
function setupNavigation() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const sectionId = link.dataset.section;
      showSection(sectionId);
    });
  });

  // Update mobile navigation event listeners
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const sectionId = link.dataset.section;
      showSection(sectionId);
    });
  });

  // Mobile menu toggle
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('show');
  });
}

/* =========================================================================
   Dashboard charts
   ========================================================================= */
let deptChart, payChart, eventChart;

function initCharts() {
  const deptCtx = document.getElementById('deptChart').getContext('2d');
  const payCtx = document.getElementById('payChart').getContext('2d');
  const eventCtx = document.getElementById('eventChart').getContext('2d');

  deptChart = new Chart(deptCtx, {
    type:'bar',
    data:{
      labels:['MCA','IT','CSE','AI&ML','AIDS','CSM','MECH','EEE','ECE','MBA','MTech'],
      datasets:[{
        label:'Collected (₹)',
        data:[0,0,0,0,0,0,0,0,0,0,0],
        backgroundColor:['#8b5cf6','#06b6d4','#3b82f6','#10b981','#f59e0b','#ef4444','#ec4899','#84cc16','#6366f1','#06b6d4','#3b82f6'],
        borderRadius:8
      }]
    },
    options:{ plugins:{legend:{display:false}}, responsive:true, scales:{y:{beginAtZero:true}} }
  });

  payChart = new Chart(payCtx, {
    type:'doughnut',
    data:{
      labels:['UPI','Cash'],
      datasets:[{ data:[0,0], backgroundColor:['#5f259f','#f59e0b'] }]
    },
    options:{ responsive:true, plugins:{legend:{position:'bottom'}} }
  });

  eventChart = new Chart(eventCtx, {
    type:'pie',
    data:{
      labels:[],
      datasets:[{ data:[], backgroundColor:[] }]
    },
    options:{ responsive:true, plugins:{legend:{position:'bottom'}} }
  });
}

/* =========================================================================
   Payment option selection
   ========================================================================= */
function setupPaymentOptions() {
  document.querySelectorAll('.payment-option').forEach(option => {
    option.addEventListener('click', function() {
      document.querySelectorAll('.payment-option').forEach(opt => {
        opt.classList.remove('selected');
      });
      this.classList.add('selected');
      document.getElementById('paymentMethod').value = this.dataset.value;
    });
  });
}

/* =========================================================================
   Render summary and transactions
   ========================================================================= */
function refreshUI(){
  // totals
  const totals = records.reduce((acc,r)=>{
    acc.total += r.amount;
    acc.count++;
    acc.byDept[r.dept] = (acc.byDept[r.dept]||0) + r.amount;
    acc.byPay[r.payment] = (acc.byPay[r.payment]||0) + r.amount;
    acc.byEvent[r.event] = (acc.byEvent[r.event]||0) + r.amount;
    return acc;
  }, {total:0,count:0,byDept:{},byPay:{},byEvent:{}});

  document.getElementById('quickTotal').innerText = formatMoney(totals.total);
  document.getElementById('quickTx').innerText = totals.count;

  document.getElementById('txTotal').innerText = formatMoney(totals.total);
  document.getElementById('phoneTotal').innerText = formatMoney(totals.byPay['UPI']||0);
  document.getElementById('cashTotal').innerText = formatMoney(totals.byPay['Cash']||0);
  document.getElementById('txCount').innerText = totals.count;

  // update dept chart
  if (deptChart) {
    deptChart.data.datasets[0].data = [
      totals.byDept['MCA']||0,
      totals.byDept['IT']||0,
      totals.byDept['CSE']||0,
      totals.byDept['AI&ML']||0,
      totals.byDept['AIDS']||0,
      totals.byDept['CSM']||0,
      totals.byDept['MECHANICAL']||0,
      totals.byDept['EEE']||0,
      totals.byDept['ECE']||0,
      totals.byDept['MBA']||0,
      totals.byDept['MTech']||0
    ];
    deptChart.update();
  }

  // update pay chart
  if (payChart) {
    payChart.data.datasets[0].data = [totals.byPay['UPI']||0, totals.byPay['Cash']||0];
    payChart.update();
  }

  // update event chart
  if (eventChart) {
    const eventData = Object.entries(totals.byEvent)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    
    eventChart.data.labels = eventData.map(e => e[0]);
    eventChart.data.datasets[0].data = eventData.map(e => e[1]);
    eventChart.data.datasets[0].backgroundColor = [
      '#8b5cf6', '#06b6d4', '#3b82f6', '#10b981', '#f59e0b'
    ];
    eventChart.update();
  }

  renderTransactionsTable();
  updateHomeStats();
}

/* Update home page statistics */
function updateHomeStats() {
  const totals = records.reduce((acc, r) => {
    acc.total += r.amount;
    acc.count++;
    acc.byPay[r.payment] = (acc.byPay[r.payment]||0) + r.amount;
    return acc;
  }, {total:0, count:0, byPay:{}});

  document.getElementById('totalFunds').innerText = formatMoney(totals.total);
  document.getElementById('totalTransactions').innerText = totals.count;
  document.getElementById('upiTransactions').innerText = formatMoney(totals.byPay['UPI']||0);
  document.getElementById('cashTransactions').innerText = formatMoney(totals.byPay['Cash']||0);

  // Update recent activity
  const recentActivity = document.getElementById('recentActivity');
  recentActivity.innerHTML = '';
  
  const recentRecords = records.slice(-5).reverse();
  
  if (recentRecords.length === 0) {
    recentActivity.innerHTML = '<p class="muted-sm">No recent activity</p>';
    return;
  }
  
  recentRecords.forEach(record => {
    const activityItem = document.createElement('div');
    activityItem.className = 'flex';
    activityItem.style.marginBottom = '8px';
    activityItem.style.padding = '8px';
    activityItem.style.borderRadius = '8px';
    activityItem.style.background = '#f8fafc';
    
    activityItem.innerHTML = `
      <div style="flex: 1;">
        <div style="font-weight: 600;">${record.name}</div>
        <div class="tiny">${record.dept} • ${record.event}</div>
      </div>
      <div style="text-align: right;">
        <div style="font-weight: 700;">${formatMoney(record.amount)}</div>
        <div class="tiny">${record.payment}</div>
      </div>
    `;
    
    recentActivity.appendChild(activityItem);
  });
}

/* render transactions table with filters */
function renderTransactionsTable(filter={}){
  const tbody = document.querySelector('#transactionsTable tbody');
  tbody.innerHTML = '';
  const qDept = document.getElementById('filterDept').value || 'all';
  const qPay = document.getElementById('filterPay').value || 'all';
  const qText = (document.getElementById('txSearch').value || '').toLowerCase();

  const list = records.filter(r=>{
    if(qDept !== 'all' && r.dept !== qDept) return false;
    if(qPay !== 'all' && r.payment !== qPay) return false;
    if(qText){
      return (r.name && r.name.toLowerCase().includes(qText)) || (r.roll && r.roll.toLowerCase().includes(qText)) || (r.event && r.event.toLowerCase().includes(qText));
    }
    return true;
  });

  list.slice().reverse().forEach(r=>{
    const tr = tbody.insertRow();
    tr.insertCell().innerText = (new Date(r.date)).toLocaleString();
    tr.insertCell().innerText = r.roll || '—';
    tr.insertCell().innerText = r.name || '—';
    const deptCell = tr.insertCell(); deptCell.innerHTML = `<span class="badge ${r.dept.toLowerCase()}">${r.dept}</span>`;
    tr.insertCell().innerText = (r.branch ? r.branch + ' / ' : '') + (r.year || '');
    tr.insertCell().innerText = r.event;
    const amtCell = tr.insertCell(); amtCell.innerText = formatMoney(r.amount);
    tr.insertCell().innerText = r.payment;
    
    // Only show delete button for admin (lecturers)
    if (currentUser && currentUser.type === 'lecturer') {
      const action = tr.insertCell();
      action.innerHTML = `<button class="btn btn-ghost" onclick="deleteRecord('${r.id}')">Delete</button>`;
    }
  });

  // update totals in table header area
  document.getElementById('txTotal').innerText = formatMoney(records.reduce((s,x)=>s+x.amount,0));
  document.getElementById('txCount').innerText = records.length;
  document.getElementById('phoneTotal').innerText = formatMoney(records.filter(r=>r.payment==='UPI').reduce((s,x)=>s+x.amount,0));
  document.getElementById('cashTotal').innerText = formatMoney(records.filter(r=>r.payment==='Cash').reduce((s,x)=>s+x.amount,0));
}

/* delete record by id */
function deleteRecord(id){
  if(!confirm('Delete this record?')) return;
  records = records.filter(r => r.id !== id);
  saveRecords();
  refreshUI();
}

/* clear all */
document.getElementById('clearAllBtn').addEventListener('click', ()=>{
  if(!confirm('Clear all stored records?')) return;
  records = []; saveRecords(); refreshUI();
});

/* export CSV function */
document.getElementById('exportCsvBtn').addEventListener('click', ()=>{
  if(records.length===0){ alert('No data to export'); return; }
  const rows = [['Date','Roll','Name','Dept','Branch','Year','Event','Amount','Payment','Notes']];
  records.forEach(r => rows.push([new Date(r.date).toLocaleString(), r.roll, r.name, r.dept, r.branch||'', r.year||'', r.event, r.amount, r.payment, r.notes||'']));
  const csv = rows.map(r => r.map(c => `"${(''+c).replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download = 'mic_transactions.csv'; a.click();
  URL.revokeObjectURL(url);
});

/* =========================================================================
   Form Validation Functions
   ========================================================================= */
function validateName(input) {
  const value = input.value;
  const regex = /^[A-Za-z\s]*$/; // Only letters and spaces allowed
  const errorElement = document.getElementById('nameError');
  
  if (!regex.test(value)) {
    input.classList.add('input-error');
    errorElement.style.display = 'block';
    // Remove invalid characters
    input.value = value.replace(/[^A-Za-z\s]/g, '');
  } else {
    input.classList.remove('input-error');
    errorElement.style.display = 'none';
  }
}

function validateRollNumber(input) {
  const value = input.value;
  const regex = /^[A-Za-z0-9]*$/; // Only letters and numbers allowed
  const errorElement = document.getElementById('rollError');
  
  if (!regex.test(value)) {
    input.classList.add('input-error');
    errorElement.style.display = 'block';
    // Remove invalid characters
    input.value = value.replace(/[^A-Za-z0-9]/g, '');
  } else {
    input.classList.remove('input-error');
    errorElement.style.display = 'none';
  }
}

function validateForm() {
  const nameInput = document.getElementById('studentNameInput');
  const rollInput = document.getElementById('studentRollInput');
  
  // Final validation before submission
  if (!/^[A-Za-z\s]+$/.test(nameInput.value)) {
    alert('Student Name: Only alphabetic characters are allowed');
    nameInput.focus();
    return false;
  }
  
  if (!/^[A-Za-z0-9]+$/.test(rollInput.value)) {
    alert('Roll Number: Only alphanumeric characters are allowed');
    rollInput.focus();
    return false;
  }
  
  return true;
}

/* =========================================================================
   Student Database Search and Auto-fill
   ========================================================================= */
function searchStudents(query) {
  if (!query) return [];
  
  const normalizedQuery = query.toLowerCase().trim();
  return studentDatabase.filter(student => 
    student.rollNo.toLowerCase().includes(normalizedQuery) ||
    student.name.toLowerCase().includes(normalizedQuery)
  );
}

function fillStudentForm(student) {
  document.getElementById('studentNameInput').value = student.name;
  document.getElementById('studentRollInput').value = student.rollNo;
  document.getElementById('deptSelect').value = student.dept || '';
  document.getElementById('yearSelect').value = student.year || '';
  
  // Trigger department change to show appropriate fields
  const deptEvent = new Event('change');
  document.getElementById('deptSelect').dispatchEvent(deptEvent);
}

/* =========================================================================
   Add Fund form logic
   ========================================================================= */
const deptSelect = document.getElementById('deptSelect');
const customDeptWrap = document.getElementById('customDeptWrap');
const branchWrap = document.getElementById('branchWrap');
const branchSelect = document.getElementById('branchSelect');
const customBranchWrap = document.getElementById('customBranchWrap');
const customBranchInput = document.getElementById('customBranchInput');
const yearSelect = document.getElementById('yearSelect');

deptSelect.addEventListener('change', ()=>{
  const v = deptSelect.value;
  
  // Show custom department input if "OTHER" is selected
  if (v === 'OTHER') {
    customDeptWrap.style.display = 'block';
    branchWrap.style.display = 'none';
  } else {
    customDeptWrap.style.display = 'none';
    
    // Show branch selection for engineering departments
    if (['IT', 'CSE', 'AI&ML', 'AIDS', 'CSM', 'MECHANICAL', 'EEE', 'ECE'].includes(v)) {
      branchWrap.style.display = 'block';
    } else {
      branchWrap.style.display = 'none';
    }
  }
  
  // Year selection logic
  yearSelect.innerHTML = '<option value="">-- Select Year --</option>';
  if (v === 'MCA' || v === 'MTech' || v === 'MBA') {
    [1, 2].forEach(y => yearSelect.add(new Option(y + '', y)));
  } else if (['IT', 'CSE', 'AI&ML', 'AIDS', 'CSM', 'MECHANICAL', 'EEE', 'ECE', 'OTHER'].includes(v)) {
    [1, 2, 3, 4].forEach(y => yearSelect.add(new Option(y + '', y)));
  }
  
  // Clear student name/roll
  document.getElementById('studentNameInput').value = '';
  document.getElementById('studentRollInput').value = '';
});

// Branch selection logic
branchSelect.addEventListener('change', ()=>{
  if(branchSelect.value === 'other'){
    customBranchWrap.style.display='block';
  } else {
    customBranchWrap.style.display='none';
  }
});

/* Show/hide custom event */
document.getElementById('eventSelect').addEventListener('change', (e)=>{
  const v = e.target.value;
  document.getElementById('customEventWrap').style.display = (v === 'custom') ? 'block' : 'none';
});

/* random event */
document.getElementById('randEventBtn').addEventListener('click', ()=>{
  const events = ['Annual Fest','Farewell','MIC Aggam','Ethnic Day','Freshers','Sports Day','Workshop'];
  document.getElementById('eventSelect').value = events[Math.floor(Math.random()*events.length)];
  document.getElementById('customEventWrap').style.display = 'none';
});

/* form submission */
document.getElementById('addFundForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  if (!validateForm()) {
    return false;
  }
  
  const formData = new FormData(this);
  const dept = formData.get('department');
  const name = formData.get('student_name');
  const roll = formData.get('roll_number');
  const amount = parseFloat(formData.get('amount'));
  const payment = formData.get('payment_method');
  const year = formData.get('year');
  let eventV = formData.get('event');
  let branch = '';
  let finalDept = dept;
  
  // Handle custom department
  if (dept === 'OTHER') {
    finalDept = formData.get('custom_department');
    if (!finalDept) {
      alert('Enter custom department name');
      return;
    }
  }
  
  // Handle custom event
  if (eventV === 'custom') {
    eventV = formData.get('custom_event');
    if (!eventV) {
      alert('Enter custom event name');
      return;
    }
  }
  
  // Handle branch for engineering departments
  if (['IT', 'CSE', 'AI&ML', 'AIDS', 'CSM', 'MECHANICAL', 'EEE', 'ECE'].includes(dept)) {
    if (formData.get('branch') === 'other') {
      branch = formData.get('custom_branch');
      if (!branch) {
        alert('Enter branch name');
        return;
      }
    } else {
      branch = formData.get('branch');
    }
  }
  
  const notes = formData.get('notes');

  if (!name) {
    alert('Enter student name');
    return;
  }
  if (!amount || amount <= 0) {
    alert('Enter valid amount');
    return;
  }
  if (!year) {
    alert('Select year');
    return;
  }

  // Create record
  const rec = {
    id: String(Date.now()) + Math.random().toString(36).slice(2, 6),
    date: nowISO(),
    dept: finalDept,
    branch,
    year,
    name,
    roll,
    event: eventV || 'Other',
    amount,
    payment,
    notes
  };
  
  records.push(rec);
  saveRecords();
  refreshUI();
  alert('Saved successfully');
  
  // Reset form
  this.reset();
  document.querySelector('.payment-option.upi').classList.add('selected');
  document.querySelector('.payment-option.cash').classList.remove('selected');
  document.getElementById('paymentMethod').value = 'UPI';
  document.getElementById('customDeptWrap').style.display = 'none';
  document.getElementById('branchWrap').style.display = 'none';
  document.getElementById('customBranchWrap').style.display = 'none';
  document.getElementById('customEventWrap').style.display = 'none';
});

// Clear form button
document.getElementById('clearFormBtn').addEventListener('click', function() {
  document.getElementById('addFundForm').reset();
  document.querySelector('.payment-option.upi').classList.add('selected');
  document.querySelector('.payment-option.cash').classList.remove('selected');
  document.getElementById('paymentMethod').value = 'UPI';
  document.getElementById('customDeptWrap').style.display = 'none';
  document.getElementById('branchWrap').style.display = 'none';
  document.getElementById('customBranchWrap').style.display = 'none';
  document.getElementById('customEventWrap').style.display = 'none';
});

// Enter key submission for amount field
document.getElementById('amountInput').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    document.getElementById('addFundForm').dispatchEvent(new Event('submit'));
  }
});

/* =========================================================================
   Student search & suggestions (from database)
   ========================================================================= */
const studentSearch = document.getElementById('studentSearch');
const suggestionsWrap = document.getElementById('studentSuggestions');

studentSearch.addEventListener('input', ()=>{
  const q = studentSearch.value.trim();
  suggestionsWrap.innerHTML = '';
  if(!q) return;
  
  const matches = searchStudents(q);
  if(matches.length === 0){ 
    suggestionsWrap.innerHTML = '<div class="muted-sm">No matches found in database</div>'; 
    return; 
  }
  
  const ul = document.createElement('div');
  ul.style.display='grid'; 
  ul.style.gridTemplateColumns = 'repeat(auto-fit, minmax(220px,1fr))'; 
  ul.style.gap='8px';
  
  matches.slice(0,12).forEach(m=>{
    const box = document.createElement('div');
    box.style.padding = '8px'; 
    box.style.borderRadius='8px'; 
    box.style.border='1px solid #eef6fb';
    box.style.cursor='pointer'; 
    box.style.background='#fff';
    box.innerHTML = `<strong style="display:block">${m.name}</strong><div class="tiny">${m.rollNo} • ${m.dept} • Year ${m.year}</div>`;
    box.onclick = ()=>{ 
      fillStudentForm(m);
      suggestionsWrap.innerHTML = ''; 
    };
    ul.appendChild(box);
  });
  suggestionsWrap.appendChild(ul);
});

/* =========================================================================
   Excel Upload Functionality
   ========================================================================= */
document.getElementById('excelFile').addEventListener('change', handleExcelUpload);

function handleExcelUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(firstSheet);

      if (jsonData.length === 0) {
        showUploadStatus('Excel file is empty', 'error');
        return;
      }

      // Process the data
      const processedStudents = processExcelData(jsonData);
      studentDatabase = [...studentDatabase, ...processedStudents];
      saveStudentDatabase();
      refreshStudentTable();
      
      showUploadStatus(`Successfully imported ${processedStudents.length} students`, 'success');
      
      // Clear file input
      event.target.value = '';
      
    } catch (error) {
      console.error('Error processing Excel file:', error);
      showUploadStatus('Error processing Excel file. Please check the format.', 'error');
    }
  };
  
  reader.onerror = function() {
    showUploadStatus('Error reading file', 'error');
  };
  
  reader.readAsArrayBuffer(file);
}

function processExcelData(jsonData) {
  const students = [];
  
  jsonData.forEach((row, index) => {
    // Normalize column names (case insensitive)
    const normalizedRow = {};
    Object.keys(row).forEach(key => {
      normalizedRow[key.toLowerCase().trim()] = row[key];
    });

    // Extract data with flexible column names
    const rollNo = normalizedRow['rollno'] || normalizedRow['roll no'] || normalizedRow['roll number'] || normalizedRow['roll'] || '';
    const name = normalizedRow['name'] || normalizedRow['student name'] || normalizedRow['student'] || '';
    const dept = normalizedRow['dept'] || normalizedRow['department'] || normalizedRow['branch'] || '';
    const year = normalizedRow['year'] || normalizedRow['class'] || '';

    if (rollNo && name) {
      students.push({
        rollNo: rollNo.toString().trim(),
        name: name.toString().trim(),
        dept: dept.toString().trim(),
        year: year.toString().trim()
      });
    }
  });

  return students;
}

function showUploadStatus(message, type) {
  const statusElement = document.getElementById('uploadStatus');
  statusElement.innerHTML = '';
  
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type}`;
  alertDiv.textContent = message;
  
  statusElement.appendChild(alertDiv);
  
  // Auto-hide success messages after 5 seconds
  if (type === 'success') {
    setTimeout(() => {
      statusElement.innerHTML = '';
    }, 5000);
  }
}

/* =========================================================================
   Student Management Table
   ========================================================================= */
function refreshStudentTable() {
  const tbody = document.getElementById('studentTableBody');
  const countElement = document.getElementById('studentCount');
  
  tbody.innerHTML = '';
  countElement.textContent = studentDatabase.length;
  
  if (studentDatabase.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 20px;" class="muted-sm">No students in database</td></tr>';
    return;
  }
  
  studentDatabase.forEach((student, index) => {
    const tr = document.createElement('tr');
    
    tr.innerHTML = `
      <td>${student.rollNo}</td>
      <td>${student.name}</td>
      <td>${student.dept || '—'}</td>
      <td>${student.year || '—'}</td>
      <td>
        <button class="btn btn-ghost" onclick="useStudent(${index})">Use</button>
        <button class="btn btn-ghost" onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;
    
    tbody.appendChild(tr);
  });
}

function useStudent(index) {
  const student = studentDatabase[index];
  fillStudentForm(student);
  showSection('add');
}

function deleteStudent(index) {
  if (!confirm('Delete this student from database?')) return;
  studentDatabase.splice(index, 1);
  saveStudentDatabase();
  refreshStudentTable();
}

// Clear all students
document.getElementById('clearStudentsBtn').addEventListener('click', () => {
  if (!confirm('Clear all students from database? This cannot be undone.')) return;
  studentDatabase = [];
  saveStudentDatabase();
  refreshStudentTable();
});

/* =========================================================================
   Enhanced Reports with Date Range and Excel Upload
   ========================================================================= */

// Set default date range (last 7 days)
function setDefaultDateRange() {
  const today = new Date();
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(today.getDate() - 7);
  
  document.getElementById('reportDateFrom').value = oneWeekAgo.toISOString().split('T')[0];
  document.getElementById('reportDateTo').value = today.toISOString().split('T')[0];
}

// Filter records by date range
function filterByDateRange(records, fromDate, toDate) {
  if (!fromDate && !toDate) return records;
  
  const from = fromDate ? new Date(fromDate) : null;
  const to = toDate ? new Date(toDate) : null;
  
  if (to) {
    // Include the entire end date
    to.setDate(to.getDate() + 1);
  }
  
  return records.filter(record => {
    const recordDate = new Date(record.date);
    
    if (from && recordDate < from) return false;
    if (to && recordDate >= to) return false;
    
    return true;
  });
}

// Generate report with date range
document.getElementById('genReportBtn').addEventListener('click', ()=>{
  const dept = document.getElementById('reportDept').value;
  const fromDate = document.getElementById('reportDateFrom').value;
  const toDate = document.getElementById('reportDateTo').value;
  
  let filtered = records.slice();
  
  // Department filter
  if(dept !== 'all') filtered = filtered.filter(r => r.dept === dept);
  
  // Date range filter
  filtered = filterByDateRange(filtered, fromDate, toDate);
  
  if(filtered.length === 0){ 
    document.getElementById('reportOutput').innerHTML = '<div class="muted-sm">No records found for the selected criteria</div>'; 
    return; 
  }
  
  // Build report html
  let html = `<div style="margin-bottom:8px">
                <strong>Records: ${filtered.length}</strong> • 
                Total: ${formatMoney(filtered.reduce((s,x)=>s+x.amount,0))}
              </div>`;
  
  // Add date range info if specified
  if (fromDate || toDate) {
    html += `<div class="muted-sm" style="margin-bottom:8px">Date Range: ${fromDate || 'Start'} to ${toDate || 'End'}</div>`;
  }
  
  html += `<table><thead><tr><th>Date</th><th>Roll</th><th>Name</th><th>Dept</th><th>Branch/Year</th><th>Event</th><th>Amt</th><th>Pay</th></tr></thead><tbody>`;
  
  filtered.forEach(r => {
    html += `<tr>
              <td>${(new Date(r.date)).toLocaleString()}</td>
              <td>${r.roll||'—'}</td>
              <td>${r.name}</td>
              <td>${r.dept}</td>
              <td>${r.branch||''} ${r.year||''}</td>
              <td>${r.event}</td>
              <td>${formatMoney(r.amount)}</td>
              <td>${r.payment}</td>
            </tr>`;
  });
  
  html += `</tbody></table>`;
  document.getElementById('reportOutput').innerHTML = html;
});

// Export department Excel with date range
document.getElementById('exportDeptExcelBtn').addEventListener('click', ()=>{
  const dept = document.getElementById('reportDept').value;
  const fromDate = document.getElementById('reportDateFrom').value;
  const toDate = document.getElementById('reportDateTo').value;
  
  let filtered = records.slice();
  if(dept !== 'all') filtered = filtered.filter(r => r.dept === dept);
  
  // Date range filter
  filtered = filterByDateRange(filtered, fromDate, toDate);
  
  if(filtered.length===0){ alert('No records'); return; }
  
  const ws_data = [['Date','Roll','Name','Dept','Branch','Year','Event','Amount','Payment','Notes']];
  filtered.forEach(r => {
    ws_data.push([
      (new Date(r.date)).toLocaleString(), 
      r.roll, 
      r.name, 
      r.dept, 
      r.branch||'', 
      r.year||'', 
      r.event, 
      r.amount, 
      r.payment, 
      r.notes||''
    ]);
  });
  
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(ws_data);
  XLSX.utils.book_append_sheet(wb, ws, 'Report');
  
  // Create filename with date range if specified
  let filename = `MIC_Report_${dept || 'ALL'}`;
  if (fromDate || toDate) {
    filename += `_${fromDate || 'start'}_to_${toDate || 'end'}`;
  }
  
  XLSX.writeFile(wb, `${filename}.xlsx`);
});

// Export department PDF with date range
document.getElementById('exportDeptPdfBtn').addEventListener('click', async ()=>{
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'landscape' });
  const dept = document.getElementById('reportDept').value;
  const fromDate = document.getElementById('reportDateFrom').value;
  const toDate = document.getElementById('reportDateTo').value;
  
  let filtered = records.slice(); 
  if(dept !== 'all') filtered = filtered.filter(r => r.dept === dept);
  
  // Date range filter
  filtered = filterByDateRange(filtered, fromDate, toDate);
  
  if(filtered.length===0){ alert('No records'); return; }
  
  doc.setFontSize(14); 
  doc.text(`MIC Fund Report - ${dept || 'All Departments'}`, 14, 18);
  
  // Add date range if specified
  if (fromDate || toDate) {
    doc.setFontSize(10);
    doc.text(`Date Range: ${fromDate || 'Start'} to ${toDate || 'End'}`, 14, 26);
  }
  
  const rows = filtered.map(r => [
    (new Date(r.date)).toLocaleString(), 
    r.roll || '', 
    r.name, 
    r.dept, 
    r.branch||'', 
    r.year||'', 
    r.event, 
    r.amount, 
    r.payment
  ]);
  
  doc.autoTable({ 
    head:[['Date','Roll','Name','Dept','Branch','Year','Event','Amount','Payment']], 
    body: rows, 
    startY: (fromDate || toDate) ? 32 : 24 
  });
  
  // Create filename with date range if specified
  let filename = `MIC_Report_${dept || 'ALL'}`;
  if (fromDate || toDate) {
    filename += `_${fromDate || 'start'}_to_${toDate || 'end'}`;
  }
  
  doc.save(`${filename}.pdf`);
});

// Excel upload for reports
document.getElementById('reportExcelFile').addEventListener('change', handleReportExcelUpload);

function handleReportExcelUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      
      // Process all sheets
      const allData = [];
      workbook.SheetNames.forEach(sheetName => {
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        allData.push({
          sheetName: sheetName,
          data: jsonData
        });
      });
      
      // Display the uploaded data in reports
      displayExcelDataInReport(allData);
      
      showReportUploadStatus(`Successfully processed Excel file with ${allData.length} sheet(s)`, 'success');
      
      // Clear file input
      event.target.value = '';
      
    } catch (error) {
      console.error('Error processing Excel file:', error);
      showReportUploadStatus('Error processing Excel file. Please check the format.', 'error');
    }
  };
  
  reader.onerror = function() {
    showReportUploadStatus('Error reading file', 'error');
  };
  
  reader.readAsArrayBuffer(file);
}

function displayExcelDataInReport(excelData) {
  let html = '<div style="margin-top: 20px;"><h3>Uploaded Excel Data</h3>';
  
  excelData.forEach(sheet => {
    html += `<div style="margin-bottom: 20px;">
              <h4>Sheet: ${sheet.sheetName}</h4>
              <div style="overflow: auto; max-height: 300px;">
                <table class="student-table">
                  <tbody>`;
    
    sheet.data.forEach((row, rowIndex) => {
      html += '<tr>';
      row.forEach(cell => {
        if (rowIndex === 0) {
          html += `<th>${cell || ''}</th>`;
        } else {
          html += `<td>${cell || ''}</td>`;
        }
      });
      html += '</tr>';
    });
    
    html += `      </tbody>
                </table>
              </div>
            </div>`;
  });
  
  html += '</div>';
  
  // Append to report output
  const reportOutput = document.getElementById('reportOutput');
  if (reportOutput.innerHTML.includes('No records found')) {
    reportOutput.innerHTML = html;
  } else {
    reportOutput.innerHTML += html;
  }
}

function showReportUploadStatus(message, type) {
  const statusElement = document.getElementById('reportUploadStatus');
  statusElement.innerHTML = '';
  
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type}`;
  alertDiv.textContent = message;
  
  statusElement.appendChild(alertDiv);
  
  // Auto-hide success messages after 5 seconds
  if (type === 'success') {
    setTimeout(() => {
      statusElement.innerHTML = '';
    }, 5000);
  }
}

/* =========================================================================
   Export All Data Function
   ========================================================================= */
function exportAllData() {
  if (records.length === 0) {
    alert('No data to export');
    return;
  }
  
  // Create a zip file with multiple data exports
  const wb = XLSX.utils.book_new();
  
  // Main transactions data
  const ws_data = [['Date','Roll','Name','Dept','Branch','Year','Event','Amount','Payment','Notes']];
  records.forEach(r => {
    ws_data.push([
      (new Date(r.date)).toLocaleString(), 
      r.roll, 
      r.name, 
      r.dept, 
      r.branch||'', 
      r.year||'', 
      r.event, 
      r.amount, 
      r.payment, 
      r.notes||''
    ]);
  });
  
  const ws = XLSX.utils.aoa_to_sheet(ws_data);
  XLSX.utils.book_append_sheet(wb, ws, 'Transactions');
  
  // Student database
  if (studentDatabase.length > 0) {
    const studentData = [['Roll Number', 'Name', 'Department', 'Year']];
    studentDatabase.forEach(s => {
      studentData.push([s.rollNo, s.name, s.dept, s.year]);
    });
    const studentWs = XLSX.utils.aoa_to_sheet(studentData);
    XLSX.utils.book_append_sheet(wb, studentWs, 'Students');
  }
  
  // Summary statistics
  const totals = records.reduce((acc, r) => {
    acc.total += r.amount;
    acc.count++;
    acc.byDept[r.dept] = (acc.byDept[r.dept]||0) + r.amount;
    acc.byPay[r.payment] = (acc.byPay[r.payment]||0) + r.amount;
    return acc;
  }, {total:0, count:0, byDept:{}, byPay:{}});
  
  const summaryData = [
    ['Summary Statistics'],
    ['Total Funds Collected', formatMoney(totals.total)],
    ['Total Transactions', totals.count],
    ['UPI Payments', formatMoney(totals.byPay['UPI']||0)],
    ['Cash Payments', formatMoney(totals.byPay['Cash']||0)],
    [''],
    ['Department Breakdown']
  ];
  
  Object.entries(totals.byDept).forEach(([dept, amount]) => {
    summaryData.push([dept, formatMoney(amount)]);
  });
  
  const summaryWs = XLSX.utils.aoa_to_sheet(summaryData);
  XLSX.utils.book_append_sheet(wb, summaryWs, 'Summary');
  
  XLSX.writeFile(wb, `MIC_Fund_MANAGER_Export_${new Date().toISOString().split('T')[0]}.xlsx`);
}

/* =========================================================================
   Initialize Main Application
   ========================================================================= */
function initMainApp() {
  // Setup navigation
  setupNavigation();
  
  // Initialize charts
  initCharts();
  
  // Setup payment options
  setupPaymentOptions();
  
  // Set default date range for reports
  setDefaultDateRange();
  
  // Populate yearSelect default to empty
  yearSelect.innerHTML = '<option value="">-- Select Year --</option>';
  
  // Initial render
  refreshUI();
  renderTransactionsTable();
  refreshStudentTable();
  
  // Show home section by default
  showSection('home');
  
  // Animate sections on load
  document.querySelectorAll('.content-section').forEach((section, index) => {
    section.style.animationDelay = `${index * 0.1}s`;
  });
  
  // Search in transactions live
  document.getElementById('txSearch').addEventListener('input', renderTransactionsTable);
  document.getElementById('filterDept').addEventListener('change', renderTransactionsTable);
  document.getElementById('filterPay').addEventListener('change', renderTransactionsTable);
  
  // Make buttons respond to touch by changing color briefly (mobile feedback)
  document.querySelectorAll('button, .btn').forEach(btn=>{
    btn.addEventListener('touchstart', ()=> btn.style.filter='brightness(.95)');
    btn.addEventListener('touchend', ()=> btn.style.filter='');
  });
}

/* =========================================================================
   Initialize Application
   ========================================================================= */
function init(){
  // Load saved theme
  loadSavedTheme();
  
  // Show student forms by default
  showUserForms('student');
  
  // Check if user is already logged in
  if (currentUser) {
    showMainApp();
  } else {
    showLogin();
  }
}

// Initialize the application
init();

// Make showSection function globally available
window.showSection = showSection;
window.exportAllData = exportAllData;
