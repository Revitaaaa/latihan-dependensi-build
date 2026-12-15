function hitungDiskon(harga, persen) {
  if (harga < 0 || persen < 0 || persen > 100) {
    throw new Error('Input tidak valid');
  }
  return harga - (harga * persen) / 100;
}

module.exports = { hitungDiskon };