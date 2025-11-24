document.addEventListener("DOMContentLoaded", () => {
  const statTotalClientes = document.getElementById("stat-total-clientes");
  const statExpiran = document.getElementById("stat-expiran");
  const statTotalVendedores = document.getElementById("stat-total-vendedores");

  // 1. Contar Total de Clientes (Colección 'ventas')
  db.collection("ventas").onSnapshot((snap) => {
    if(statTotalClientes) statTotalClientes.textContent = snap.size;

    // Calcular expiraciones dentro del snapshot de ventas
    let conteoExpiran = 0;
    const hoy = new Date();
    
    snap.forEach((doc) => {
      const data = doc.data();
      if (data.fechaExpiracion) {
        // Asegurar formato fecha YYYY-MM-DD
        const fechaExp = new Date(data.fechaExpiracion + "T00:00:00");
        const diffTime = fechaExp - hoy;
        const diffDias = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        // CONDICIÓN SOLICITADA: Entre 0 y 3 días
        if (diffDias >= 0 && diffDias <= 3) {
          conteoExpiran++;
        }
      }
    });
    if(statExpiran) statExpiran.textContent = conteoExpiran;
  });

  // 2. Contar Total Vendedores (Colección 'vendedores')
  db.collection("vendedores").onSnapshot((snap) => {
    if(statTotalVendedores) statTotalVendedores.textContent = snap.size;
  });
});