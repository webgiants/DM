const signupForm = document.getElementById('signup-form');
const loginForm = document.getElementById('login-form');
const postForm = document.getElementById('post-form');
const authForms = document.getElementById('auth-forms');
const appDiv = document.getElementById('app');
const feedDiv = document.getElementById('feed');

const API_BASE_URL = '/api';
let token = null;

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('signup-username').value;
    const password = document.getElementById('signup-password').value;
    const email = document.getElementById('signup-email').value;

    const res = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, email }),
    });

    if (res.ok) {
        alert('Signup successful! Please log in.');
    } else {
        const data = await res.json();
        alert(`Signup failed: ${data.error}`);
    }
});

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
    });

    if (res.ok) {
        const data = await res.json();
        token = data.token;
        localStorage.setItem('token', token);
        showApp();
        fetchFeed();
    } else {
        const data = await res.json();
        alert(`Login failed: ${data.error}`);
    }
});

postForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const imageUrl = document.getElementById('post-image-url').value;
    const caption = document.getElementById('post-caption').value;

    const res = await fetch(`${API_BASE_URL}/posts`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ imageUrl, caption }),
    });

    if (res.ok) {
        fetchFeed();
        postForm.reset();
    } else {
        const data = await res.json();
        alert(`Post creation failed: ${data.error}`);
    }
});

const fetchFeed = async () => {
    const res = await fetch(`${API_BASE_URL}/feed`, {
        headers: { 'Authorization': `Bearer ${token}` },
    });

    if (res.ok) {
        const posts = await res.json();
        feedDiv.innerHTML = '';
        posts.forEach(post => {
            const postDiv = document.createElement('div');
            postDiv.className = 'post';
            postDiv.innerHTML = `
                <h3>${post.username}</h3>
                <img src="${post.image_url}" alt="Post image">
                <p>${post.caption}</p>
            `;
            feedDiv.appendChild(postDiv);
        });
    }
};

const showApp = () => {
    authForms.style.display = 'none';
    appDiv.style.display = 'block';
};

const checkLogin = () => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
        token = storedToken;
        showApp();
        fetchFeed();
    }
};

checkLogin();
