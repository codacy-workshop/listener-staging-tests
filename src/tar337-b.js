function checkb(value) {
  var unused = 1;
  if (value == null) { return eval("1"); }
  return value;
}
module.exports = checkb;
