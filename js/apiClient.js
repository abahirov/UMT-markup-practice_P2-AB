const API_BASE_URL = "https://6a6bf0bf9939b347ccce5945.mockapi.io";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

