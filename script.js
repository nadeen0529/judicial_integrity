
var portalInfo = {
  title: "بوابة النزاهة القضائية",
  moduleCount: 15
};

function setupInteractiveTitle() {
  var mainHeading = document.querySelector("h1, h2, header");

  if (mainHeading !== null) {
    mainHeading.style.cursor = "pointer";
    
    mainHeading.addEventListener("click", function () {
      mainHeading.style.color = "#fbbf24";
      alert("تم الضغط على العنوان وتغيير لونه بنجاح بواسطة TypeScript!");
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  console.log("تم تشغيل TypeScript لـ " + portalInfo.title);
  setupInteractiveTitle();
});
