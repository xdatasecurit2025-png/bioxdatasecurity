document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const docId = urlParams.get("id"); // Obtenemos el ID de la URL

  if (!docId) {
    alert("No se encontró el ID del cliente.");
    window.location.href = "registroclie.html";
    return;
  }

  const diasInput = document.getElementById("dias_compra");
  const fechaFinInput = document.getElementById("fecha_fin");
  const editIdSpan = document.querySelector(".edit-id");
  if(editIdSpan) editIdSpan.textContent = docId;

  // Cargar datos actuales
  db.collection("ventas").doc(docId).get().then((doc) => {
    if (doc.exists) {
      const data = doc.data();
      document.getElementById("nombre_cliente").value = data.nombre;
      document.getElementById("telefono").value = data.telefono;
      diasInput.value = data.diasCompra;
      fechaFinInput.value = data.fechaExpiracion;
      document.getElementById("Plan").value = data.plan;
      document.getElementById("estado").value = data.estado;
    } else {
      alert("Registro no existe");
      window.location.href = "registroclie.html";
    }
  });

  // Calcular nueva fecha
  diasInput.addEventListener("input", () => {
    const dias = parseInt(diasInput.value);
    if (!isNaN(dias)) {
      const hoy = new Date();
      hoy.setDate(hoy.getDate() + dias);
      fechaFinInput.value = hoy.toISOString().split('T')[0];
    }
  });

  // Guardar Cambios
  document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    db.collection("ventas").doc(docId).update({
      diasCompra: parseInt(diasInput.value),
      fechaExpiracion: fechaFinInput.value,
      plan: document.getElementById("Plan").value,
      estado: document.getElementById("estado").value
    }).then(() => {
      alert("Cliente actualizado correctamente");
      window.location.href = "registroclie.html";
    }).catch(err => alert("Error: " + err.message));
  });
});