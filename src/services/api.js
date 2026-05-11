import axios from 'axios';


const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept-Language': 'en-US',
  },
});


export const fetchPosts = async () => {
  try {
    const response = await apiClient.get('/posts');
    return response.data;
  } catch (error) {
    throw new Error(`Error fetching posts: ${error.message}`);
  }
};

export const fetchUsers = async () => {
  try {
    const response = await apiClient.get('/users');
    return response.data;
  } catch (error) {
    throw new Error(`Error fetching users: ${error.message}`);
  }
};


export const fetchComments = async () => {
  try {
    const response = await apiClient.get('/comments');
    return response.data;
  } catch (error) {
    throw new Error(`Error fetching comments: ${error.message}`);
  }
};

export default apiClient;
