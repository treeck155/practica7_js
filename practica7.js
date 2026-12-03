// Ejercicio 1
{
  const libros = [
    { titulo: "JavaScript: The Good Parts", genero: "Programacion" },
    { titulo: "Eloquent JavaScript", genero: "Programacion" },
    { titulo: "Dune", genero: "Ciencia Ficcion" },
    { titulo: "Fundacion", genero: "Ciencia Ficcion" },
    { titulo: "Breve historia del tiempo", genero: "Historia" }
  ];

  const renderizarLibros = () => {
    const generoSeleccionado = document.getElementById("generoSelect").value;
    const ul = document.getElementById("listaLibros");

    const filtrados =
      generoSeleccionado === "Todos"
        ? libros
        : libros.filter((libro) => libro.genero === generoSeleccionado);

    ul.innerHTML = "";
    filtrados.forEach((libro) => {
      const li = document.createElement("li");
      li.textContent = `${libro.titulo} (${libro.genero})`;
      ul.appendChild(li);
    });
  };

  renderizarLibros();
  document.getElementById("generoSelect").addEventListener("change", renderizarLibros);
}

// Ejercicio 2
{
  const carrito = [];

  const actualizarCarrito = () => {
    const nombre = document.getElementById("productoInput").value.trim();
    const cantidad = Number(document.getElementById("cantidadInput").value);
    const estadoDiv = document.getElementById("estadoCarrito");
    const ul = document.getElementById("listaCarrito");

    if (!nombre || Number.isNaN(cantidad) || cantidad <= 0) {
      estadoDiv.textContent = "Ingresa un nombre de producto valido y una cantidad mayor a 0.";
      return;
    }

    carrito.push({ producto: nombre, cantidad });

    const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    estadoDiv.textContent = `Agregado: ${cantidad} x "${nombre}". Total de registros: ${carrito.length} | Unidades totales: ${totalUnidades}.`;

    ul.innerHTML = "";
    carrito.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `${item.producto} — Cantidad: ${item.cantidad}`;
      ul.appendChild(li);
    });

    document.getElementById("productoInput").value = "";
    document.getElementById("cantidadInput").value = "";
  };

  document.getElementById("btnAgregarCarrito").addEventListener("click", actualizarCarrito);
}

// Ejercicio 3
{
  const calcularDuracionDias = () => {
    const inicioStr = document.getElementById("fechaInicio").value;
    const finStr = document.getElementById("fechaFin").value;
    const divResultado = document.getElementById("resultadoDias");

    if (!inicioStr || !finStr) {
      divResultado.textContent = "Selecciona ambas fechas (inicio y fin).";
      return;
    }

    const fechaInicio = new Date(`${inicioStr}T00:00:00`);
    const fechaFin = new Date(`${finStr}T00:00:00`);
    const msPorDia = 1000 * 60 * 60 * 24;
    const diferenciaDias = Math.round((fechaFin - fechaInicio) / msPorDia);

    divResultado.textContent = `Duracion del proyecto (${inicioStr} a ${finStr}): ${diferenciaDias} dias.`;
  };

  document.getElementById("btnCalcularDias").addEventListener("click", calcularDuracionDias);
}

// Ejercicio 4
{
  const generarEtiquetaProducto = () => {
    const nombreProducto = document.getElementById("producto").value.trim() || "Producto sin nombre";
    const caractRaw = document.getElementById("caracteristicas").value;
    const divEtiqueta = document.getElementById("etiquetaProducto");
    const ul = document.getElementById("listaCaracteristicas");

    const listaCaract = caractRaw
      .split(",")
      .map((c) => c.trim())
      .filter((c) => c.length > 0);

    const etiqueta = `Producto: ${nombreProducto} (${listaCaract.length} caracteristicas)`;
    divEtiqueta.textContent = etiqueta;

    ul.innerHTML = "";
    listaCaract.forEach((caract) => {
      const li = document.createElement("li");
      li.textContent = caract;
      ul.appendChild(li);
    });
  };

  document.getElementById("btnGenerarProducto").addEventListener("click", generarEtiquetaProducto);
}

// Ejercicio 5
{
  const procesarNumeros = () => {
    const raw = document.getElementById("numeros").value;
    const divResultado = document.getElementById("resultadoNumeros");

    const todos = raw
      .split(",")
      .map((n) => Number(n.trim()))
      .filter((n) => !Number.isNaN(n));

    const positivos = todos.filter((n) => n > 0);
    const negativos = todos.filter((n) => n < 0);
    const sumaPositivos = positivos.reduce((acc, n) => acc + n, 0);

    divResultado.textContent = `Positivos: [${positivos.join(", ")}] | Negativos: [${negativos.join(", ")}] | Suma de positivos: ${sumaPositivos}`;
  };

  document.getElementById("btnProcesarNumeros").addEventListener("click", procesarNumeros);
}

// Ejercicio 6
{
  const calcularDanoRPG = () => {
    const base = Number(document.getElementById("danoBase").value);
    const resist = Number(document.getElementById("resistencia").value);
    const divResultado = document.getElementById("resultadoDano");

    if (Number.isNaN(base) || Number.isNaN(resist)) {
      divResultado.textContent = "Ingresa valores numericos validos para dano base y resistencia.";
      return;
    }

    const danoCalculado = base * (1 - resist / 100);
    const danoFinal = Math.max(0, danoCalculado);

    divResultado.textContent = `Dano Base: ${base} | Resistencia: ${resist}% | Dano Final: ${danoFinal}`;
  };

  document.getElementById("btnCalcularDano").addEventListener("click", calcularDanoRPG);
}

// Ejercicio 7
{
  const guardarPreferencias = () => {
    const idioma = document.getElementById("idiomaSelect").value;
    const minutos = Number(document.getElementById("tiempoInput").value);
    const divResultado = document.getElementById("resultadoPreferencias");

    if (Number.isNaN(minutos) || minutos < 0) {
      divResultado.textContent = "Ingresa un limite de tiempo valido en minutos.";
      return;
    }

    const ahora = new Date();
    const horaAlmacenada = ahora.toLocaleTimeString();

    const configuracion = {
      idioma,
      limiteMinutos: minutos,
      limiteSegundos: minutos * 60,
      horaAlmacenada
    };

    divResultado.textContent = `Idioma: ${configuracion.idioma} | Limite: ${configuracion.limiteMinutos} min (${configuracion.limiteSegundos} seg) | Hora almacenada: ${configuracion.horaAlmacenada}`;
  };

  document.getElementById("btnGuardarPreferencias").addEventListener("click", guardarPreferencias);
}
