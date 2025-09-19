// Guardar usuario en localStorage
export function registerUser(user) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
}

// Buscar usuario por correo y contraseña
export function loginUser(email, password) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  return users.find(u => u.email === email && u.password === password);
}

// Guardar sesión activa
export function setSession(user) {
  localStorage.setItem("session", JSON.stringify(user));
}

// Obtener usuario en sesión
export function getSession() {
  return JSON.parse(localStorage.getItem("session"));
}

// Cerrar sesión
export function logoutUser() {
  localStorage.removeItem("session");
}
