// CONTROL DE PESTAÑAS
const buttons = document.querySelectorAll(".tab-button");
const sections = document.querySelectorAll(".section");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        buttons.forEach(btn => btn.classList.remove("active"));
        sections.forEach(sec => sec.classList.remove("active"));
        button.classList.add("active");
        document.getElementById(button.dataset.section).classList.add("active");
    });
});

// EFECTO DE TARJETA EXPANDIBLE
document.querySelectorAll(".toggle-detalle").forEach(button => {
    button.addEventListener("click", () => {
        const detalle = button.previousElementSibling;
        detalle.classList.toggle("show");
        button.textContent = detalle.classList.contains("show") ? "Ver menos" : "Ver más";
    });
});

// CALCULADORA
const calcularBtn = document.getElementById("btn-calcular");
const resultado = document.getElementById("resultado");

if (calcularBtn) {
    calcularBtn.addEventListener("click", () => {
        const distancia = parseFloat(document.getElementById("distancia").value);
        const consumo = parseFloat(document.getElementById("consumo").value);
        const precio = parseFloat(document.getElementById("precio").value);

        if (isNaN(distancia) || isNaN(consumo) || isNaN(precio) || distancia <= 0 || consumo <= 0 || precio <= 0) {
            resultado.textContent = "⚠️ Por favor, completa todos los campos con valores válidos.";
            resultado.style.color = "red";
            return;
        }

        const galones = distancia / consumo;
        const costo = galones * precio;
        resultado.textContent = `💰 Costo estimado del viaje: $${costo.toLocaleString("es-CO", { minimumFractionDigits: 2 })}`;
        resultado.style.color = "green";
    });
}


