
function getNthDay(nth,day,month,year) {
  // nth : negative for nth from end of month
  // day : weekday number 0-6
  // month : 1-12, converted to 0-11 in script below

  var d = new Date();//year.padStart(4,"20") + "-" + month.padStart(2,"0"));
  if (year) d.setFullYear(year);
  if (month) d.setMonth(month-1);
  d.setDate(1); // Roll to the first day of month

  let sign = nth/Math.abs(nth);
  if (nth>0) {
    // from top of month

  } else if (nth<0) {
    // from end of month
    d.setMonth(d.getMonth() + 1);
  }

  do { // Roll the days backwards until day match.
    d.setDate(d.getDate() + sign);
  } while (d.getDay() !== day);
  d.setDate(d.getDate() + sign * (Math.abs(nth)-1)*7);
  return d.toDateString();
}
