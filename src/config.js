// Centralized API base URL — uses VITE_API_URL env var in production,
// falls back to relative /api path (proxied by Vite to Laravel) in local development.
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export default API_BASE_URL;
