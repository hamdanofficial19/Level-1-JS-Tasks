let myName = "MuhaMmAd HaMdAn";
alert("Press f12 or crtl + shift + I and go to console section for output");
console.log("Uppercase:", myName.toUpperCase());
console.log("Lowercase:", myName.toLowerCase());

let titleCaseName = myName
  .toLowerCase()
  .split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

console.log("Title Case:", titleCaseName);