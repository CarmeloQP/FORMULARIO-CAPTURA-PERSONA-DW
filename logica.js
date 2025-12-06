document.addEventListener('DOMContentLoaded', () => {
    // ------------------------------------------
    // Lógica para REGISTRO.HTML
    // ------------------------------------------
    const registroForm = document.getElementById('registroForm');
    if (registroForm) {
        registroForm.addEventListener('submit', (e) => {
            e.preventDefault();
            guardarPersona();
        });
    }

    // ------------------------------------------
    // Lógica para LISTADO.HTML
    // ------------------------------------------
    const datosTabla = document.getElementById('datosTabla');
    if (datosTabla) {
        cargarListado();
    }

    // ------------------------------------------
    // Lógica para BUSCAR.HTML
    // ------------------------------------------
    const buscarForm = document.getElementById('buscarForm');
    if (buscarForm) {
        buscarForm.addEventListener('submit', (e) => {
            e.preventDefault();
            realizarBusqueda();
        });
    }
});


// FUNCIÓN PRINCIPAL PARA OBTENER DATOS
function obtenerPersonas() {
    // 1. Recuperar el array serializado del local storage
    const personasJSON = localStorage.getItem('personas');
    // 2. Crear array de datos
    return personasJSON ? JSON.parse(personasJSON) : [];
}

// ------------------------------------------
// Funciones de REGISTRO (Guardar)
// ------------------------------------------
function guardarPersona() {
    const nuevaPersona = {
        identificacion: document.getElementById('identificacion').value,
        nombres: document.getElementById('nombres').value,
        apellidos: document.getElementById('apellidos').value,
        email: document.getElementById('email').value,
        tipo: document.getElementById('tipo').value,
    };

    const personas = obtenerPersonas();

    // 2. Almacenar el objeto en el array (en posiciones continuas)
    personas.push(nuevaPersona);
    
    // 3. Guardar el array serializado en el local storage
    localStorage.setItem('personas', JSON.stringify(personas));
    
    alert('Persona registrada con éxito!');
    document.getElementById('registroForm').reset();
}

// ------------------------------------------
// Funciones de LISTADO (Recorrer y Generar Tabla)
// ------------------------------------------
function cargarListado() {
    const personas = obtenerPersonas();
    const tbody = document.getElementById('datosTabla').querySelector('tbody');
    tbody.innerHTML = ''; // Limpia el cuerpo de la tabla

    personas.forEach((persona, index) => {
        const row = tbody.insertRow();
        row.insertCell().textContent = persona.identificacion;
        row.insertCell().textContent = persona.nombres;
        row.insertCell().textContent = persona.apellidos;
        row.insertCell().textContent = persona.email;
        row.insertCell().textContent = persona.tipo;
        
        // Columna de Acciones (Actualizar y Eliminar)
        const accionesCell = row.insertCell();
        
        // Botón Eliminar
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.className = 'eliminar-btn';
        btnEliminar.onclick = () => eliminarPersona(index);
        accionesCell.appendChild(btnEliminar);

        // Botón Actualizar (Nota: la lógica de actualización abre un prompt simple)
        const btnActualizar = document.createElement('button');
        btnActualizar.textContent = 'Actualizar';
        btnActualizar.className = 'actualizar-btn';
        btnActualizar.onclick = () => iniciarActualizacion(index, persona);
        accionesCell.appendChild(btnActualizar);
    });
}

// ------------------------------------------
// Funciones de BÚSQUEDA
// ------------------------------------------
function realizarBusqueda() {
    const parametro = document.getElementById('parametro').value.toLowerCase(); // Parámetro buscado
    const campo = document.getElementById('campo').value; // Campo de búsqueda
    const personas = obtenerPersonas();
    const resultadosTbody = document.getElementById('resultadosTabla').querySelector('tbody');
    resultadosTbody.innerHTML = '';

    // 3. Buscar el parámetro buscado en el array
    const resultados = personas.filter(persona => {
        // Accede al valor del objeto en el campo seleccionado y lo compara
        return String(persona[campo]).toLowerCase().includes(parametro);
    });

    // Mostrar resultados
    resultados.forEach(persona => {
        const row = resultadosTbody.insertRow();
        row.insertCell().textContent = persona.identificacion;
        row.insertCell().textContent = persona.nombres;
        row.insertCell().textContent = persona.apellidos;
        row.insertCell().textContent = persona.email;
        row.insertCell().textContent = persona.tipo;
    });

    if (resultados.length === 0) {
        const row = resultadosTbody.insertRow();
        row.insertCell().textContent = 'No se encontraron resultados.';
        row.cells[0].colSpan = 5;
    }
}


// ------------------------------------------
// Funciones de ACCIONES (Eliminar y Actualizar)
// ------------------------------------------
function eliminarPersona(index) {
    if (confirm('¿Estás seguro de que quieres eliminar este registro?')) {
        const personas = obtenerPersonas();
        // Elimina 1 elemento en la posición 'index'
        personas.splice(index, 1); 
        
        // Vuelve a guardar el array
        localStorage.setItem('personas', JSON.stringify(personas));
        
        // Recarga la lista
        cargarListado(); 
    }
}

function iniciarActualizacion(index, persona) {
    // Ejemplo simplificado: solo se actualiza el nombre
    const nuevoNombre = prompt(`Actualizar Nombre (Actual: ${persona.nombres}):`);
    
    if (nuevoNombre !== null && nuevoNombre.trim() !== "") {
        const personas = obtenerPersonas();
        
        // Actualiza solo el nombre en el objeto en la posición 'index'
        personas[index].nombres = nuevoNombre.trim();
        
        // Vuelve a guardar el array
        localStorage.setItem('personas', JSON.stringify(personas));
        
        alert('Nombre actualizado con éxito!');
        cargarListado();
    }
}