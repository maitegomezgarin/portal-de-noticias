// ============================================
// login.js
// Logica del formulario de login (login.html)
// ============================================

document.addEventListener('DOMContentLoaded', function() {

  aplicarModo(obtenerModo());
  actualizarBotonModo();

  // Si ya esta logueado, ir directo al panel admin
  if (estaLogueado()) {
    window.location.href = 'admin.html';
    return;
  }

  document.getElementById('login-form').addEventListener('submit', manejarLogin);
  document.getElementById('dark-mode-btn').addEventListener('click', toggleDarkMode);

});


async function manejarLogin(event) {
  // Evita que el formulario recargue la pagina
  event.preventDefault();

  var username = document.getElementById('username').value.trim();
  var password = document.getElementById('password').value;
  var btnEnviar = document.getElementById('btn-enviar');
  var msgError = document.getElementById('msg-error');
  var msgExito = document.getElementById('msg-exito');

  msgError.style.display = 'none';
  msgExito.style.display = 'none';

  btnEnviar.disabled = true;
  btnEnviar.textContent = 'Ingresando...';

  try {
    // Llamamos a la API de DummyJSON para validar las credenciales
    var respuesta = await fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: username,
        password: password,
        expiresInMins: 60
      })
    });

    var datos = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error('Credenciales incorrectas');
    }

    // Login exitoso: guardamos el token y redirigimos
    iniciarSesion(datos.token);

    msgExito.textContent = '¡Bienvenido, ' + datos.firstName + '! Redirigiendo...';
    msgExito.style.display = 'block';

    setTimeout(function() {
      window.location.href = 'admin.html';
    }, 1000);

  } catch (error) {
    console.error('Error en el login:', error);
    msgError.textContent = 'Usuario o contraseña incorrectos.';
    msgError.style.display = 'block';

    btnEnviar.disabled = false;
    btnEnviar.textContent = 'Iniciar sesión';
  }
}
