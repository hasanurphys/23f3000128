function designFilter() {

  const type = document.getElementById("filterType").value;
  const approx = document.getElementById("approxType").value;
  const n = parseInt(document.getElementById("order").value);
  const fc = parseFloat(document.getElementById("fc").value);

  const w = [];
  const mag = [];
  const phase = [];

  for (let i = -1; i <= 5; i += 0.02) {
    let omega = Math.pow(10, i);
    w.push(omega);

    let H;
    if (type === "lp") {
      H = 1 / Math.sqrt(1 + Math.pow(omega / (2 * Math.PI * fc), 2 * n));
    } else if (type === "hp") {
      H = 1 / Math.sqrt(1 + Math.pow((2 * Math.PI * fc) / omega, 2 * n));
    } else {
      H = (omega / (2 * Math.PI * fc)) /
          Math.sqrt(1 + Math.pow(omega / (2 * Math.PI * fc), 2 * n));
    }

    mag.push(20 * Math.log10(H));
    phase.push(-n * Math.atan(omega / (2 * Math.PI * fc)) * 180 / Math.PI);
  }

  Plotly.newPlot("bodeMag", [{
    x: w, y: mag, type: 'scatter'
  }], {
    title: "Bode Magnitude",
    xaxis: { type: 'log', title: 'Frequency (rad/s)' },
    yaxis: { title: 'Magnitude (dB)' }
  });

  Plotly.newPlot("bodePhase", [{
    x: w, y: phase, type: 'scatter'
  }], {
    title: "Bode Phase",
    xaxis: { type: 'log', title: 'Frequency (rad/s)' },
    yaxis: { title: 'Phase (deg)' }
  });

  // Poles (Butterworth prototype)
  const polesX = [];
  const polesY = [];

  for (let k = 0; k < n; k++) {
    let theta = Math.PI * (2 * k + 1 + n) / (2 * n);
    polesX.push(Math.cos(theta));
    polesY.push(Math.sin(theta));
  }

  Plotly.newPlot("pzPlot", [{
    x: polesX,
    y: polesY,
    mode: 'markers',
    marker: { size: 10 }
  }], {
    title: "Pole-Zero Plot",
    xaxis: { title: 'Real Axis', zeroline: true },
    yaxis: { title: 'Imag Axis', zeroline: true }
  });

  // RLC estimation (normalized)
  let R = 1;
  let L = 1 / (2 * Math.PI * fc);
  let C = 1 / (2 * Math.PI * fc);

  document.getElementById("rlcOutput").innerText =
    `R = ${R} Ω\nL = ${L.toExponential(3)} H\nC = ${C.toExponential(3)} F\n\n(Scale values as per impedance level)`;
}
