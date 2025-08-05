// src/utils/auth.js
export const getToken = () => localStorage.getItem('token');

export const getUsuario = () => {
  const usuario = localStorage.getItem('usuario');
  return usuario ? JSON.parse(usuario) : null;
};

export const estaAutenticado = () => {
  return !!localStorage.getItem('token');
};

export const cerrarSesion = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
};
