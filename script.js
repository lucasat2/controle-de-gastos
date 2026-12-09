function formatarReal(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

console.log(formatarReal(1234.5)); // R$ 1.234,50



function gastoValido(descricao, valor) {
  if (descricao.trim() === "") {
    return false;
  }
  if (valor <= 0) {
    return false;
  }
  return true;
}

console.log(gastoValido("Mercado", 50));  // true
console.log(gastoValido("   ", 50));      // false
console.log(gastoValido("Mercado", 0));   // false


function alertaLimite(total, limite) {
  if (total > limite) {
    return `Atenção: você passou ${formatarReal(total - limite)} do limite!`;
  } else if (total >= limite * 0.8) {
    return "Cuidado: você já usou mais de 80% do limite.";
  } else {
    return `Tudo certo. Ainda restam ${formatarReal(limite - total)}.`;
  }
}

console.log(alertaLimite(1200, 1000));  // Atenção: você passou R$ 200,00 do limite!
console.log(alertaLimite(850, 1000));   // Cuidado: você já usou mais de 80% do limite.
console.log(alertaLimite(300, 1000));   // Tudo certo. Ainda restam R$ 700,00.