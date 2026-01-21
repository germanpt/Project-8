var main = document.querySelector("main");
var img = document.createElement("img");
var p = document.createElement("p");

main.append(img);
img.src = getCookie("src");
main.append(p);
p.innerHTML =
  "Welcome <span>" +
  getCookie("userName") +
  "</span> and you are " +
  getCookie("userAge") +
  " years old and you are visited site " +
  (getCookie("visits") || 1);

var color = getCookie("color");
if (color) {
  var span = p.querySelector("span");
  if (span) {
    span.style.color = color;
  }
}
