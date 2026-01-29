const API_URL = 'http://localhost:5000/api';

// Check authentication on load
document.addEventListener('DOMContentLoaded', async () => {
  const token = await chrome.storage.local.get('token');
  
  if (token.token) {
    showApp();
    const userEmail = await chrome.storage.local.get('userEmail');
    document.getElementById('userEmail').textContent = userEmail.userEmail || 'User';
  } else {
    showAuth();
  }

  // Event listeners
  setupEventListeners();
  autoFillJobInfo();
});

function setupEventListeners() {
  // Auth
  document.getElementById('loginBtn').addEventListener('click', login);
  document.getElementById('signupBtn').addEventListener('click', signup);
  document.getElementById('signupToggleBtn').addEventListener('click', () => {
    document.getElementById('signupForm').style.display = 'block';
  });
  document.getElementById('signupCancelBtn').addEventListener('click', () => {
    document.getElementById('signupForm').style.display = 'none';
  });
  document.getElementById('logoutBtn').addEventListener('click', logout);

  // Form
  document.getElementById('applicationForm').addEventListener('submit', saveApplication);
  document.getElementById('clearBtn').addEventListener('click', () => {
    document.getElementById('applicationForm').reset();
  });
}

async function login() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    showAuthMessage('Please fill in all fields', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      await chrome.storage.local.set({
        token: data.token,
        userEmail: data.user.email,
        userId: data.user.id,
      });
      showAuthMessage('Logged in successfully!', 'success');
      setTimeout(() => {
        showApp();
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';
      }, 1000);
    } else {
      showAuthMessage(data.error || 'Login failed', 'error');
    }
  } catch (error) {
    showAuthMessage('Connection error. Make sure backend is running.', 'error');
  }
}

async function signup() {
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;

  if (!email || !password || !name) {
    showAuthMessage('Please fill in all fields', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      await chrome.storage.local.set({
        token: data.token,
        userEmail: data.user.email,
        userId: data.user.id,
      });
      showAuthMessage('Account created successfully!', 'success');
      setTimeout(() => {
        showApp();
        document.getElementById('signupForm').style.display = 'none';
        document.getElementById('signupName').value = '';
        document.getElementById('signupEmail').value = '';
        document.getElementById('signupPassword').value = '';
      }, 1000);
    } else {
      showAuthMessage(data.error || 'Signup failed', 'error');
    }
  } catch (error) {
    showAuthMessage('Connection error. Make sure backend is running.', 'error');
  }
}

async function logout() {
  await chrome.storage.local.remove(['token', 'userEmail', 'userId']);
  showAuth();
  document.getElementById('authMessage').textContent = '';
}

async function saveApplication(e) {
  e.preventDefault();

  const token = (await chrome.storage.local.get('token')).token;
  const company = document.getElementById('company').value;
  const position = document.getElementById('position').value;
  const location = document.getElementById('location').value;
  const jobUrl = document.getElementById('jobUrl').value;
  const salary = document.getElementById('salary').value;
  const source = document.getElementById('source').value;
  const notes = document.getElementById('notes').value;

  if (!company || !position) {
    showMessage('Company and Position are required', 'error');
    return;
  }

  showLoading(true);

  try {
    const response = await fetch(`${API_URL}/applications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        company,
        position,
        location,
        jobUrl,
        salary,
        source,
        notes,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      showMessage('✅ Application saved successfully!', 'success');
      document.getElementById('applicationForm').reset();
      setTimeout(() => {
        window.close();
      }, 1500);
    } else {
      showMessage(data.error || 'Failed to save application', 'error');
    }
  } catch (error) {
    showMessage('Connection error. Make sure backend is running.', 'error');
  }

  showLoading(false);
}

function showMessage(message, type) {
  const messageEl = document.getElementById('message');
  messageEl.textContent = message;
  messageEl.className = `message ${type}`;
}

function showAuthMessage(message, type) {
  const messageEl = document.getElementById('authMessage');
  messageEl.textContent = message;
  messageEl.className = `message ${type}`;
}

function showLoading(show) {
  document.getElementById('loading').style.display = show ? 'block' : 'none';
}

function showAuth() {
  document.getElementById('authContainer').style.display = 'block';
  document.getElementById('appContainer').style.display = 'none';
}

function showApp() {
  document.getElementById('authContainer').style.display = 'none';
  document.getElementById('appContainer').style.display = 'block';
}

// Auto-fill job info from page
async function autoFillJobInfo() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(
      tabs[0].id,
      { action: 'getJobInfo' },
      (response) => {
        if (response && response.jobInfo) {
          const { company, position, location, jobUrl, salary } = response.jobInfo;
          if (company) document.getElementById('company').value = company;
          if (position) document.getElementById('position').value = position;
          if (location) document.getElementById('location').value = location;
          if (jobUrl) document.getElementById('jobUrl').value = jobUrl;
          if (salary) document.getElementById('salary').value = salary;
        }
      }
    );
  });
}
