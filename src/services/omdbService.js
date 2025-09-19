import axios from "axios";

const API_KEY = "4d34cbb2";
const BASE_URL = "https://www.omdbapi.com/";

// Buscar películas por título
export async function searchMovies(query) {
  if (!query) return [];
  try {
    const res = await axios.get(BASE_URL, {
      params: { apikey: API_KEY, s: query }  
    });
    return res.data.Search || [];
  } catch (error) {
    console.error("Error buscando películas:", error);
    return [];
  }
}
