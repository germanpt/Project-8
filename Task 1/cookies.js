// function setCookie(name, value, expiry) {
//   const date = new Date();
//   date.setTime(date.getTime() + expiry * 24 * 60 * 60 * 1000);
//   let expiers = date.toUTCString();
//   document.cookie`${name}=${value}; ${expiry}`;
// }

// // setCookie("email", "batman@example.com", 7);
// // console.log(document.cookie);

// function deleteCookie(name, value, expiry) {
//   setCookie(name, null, null);
// }

// function getCookie(name) {
//   const decodeCookie = decodeURIComponent(document.cookie);
//   const cookieArr = decodeCookie.split("; ");
//   let result = null;
//   let cookieWasFound = false;

//   for (let i = 0; i < cookieArr.length && !cookieWasFound; i++) {
//     if (cookieArr[i].indexOf(name) === 0) {
//       result = cookieArr[i].substring(name.length + 1);
//       cookieWasFound = true;
//     }
//   }
//   return result;
// }
function saveCookie() {
  var date = new Date(2025, 20, 2);
  console.log(date);
  document.cookie = "userName=zien;expires=" + date;
  console.log(document.cookie);
}

function setCookie(key, value, expiredate) {
  var cookieString = key + "=" + value;
  if (expiredate) {
    var date = new Date(expiredate);
    cookieString += ";expires=" + date.toUTCString();
  }
  document.cookie = cookieString;
}

function getCookie(key) {
  var name = key + "=";
  var cookiesArr = document.cookie.split(";");

  for (var i = 0; i < cookiesArr.length; i++) {
    var cname = cookiesArr[i];
    while (cname.charAt(0) == " ") {
      cname = cname.substring(1);
    }
    if (cname.indexOf(name) == 0) {
      return cname.substring(name.length, cname.length);
    }
  }
  return "";
}

function hasCookie(key) {
  if (getCookie(key)) {
    return true;
  } else {
    return false;
  }
}

function deleteCookie(key) {
  var date = new Date();
  if (hasCookie(key)) {
    document.cookie = key + "=" + getCookie(key) + ";" + "expires=" + date;
  }
}

function allCookiesList() {
  var cookiesArr = document.cookie.split(";");
  return cookiesArr;
}

var add = (function () {
  return function () {
    var visits = parseInt(getCookie("visits")) || 0;
    visits += 1;
    setCookie("visits", visits);
    return visits;
  };
})();
