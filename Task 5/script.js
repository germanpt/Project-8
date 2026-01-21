const anchors = document.querySelectorAll("a");
let isExecuted = false;

for (let index = 0; index < anchors.length; index++) {
  anchors[index].addEventListener(
    "click",
    function () {
      if (isExecuted) return;

      const headerElement = document.getElementById("header");
      const duplicatedHeader = headerElement.cloneNode(true);

      const container = document.querySelector(".center");
      container.append(duplicatedHeader);

      document.getElementById("nav").style.listStyleType = "circle";

      headerElement.style.marginLeft = "80%";
      duplicatedHeader.style.marginRight = "80%";

      isExecuted = true;
    },
    { once: true },
  );
}
