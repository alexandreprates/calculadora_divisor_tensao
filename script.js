document.getElementById("voltage-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const vin = parseFloat(document.getElementById("vin").value);
  const r1Input = document.getElementById("r1").value.trim();
  const r2Input = document.getElementById("r2").value.trim();
  const r1 = parseResistorValue(r1Input);
  const r2 = parseResistorValue(r2Input);
  if (isNaN(vin) || isNaN(r1) || isNaN(r2) || r1 <= 0 || r2 <= 0) {
    document.getElementById("result").textContent = "Por favor, insira valores válidos.";
    return;
  }
  const vout = vin * r2 / (r1 + r2);
  const r1Colors = resistorColorBands(r1);
  const r2Colors = resistorColorBands(r2);
  const r1Visual = renderResistor(r1Colors);
  const r2Visual = renderResistor(r2Colors);
  document.getElementById("result").innerHTML = `
    <p><strong>Tensão de saída:</strong> ${vout.toFixed(2)} V</p>
    <p><strong>R1:</strong> ${r1} Ω → ${r1Colors.join(' - ')}</p>
    ${r1Visual}
    <p><strong>R2:</strong> ${r2} Ω → ${r2Colors.join(' - ')}</p>
    ${r2Visual}
  `;
  document.getElementById("r1-label").textContent = `R1: ${r1} Ω`;
  document.getElementById("r2-label").textContent = `R2: ${r2} Ω`;
  document.getElementById("vout-label").textContent = `Vout: ${vout.toFixed(2)} V`;
});
function parseResistorValue(input) {
  const lower = input.toLowerCase();
  if (lower.endsWith('k')) return parseFloat(lower) * 1e3;
  if (lower.endsWith('m')) return parseFloat(lower) * 1e6;
  return parseFloat(lower);
}
function resistorColorBands(value) {
  const colorList = ['Preto','Marrom','Vermelho','Laranja','Amarelo','Verde','Azul','Violeta','Cinza','Branco'];
  if (value < 1 || value >= 1e9) return ['Inválido'];
  const rounded = Math.round(value);
  const digits = rounded.toString();
  const sig = digits.padEnd(2, '0').substring(0, 2);
  let multiplier = digits.length - 2;
  const first = parseInt(sig[0]);
  const second = parseInt(sig[1]);
  if (isNaN(first) || isNaN(second) || multiplier < 0 || multiplier > 9) return ['Inválido'];
  return [colorList[first], colorList[second], colorList[multiplier], 'Dourado'];
}
function renderResistor(colorNames) {
  if (colorNames.includes('Inválido')) return '';
  const classMap = {
    Preto: 'preto', Marrom: 'marrom', Vermelho: 'vermelho', Laranja: 'laranja',
    Amarelo: 'amarelo', Verde: 'verde', Azul: 'azul', Violeta: 'violeta',
    Cinza: 'cinza', Branco: 'branco', Dourado: 'dourado'
  };
  const faixas = colorNames.map(cor => `<div class="faixa faixa-${classMap[cor]}"></div>`).join('');
  return `<div class="resistor">${faixas}</div>`;
}

document.getElementById("swap-btn").addEventListener("click", () => {
  const r1Input = document.getElementById("r1");
  const r2Input = document.getElementById("r2");
  const temp = r1Input.value;
  r1Input.value = r2Input.value;
  r2Input.value = temp;
});
