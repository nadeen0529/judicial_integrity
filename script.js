
var config = {
  portalTitle: "Judicial Integrity Civic Portal",
  version: "1.0.0",
  totalModules: 15
};

function initNavigation() {
  var currentPath = window.location.pathname.split("/").pop() || "index.html";
  var navLinks = document.querySelectorAll("nav a");

  navLinks.forEach(function (link) {
    var href = link.getAttribute("href");
    if (href !== null && href === currentPath) {
      link.classList.add("text-yellow-400", "font-bold");
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  console.log("[TypeScript] " + config.portalTitle + " initialized with " + config.totalModules + " modules.");
  initNavigation();

  var actionBtn = document.getElementById("actionBtn");
  if (actionBtn !== null) {
    actionBtn.addEventListener("click", function (event) {
      event.preventDefault();
      alert(" اهلاااا بكككك تم استلام تفاعلك بنجاح في بوابة النزاهة القضائية!");
    });
  }
});
```

أنشئي ملفاً باسم **`script.js`** على GitHub وألصقي الكود فيه، وبذلك يكتمل ربط الـ TypeScript والـ JavaScript في موقعكِ بنجاح! 🚀
