// Client-side only auth simulation using localStorage. No server, no encryption -
// good enough for this demo project, not for storing real credentials.
const USERS_KEY = 'dms_users';
const SESSION_KEY = 'dms_current_user';

function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function findUserByEmail(email) {
    return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
}

function signup(name, email, password) {
    if (findUserByEmail(email)) {
        return { ok: false, error: 'An account with this email already exists.' };
    }
    const users = getUsers();
    users.push({ name, email, password });
    saveUsers(users);
    setCurrentUser({ name, email });
    return { ok: true };
}

function login(email, password) {
    const user = findUserByEmail(email);
    if (!user || user.password !== password) {
        return { ok: false, error: 'Invalid email or password.' };
    }
    setCurrentUser({ name: user.name, email: user.email });
    return { ok: true };
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
}

function setCurrentUser(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function logout() {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = 'login.html';
}

// Redirects to login when called from a page that requires an active session.
// Returns the current user, or null after redirecting.
function requireAuth() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return null;
    }
    return user;
}

// Redirects away from login/signup pages when a session is already active.
function redirectIfAuthed() {
    if (getCurrentUser()) {
        window.location.href = 'home.html';
    }
}
