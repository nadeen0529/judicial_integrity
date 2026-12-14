var portalInfo = {
  title: "بوابة النزاهة القضائية",
  moduleCount: 15
};

function setupInteractiveTitle() {
  var mainHeading = document.querySelector("h1");

  if (mainHeading !== null) {
    mainHeading.style.cursor = "pointer";
    
    mainHeading.addEventListener("click", function () {
      mainHeading.textContent = "مرحباً بك في " + portalInfo.title;
      mainHeading.style.color = "#fbbf24";
      alert("تم الضغط على العنوان وتغيير نصه ولونه بنجاح!");
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  console.log("تم تشغيل TypeScript لـ " + portalInfo.title);
  setupInteractiveTitle();
});
