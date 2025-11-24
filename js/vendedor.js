document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formVendedor");
  const tbody = document.getElementById("tabla-vendedores");

  // Validaciones
  document.getElementById("nombre_vendedor").addEventListener("input", e => e.target.value = e.target.value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ\s]/g, ""));
  document.getElementById("telefono_vendedor").addEventListener("input", e => e.target.value = e.target.value.replace(/[^0-9]/g, "").slice(0, 9));

  // Listar en tiempo real
  db.collection("vendedores").orderBy("nombre").onSnapshot((snapshot) => {
    tbody.innerHTML = "";
    snapshot.forEach((doc) => {
      const v = doc.data();
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${v.nombre}</td>
        <td>${v.telefono}</td>
        <td>${v.puntos}</td>
        <td>
          <button class="action-btn edit" onclick="editarVendedor('${doc.id}')"><i class="fas fa-edit"></i></button>
          <button class="action-btn delete" onclick="eliminarVendedor('${doc.id}')"><i class="fas fa-trash"></i></button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  });

  // Crear Vendedor
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    db.collection("vendedores").add({
      nombre: document.getElementById("nombre_vendedor").value,
      telefono: document.getElementById("telefono_vendedor").value,
      puntos: parseInt(document.getElementById("puntos_vendedor").value),
      fechaRegistro: firebase.firestore.FieldValue.serverTimestamp()
    }).then(() => {
      form.reset();
      alert("Vendedor registrado");
    }).catch(err => alert("Error: " + err.message));
  });

  window.eliminarVendedor = (id) => {
    if(confirm("¿Eliminar vendedor?")) db.collection("vendedores").doc(id).delete();
  };

  window.editarVendedor = (id) => {
    // Redirigir a archivo singular
    window.location.href = `editarvendedor.html?id=${id}`;
  };
});