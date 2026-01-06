const aplicarDescuento = require('./descuento');

test('aplica 10% de descuento si el monto es mayor a 300', () => {
  expect(aplicarDescuento(400)).toBe(360);
});
