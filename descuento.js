function aplicarDescuento(monto) {
  if (monto <= 300) return monto;
  return monto * 0.9;
}

module.exports = aplicarDescuento;
