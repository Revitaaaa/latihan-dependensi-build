const { hitungDiskon } = require('../src/index');

test('menghitung potongan harga dengan benar', () => {
  expect(hitungDiskon(100000, 10)).toBe(90000);
});

test('melempar error jika persentase tidak valid', () => {
  expect(() => hitungDiskon(100000, 150)).toThrow('Input tidak valid');
});