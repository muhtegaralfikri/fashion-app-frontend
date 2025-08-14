import axios from 'axios';
// Ganti dengan alamat IP lokal Anda jika menguji di ponsel fisik.
// Jangan gunakan 'localhost'.
const API_URL = 'https://fashion-app-api-vq27.onrender.com/api/v1'; // Contoh, sesuaikan dengan IP Anda

const api = axios.create({
  baseURL: API_URL,
});

// Tipe data untuk input
interface RegisterData {
  name: string;
  email: string;
  password: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface ForgotPasswordData {
  email: string;
}

interface ResetPasswordData {
  token: string;
  new_password: string;
}

// Fungsi untuk memanggil endpoint register
export const registerUser = async (data: RegisterData) => {
  const response = await api.post('/auth/register', data);
  return response.data;
};

// Fungsi untuk memanggil endpoint login
export const loginUser = async (data: LoginData) => {
  const response = await api.post('/auth/login', data);
  return response.data; 
};

// Fungsi untuk meminta token reset
export const forgotPassword = async (data: ForgotPasswordData) => {
  const response = await api.post('/auth/forgot-password', data);
  return response.data; // Harusnya mengembalikan { message: "...", reset_token: "..." }
};

// Fungsi untuk mereset password dengan token
export const resetPassword = async (data: ResetPasswordData) => {
  const response = await api.post('/auth/reset-password', data);
  return response.data; // Harusnya mengembalikan { message: "..." }
};
