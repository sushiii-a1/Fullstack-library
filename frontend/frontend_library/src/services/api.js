import axios from 'axios';

const api = axios.create({
  // Use a relative base URL so Vite's dev proxy handles the request.
  // This avoids CORS issues in development. In production, configure
  // your web server (nginx, etc.) to proxy /api to the Spring Boot backend.
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Response interceptor: unwrap .data; let errors propagate
api.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error)
);

// ── Books ──────────────────────────────────────────────
export const getAllBooks = () => api.get('/books');
export const getBookById = (id) => api.get(`/books/${id}`);
export const searchBooks = (params) => api.get('/books/search', { params });
export const createBook = (data) => api.post('/books', data);
export const updateBook = (id, data) => api.put(`/books/${id}`, data);
export const deleteBook = (id) => api.delete(`/books/${id}`);

// ── Students ───────────────────────────────────────────
export const getAllStudents = () => api.get('/students');
export const getStudentById = (id) => api.get(`/students/${id}`);
export const createStudent = (data) => api.post('/students', data);
export const updateStudent = (id, data) => api.put(`/students/${id}`, data);
export const deleteStudent = (id) => api.delete(`/students/${id}`);

// ── Borrow ─────────────────────────────────────────────
export const borrowBook = ({ bookId, studentId }) =>
  api.post('/borrow', null, { params: { bookId, studentId } });
export const returnBook = (borrowRecordId) =>
  api.put(`/borrow/return/${borrowRecordId}`);
export const getBorrowsByStudent = (studentId) =>
  api.get(`/borrow/student/${studentId}`);
