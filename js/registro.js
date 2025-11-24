document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const diasInput = document.getElementById("dias_compra");
  const fechaFinInput = document.getElementById("fecha_fin");

  // Validaciones
  document.getElementById("nombre_cliente").addEventListener("input", e => e.target.value = e.target.value.replace(/[0-9]/g, ""));
  document.getElementById("telefono").addEventListener("input", e => e.target.value = e.target.value.replace(/[^0-9]/g, "").slice(0, 9));

  // Calcular Fecha
  diasInput.addEventListener("input", () => {
    const dias = parseInt(diasInput.value);
    if (!isNaN(dias)) {
      const hoy = new Date();
      hoy.setDate(hoy.getDate() + dias);
      fechaFinInput.value = hoy.toISOString().split('T')[0];
    }
  });

  // Guardar en Firebase
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre_cliente").value;
    const telefono = document.getElementById("telefono").value;

    if (telefono.length !== 9) return alert("Teléfono debe tener 9 dígitos");

    db.collection("ventas").add({
      nombre: nombre,
      telefono: telefono,
      marca: document.getElementById("marca_celular").value,
      diasCompra: parseInt(diasInput.value),
      fechaExpiracion: fechaFinInput.value,
      plan: document.getElementById("Plan").value,
      estado: document.getElementById("estado").value,
      fechaRegistro: firebase.firestore.FieldValue.serverTimestamp()
    }).then(() => {
      alert("Venta registrada correctamente");
      window.location.href = "registroclie.html";
    }).catch(err => alert("Error: " + err.message));
  });
});