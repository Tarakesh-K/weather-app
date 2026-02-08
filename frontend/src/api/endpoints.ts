export const API_ROUTES = {
    WEATHER: {
        // We omit '/api' because the axiosInstance baseURL handles it
        DEFAULT_LOCATION: '/weather/default-location/',
    },
    AUTH: {
        LOGIN: '/accounts/login/',
        REGISTER: '/accounts/register/',
        // VERIFY: '/accounts/verify/', // That "ping" we talked about
    }
    
}