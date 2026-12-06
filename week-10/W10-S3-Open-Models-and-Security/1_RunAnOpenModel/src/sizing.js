// Will a model fit on this machine?
//
// TODO 2: estimateMemoryGB(paramsBillions, bits)
//   The weights take paramsBillions x bits / 8 gigabytes. Add 20% for the context and runtime.
//   Round to one decimal place. A 7B model at 4 bits: 7 x 4 / 8 = 3.5, x 1.2 = 4.2 GB.
function estimateMemoryGB(paramsBillions, bits) {
  return 0;
}

// TODO 3: fitsOn(paramsBillions, bits, ramGB) is true if the estimate is no more than 75% of the RAM,
//   leaving room for the operating system and your other apps.
function fitsOn(paramsBillions, bits, ramGB) {
  return false;
}

module.exports = { estimateMemoryGB, fitsOn };
