document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const docId = urlParams.get("id");

  if (!docId) {
    alert("Error: No ID.");
    window.location.href = "vendedor.html";
    return;
  }

  const puntosInput = document.getElementById("puntos_vendedor");
  const pointsValue = document.querySelector(".points-value");

  // Cargar datos
  db.collection("vendedores").doc(docId).get().then((doc) => {
    if (doc.exists) {
      const v = doc.data();
      document.getElementById("nombre_vendedor").value = v.nombre;
      document.getElementById("telefono_vendedor").value = v.telefono;
      puntosInput.value = v.puntos;
      if(pointsValue) pointsValue.textContent = v.puntos;
    } else {
      alert("No encontrado");
      window.location.href = "vendedor.html";
    }
  });

  puntosInput.addEventListener("input", () => {
    if(pointsValue) pointsValue.textContent = puntosInput.value;
  });

  // Guardar
  document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    db.collection("vendedores").doc(docId).update({
      puntos: parseInt(puntosInput.value)
    }).then(() => {
      alert("Vendedor actualizado");
      window.location.href = "vendedor.html";
    }).catch(err => alert("Error: " + err.message));
  });
});