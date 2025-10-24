import axios from 'axios';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

window.axios = axios;

window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
window.axios.defaults.headers.common['Accept'] = 'application/json';
window.axios.defaults.withCredentials = true;

// Set CSRF token and app URL
function setCsrfToken() {
    const token = document.querySelector('meta[name="csrf-token"]');
    if (token) {
        window.axios.defaults.headers.common['X-CSRF-TOKEN'] = token.getAttribute('content');
        console.log('CSRF token set:', token.getAttribute('content').substring(0, 10) + '...');
    } else {
        console.warn('CSRF token not found in meta tag');
        // Try to get token from API as fallback
        fetchCsrfToken();
    }
    
    // Set app URL from meta tag
    const appUrl = document.querySelector('meta[name="app-url"]');
    if (appUrl) {
        window.APP_URL = appUrl.getAttribute('content');
        console.log('App URL set:', window.APP_URL);
    } else {
        window.APP_URL = 'http://localhost:8000'; // fallback
        console.warn('App URL not found in meta tag, using fallback');
    }
}

// Fetch CSRF token from API
async function fetchCsrfToken() {
    try {
        const response = await fetch('/api/csrf-token');
        const data = await response.json();
        if (data.csrf_token) {
            window.axios.defaults.headers.common['X-CSRF-TOKEN'] = data.csrf_token;
            console.log('CSRF token fetched from API:', data.csrf_token.substring(0, 10) + '...');
        }
    } catch (error) {
        console.error('Failed to fetch CSRF token:', error);
    }
}

// Set CSRF token immediately
setCsrfToken();

// Also set it when DOM is ready (in case the meta tag loads later)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setCsrfToken);
} else {
    setCsrfToken();
}

// Set base URL for API calls
window.axios.defaults.baseURL = '/api';

// Add response interceptor to handle authentication and CSRF errors
window.axios.interceptors.response.use(
    response => response,
    async error => {
        if (error.response?.status === 401) {
            // Clear stored user data and redirect to login
            localStorage.removeItem('user');
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        } else if (error.response?.status === 419) {
            // CSRF token mismatch - try to refresh token and retry
            console.warn('CSRF token mismatch, refreshing token...');
            await fetchCsrfToken();
            
            // Retry the original request with new token
            if (error.config) {
                error.config.headers['X-CSRF-TOKEN'] = window.axios.defaults.headers.common['X-CSRF-TOKEN'];
                return window.axios.request(error.config);
            }
        }
        return Promise.reject(error);
    }
);
