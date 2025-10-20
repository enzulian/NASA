document.addEventListener("DOMContentLoaded", () => {

  const inputBuscar = document.getElementById("inputBuscar");
  const btnBuscar = document.getElementById("btnBuscar");
  const contenedor = document.getElementById("contenedor");

  btnBuscar.addEventListener("click", () => {
    const termino = inputBuscar.value.trim();

    if (termino === "") {
      contenedor.innerHTML = `<p class="text-center text-danger">⚠️ Por favor, ingresa un término para buscar.</p>`;
      return;
    }

    const url = `https://images-api.nasa.gov/search?q=${termino}`;

    fetch(url)
      .then(response => response.json())
      .then(data => {
        contenedor.innerHTML = "";
        const items = data.collection.items;

        if (!items || items.length === 0) {
          contenedor.innerHTML = `<p class="text-center text-warning">No se encontraron resultados para "${termino}".</p>`;
          return;
        }

        let html = '<div class="row row-cols-1 row-cols-md-3 g-4">';
        items.forEach(item => {
          const info = item.data[0];
          const img = item.links ? item.links[0].href : "";

          html += `
            <div class="col">
              <div class="card h-100 shadow-sm">
                <img src="${img}" class="card-img-top" alt="${info.title}">
                <div class="card-body">
                  <h5 class="card-title">${info.title}</h5>
                  <p class="card-text">
                    ${info.description ? info.description.substring(0, 150) + "..." : "Sin descripción disponible."}
                  </p>
                  <p class="text-muted">
                    <small> ${new Date(info.date_created).toLocaleDateString("es-ES")}</small>
                  </p>
                </div>
              </div>
            </div>
          `;
        });
        html += "</div>";

        contenedor.innerHTML = html;
      })
      .catch(error => {
        console.error("Error al obtener los datos:", error);
        contenedor.innerHTML = `<p class="text-center text-danger">Ocurrió un error al buscar las imágenes.</p>`;
      });
  });

  inputBuscar.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      btnBuscar.click();
    }
  });

});