function generateCard() {
  let cards = document.getElementsByName("card");
  let message = document.getElementById("msg").value;
  let selectedImage = "";

  for (let i = 0; i < cards.length; i++) {
    if (cards[i].checked) {
      selectedImage = cards[i].value;
    }
  }

  if (selectedImage === "") {
    alert("Please select a card");
    return;
  }

  let preview = window.open("", "", "width=400,height=500");

  preview.document.write(
    "<html><head><title>Preview</title>" +
      "<style>body{text-align:center;font-family:Arial;} img{width:300px;}</style>" +
      "</head><body>" +
      "<img src='" +
      selectedImage +
      "'>" +
      "<p>" +
      message +
      "</p>" +
      "<button onclick='window.close()'>Close</button>" +
      "</body></html>",
  );
}
