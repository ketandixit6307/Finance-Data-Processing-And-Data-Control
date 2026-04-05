const API_URL = '/api';
let currentUser = null;
let token = localStorage.getItem('token');
let isRegistering = false;

// DOM Elements
const authScreen = document.getElementById('auth-screen');
const dashboardScreen = document.getElementById('dashboard-screen');
const authForm = document.getElementById('auth-form');
const toggleAuth = document.getElementById('toggle-auth');
const authSubmit = document.getElementById('auth-submit');
const authMsg = document.getElementById('auth-msg');
const nameGroup = document.getElementById('name-group');
const roleGroup = document.getElementById('role-group');
const logoutBtn = document.getElementById('logout-btn');
const userDisplay = document.getElementById('user-display');
const recordForm = document.getElementById('record-form');
const recordsBody = document.getElementById('records-body');
const adminActions = document.getElementById('admin-actions');
const totalIncome = document.getElementById('total-income');
const totalExpense = document.getElementById('total-expense');
const netBalance = document.getElementById('net-balance');

// Toggle Login/Register
toggleAuth.addEventListener('click', (e) => {
  e.preventDefault();
  isRegistering = !isRegistering;
  authSubmit.innerText = isRegistering ? 'Register' : 'Login';
  authMsg.innerText = isRegistering ? 'Already have an account?' : "Don't have an account?";
  toggleAuth.innerText = isRegistering ? 'Login' : 'Register';
  nameGroup.style.display = isRegistering ? 'block' : 'none';
  roleGroup.style.display = isRegistering ? 'block' : 'none';
});

// Authentication Handler
authForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const name = document.getElementById('reg-name').value;
  const role = document.getElementById('role').value;

  const endpoint = isRegistering ? '/auth/users/register' : '/auth/users/login';
  const data = isRegistering ? { email, password, name, role } : { email, password };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    if (result.error) throw new Error(result.message);

    token = result.token;
    localStorage.setItem('token', token);
    initDashboard();
  } catch (error) {
    alert(error.message);
  }
});

// Init Dashboard
async function initDashboard() {
  if (!token) return showAuth();

  try {
    const response = await fetch(`${API_URL}/auth/users/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) throw new Error();
    currentUser = await response.json();

    userDisplay.innerText = `Welcome, ${currentUser.name} (${currentUser.role})`;
    showDashboard();
    
    if (currentUser.role === 'admin') {
      adminActions.style.display = 'block';
      document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'table-cell');
    } else {
      adminActions.style.display = 'none';
      document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'none');
    }

    fetchRecords();
    if (currentUser.role !== 'viewer') fetchSummary();
  } catch (error) {
    logout();
  }
}

// Fetch Records
async function fetchRecords() {
  try {
    const response = await fetch(`${API_URL}/records`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const records = await response.json();
    renderRecords(records);
  } catch (error) {
    console.error('Error fetching records:', error);
  }
}

// Fetch Summary (Analytics)
async function fetchSummary() {
  try {
    const response = await fetch(`${API_URL}/records/summary`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const { summary } = await response.json();
    
    totalIncome.innerText = `$${summary.totalIncome.toFixed(2)}`;
    totalExpense.innerText = `$${summary.totalExpense.toFixed(2)}`;
    netBalance.innerText = `$${summary.netBalance.toFixed(2)}`;
    netBalance.style.color = summary.netBalance >= 0 ? 'var(--income-color)' : 'var(--expense-color)';
  } catch (error) {
    console.error('Error fetching summary:', error);
  }
}

// Render Records
function renderRecords(records) {
  recordsBody.innerHTML = records.map(rec => `
    <tr>
      <td>${new Date(rec.date).toLocaleDateString()}</td>
      <td>${rec.category}</td>
      <td><span class="type-badge type-${rec.type}">${rec.type}</span></td>
      <td>$${parseFloat(rec.amount).toFixed(2)}</td>
      <td>${rec.notes || '-'}</td>
      <td class="admin-only" style="display: ${currentUser.role === 'admin' ? 'table-cell' : 'none'}">
        <button onclick="deleteRecord('${rec.id}')" class="action-btn">Delete</button>
      </td>
    </tr>
  `).join('');
}

// Create Record
recordForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const amount = document.getElementById('rec-amount').value;
  const type = document.getElementById('rec-type').value;
  const category = document.getElementById('rec-category').value;
  const date = document.getElementById('rec-date').value || new Date().toISOString();
  const notes = document.getElementById('rec-notes').value;

  try {
    const response = await fetch(`${API_URL}/records`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ amount, type, category, date, notes }),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message);
    }

    recordForm.reset();
    fetchRecords();
    if (currentUser.role !== 'viewer') fetchSummary();
  } catch (error) {
    alert(error.message);
  }
});

// Delete Record
window.deleteRecord = async (id) => {
  if (!confirm('Are you sure you want to delete this record?')) return;

  try {
    await fetch(`${API_URL}/records/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchRecords();
    if (currentUser.role !== 'viewer') fetchSummary();
  } catch (error) {
    alert('Error deleting record');
  }
};

// Logout
function logout() {
  localStorage.removeItem('token');
  currentUser = null;
  token = null;
  showAuth();
}

logoutBtn.addEventListener('click', logout);

// Navigation Helpers
function showAuth() {
  authScreen.style.display = 'block';
  dashboardScreen.style.display = 'none';
}

function showDashboard() {
  authScreen.style.display = 'none';
  dashboardScreen.style.display = 'block';
}

// App startup
if (token) initDashboard();
else showAuth();
