import axios from "axios";

const RAPID_API_KEY = import.meta.env.VITE_RAPIDAPI_KEY;
const RAPID_API_HOST = import.meta.env.VITE_RAPIDAPI_REVERSE_GEOCODING_HOST;

export const fetchCityFromCoords = async (lat: number, lon: number) => {
  const options = {
    method: "GET",
    url: `https://${RAPID_API_HOST}/v1/reverse`,
    params: {
      lat: lat.toString(),
      lon: lon.toString(),
      "accept-language": "en",
    },
    headers: {
      "x-rapidapi-key": RAPID_API_KEY,
      "x-rapidapi-host": RAPID_API_HOST,
    },
  };

  const response = await axios.request(options);
  return response.data;
};