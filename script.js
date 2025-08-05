document.getElementById("footprintForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const electricity = parseFloat(document.getElementById("electricity").value);
  const fuel = parseFloat(document.getElementById("fuel").value);
  const waste = parseFloat(document.getElementById("waste").value);

  // Approximate emission factors
  const electricityFactor = 0.85; // kg CO2 per kWh
  const fuelFactor = 2.31;        // kg CO2 per litre of petrol
  const wasteFactor = 0.57;       // kg CO2 per kg of waste

  const totalFootprint = (electricity * electricityFactor) +
                         (fuel * fuelFactor) +
                         (waste * wasteFactor);

  localStorage.setItem("carbonFootprint", totalFootprint.toFixed(2));

  window.location.href = "result.html";
});
