const BASE_URL="http://localhost:8088";

const CONFIG={
    SENSOR_DATA:`${BASE_URL}/api/sensor-data`,
    WATER_RESERVOIR:`${BASE_URL}/api/water-reservoir/current-level`,
    IRRIGATION_TRIGGER:`${BASE_URL}/api/irrigation/trigger`,
    WEATHER_DATA:`${BASE_URL}/api/weather-data/weather/save`,
    LOGIN:`${BASE_URL}/api/auth/login`,
    SIGN_UP:`${BASE_URL}/api/auth/register`,
    FORGET_PASSWORD:`${BASE_URL}/api/auth/forget-password`,
    VERIFY_OTP:`${BASE_URL}/api/auth/verify-otp`,
    RESET_PASSWORD:`${BASE_URL}/api/auth/reset-password`
};
export default CONFIG;