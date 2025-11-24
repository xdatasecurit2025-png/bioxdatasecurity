document.addEventListener("DOMContentLoaded", () => {
  const tbody = document.getElementById("tabla-body");
  const searchInput = document.getElementById("searchInput");
  let registrosGlobales = [];

  // Escuchar cambios
  db.collection("ventas").orderBy("fechaExpiracion", "asc").onSnapshot((snapshot) => {
    registrosGlobales = [];
    snapshot.forEach((doc) => {
      // Importante: Guardamos el ID real de Firestore
      registrosGlobales.push({ id: doc.id, ...doc.data() });
    });
    renderizarTabla(registrosGlobales);
  });

  function renderizarTabla(lista) {
    tbody.innerHTML = "";
    if (lista.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;">Sin registros</td></tr>`;
      return;
    }

    lista.forEach(r => {
      const tr = document.createElement("tr");
      const fecha = r.fechaExpiracion ? r.fechaExpiracion.split('-').reverse().join('/') : '';
      
      tr.innerHTML = `
        <td>${r.nombre}</td>
        <td>${r.telefono}</td>
        <td>${r.marca}</td>
        <td>${r.diasCompra}</td>
        <td>${fecha}</td>
        <td class="product-${(r.plan||'').toLowerCase()}">${r.plan}</td>
        <td class="status-${(r.estado||'').toLowerCase()}">${r.estado}</td>
        <td>
          <button class="action-btn edit" onclick="editar('${r.id}')"><i class="fas fa-edit"></i></button>
          <button class="action-btn delete" onclick="eliminar('${r.id}')"><i class="fas fa-trash"></i></button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  // Buscar
  searchInput.addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    const filtrados = registrosGlobales.filter(r => 
      (r.nombre && r.nombre.toLowerCase().includes(term)) || 
      (r.telefono && r.telefono.includes(term))
    );
    renderizarTabla(filtrados);
  });

  // Funciones Globales
  window.eliminar = (id) => {
    if(confirm("¿Eliminar registro?")) {
      db.collection("ventas").doc(id).delete();
    }
  };

  window.editar = (id) => {
    // Redirigir a la página de edición con el ID en la URL
    window.location.href = `editarregistro.html?id=${id}`;
  };
});