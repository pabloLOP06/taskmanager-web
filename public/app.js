const API_TAREAS = '/api/tareas';
const API_USUARIOS = '/api/usuarios';

const authSection = document.getElementById('auth-section');
const loginView = document.getElementById('login-view');
const registerView = document.getElementById('register-view');
const dashboardSection = document.getElementById('dashboard-section');
const userInfo = document.getElementById('user-info');
const taskForm = document.getElementById('task-form');
const taskList = document.getElementById('task-list');

let usuarioActual = JSON.parse(localStorage.getItem('usuario')) || null;

// Alternar entre Login y Registro
document.getElementById('show-register').addEventListener('click', (e) => {
    e.preventDefault();
    loginView.classList.add('hidden');
    registerView.classList.remove('hidden');
});

document.getElementById('show-login').addEventListener('click', (e) => {
    e.preventDefault();
    registerView.classList.add('hidden');
    loginView.classList.remove('hidden');
});

function actualizarVista() {
    if (usuarioActual) {
        authSection.classList.add('hidden');
        dashboardSection.classList.remove('hidden');
        userInfo.textContent = `Hola, ${usuarioActual.nombre} (${usuarioActual.rol})`;
        cargarTareas();
    } else {
        authSection.classList.remove('hidden');
        dashboardSection.classList.add('hidden');
        loginView.classList.remove('hidden');
        registerView.classList.add('hidden');
    }
}

// POST: Iniciar sesión
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const correo = document.getElementById('login-correo').value;
    const password = document.getElementById('login-password').value;

    const res = await fetch(`${API_USUARIOS}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, password })
    });

    const data = await res.json();
    if (res.ok) {
        usuarioActual = data;
        localStorage.setItem('usuario', JSON.stringify(data));
        e.target.reset();
        actualizarVista();
    } else {
        alert(data.mensaje);
    }
});

// POST: Registrar nuevo usuario
document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const nuevoUsuario = {
        nombre: document.getElementById('reg-nombre').value,
        correo: document.getElementById('reg-correo').value,
        password: document.getElementById('reg-password').value,
        rol: document.getElementById('reg-rol').value
    };

    const res = await fetch(API_USUARIOS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoUsuario)
    });

    const data = await res.json();
    if (res.ok) {
        alert('Cuenta creada correctamente. Ahora inicia sesión.');
        e.target.reset();
        registerView.classList.add('hidden');
        loginView.classList.remove('hidden');
    } else {
        alert(data.mensaje);
    }
});

// Cerrar sesión
document.getElementById('logout-btn').addEventListener('click', () => {
    usuarioActual = null;
    localStorage.removeItem('usuario');
    actualizarVista();
});

// GET: Cargar tareas (Administrador ve todas; Estudiante ve solo las suyas)
async function cargarTareas() {
    const res = await fetch(API_TAREAS);
    const tareas = await res.json();
    taskList.innerHTML = '';

    const tareasFiltradas = usuarioActual.rol === 'administrador'
        ? tareas
        : tareas.filter(t => t.usuarioId === usuarioActual._id);

    tareasFiltradas.forEach(tarea => {
        const card = document.createElement('div');
        card.className = `task-card ${tarea.estado === 'completada' ? 'completada' : ''}`;

        card.innerHTML = `
            <div>
                <h3>${tarea.titulo}</h3>
                <p><strong>Materia:</strong> ${tarea.materia} | <strong>Entrega:</strong> ${tarea.fechaEntrega}</p>
                <p>${tarea.descripcion || ''}</p>
                <small>Estado: <strong>${tarea.estado}</strong></small>
            </div>
            <div class="task-actions">
                <button class="btn-complete" onclick="cambiarEstado('${tarea._id}', '${tarea.estado}')">
                    ${tarea.estado === 'completada' ? 'Reabrir' : 'Completar'}
                </button>
                <button class="btn-delete" onclick="eliminarTarea('${tarea._id}')">Eliminar</button>
            </div>
        `;
        taskList.appendChild(card);
    });
}

// POST: Crear nueva tarea vinculada al usuario actual
taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nuevaTarea = {
        usuarioId: usuarioActual._id,
        titulo: document.getElementById('titulo').value,
        materia: document.getElementById('materia').value,
        fechaEntrega: document.getElementById('fechaEntrega').value,
        descripcion: document.getElementById('descripcion').value
    };

    await fetch(API_TAREAS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevaTarea)
    });
    taskForm.reset();
    cargarTareas();
});

// PATCH: Actualizar estado
async function cambiarEstado(id, estadoActual) {
    const nuevoEstado = estadoActual === 'completada' ? 'pendiente' : 'completada';
    await fetch(`${API_TAREAS}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: nuevoEstado })
    });
    cargarTareas();
}

// DELETE: Eliminar tarea
async function eliminarTarea(id) {
    await fetch(`${API_TAREAS}/${id}`, { method: 'DELETE' });
    cargarTareas();
}

actualizarVista();