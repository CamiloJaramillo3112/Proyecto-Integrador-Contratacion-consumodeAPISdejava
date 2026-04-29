import { apiRequest } from './api.js';

const USERS_KEY = 'users';
const defaultUsers = [{ id: 1, nombres: 'Usuario Demo', tipoDocumento: 'CC', documento: '123456789', edad: 25 }];

export function getLocalUsers() {
  const users = localStorage.getItem(USERS_KEY);
  if (!users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
    return defaultUsers;
  }
  return JSON.parse(users);
}

export function saveLocalUser(user) {
  const users = getLocalUsers();
  const savedUser = { ...user, id: Date.now() };
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, savedUser]));
  return savedUser;
}

export async function registerUser(user) {
  try { return await apiRequest('/users/register', { method: 'POST', body: JSON.stringify(user) }); }
  catch {
    if (getLocalUsers().some((item) => item.documento === user.documento)) throw new Error('Ya existe un usuario con ese documento.');
    return saveLocalUser(user);
  }
}

export async function loginUser(documento) {
  try { return await apiRequest('/users/login', { method: 'POST', body: JSON.stringify({ documento }) }); }
  catch {
    const found = getLocalUsers().find((item) => item.documento === documento);
    if (!found) throw new Error('Documento no registrado.');
    return found;
  }
}
