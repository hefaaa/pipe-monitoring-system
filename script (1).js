function showView(id) {
    document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
  }
  
  function openPipe(pipe) {
    const data = {
      "IN‑001": { ph: "7.1", turbidity: "2 NTU", tds: "410 ppm", status: "NORMAL" },
      "IN‑002": { ph: "9.2", turbidity: "12 NTU", tds: "830 ppm", status: "CRITICAL" },
      "IN‑003": { ph: "6.6", turbidity: "5 NTU", tds: "520 ppm", status: "AT RISK" }
    };
  
    document.getElementById("pipeTitle").innerText = `Pipe ${pipe}`;
    document.getElementById("ph").innerText = data[pipe].ph;
    document.getElementById("turbidity").innerText = data[pipe].turbidity;
    document.getElementById("tds").innerText = data[pipe].tds;
    document.getElementById("pipeStatus").innerText = data[pipe].status;
  
    document.getElementById("pipeDetails").classList.remove("hidden");
  }
  
  function resolve() {
    alert("Incident resolved. Pipe isolated and supply restored.");
  }
  