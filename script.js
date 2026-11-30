
document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".impact-card, .principle-card, .small-card");
    cards.forEach(function (card) {
card.addEventListener("click", function () {
    cards.forEach(function (c) {
 c.style.border = "1px solid #ccc";
      c.style.transform = "scale(1)";
            });
            card.style.border = "2px solid goldenrod";
            card.style.transform = "scale(1.02)";
            card.style.transition = "all 0.3s ease";
        });
    });
    const buttons = document.querySelectorAll(".btn-gold, .card-link");
    buttons.forEach(function (button) {
        button.addEventListener("mouseenter", function () {
            button.style.opacity = "0.85";
        });
        button.addEventListener("mouseleave", function () {
            button.style.opacity = "1";
        });
    });

});

```

---

### ✨ الخيار الثاني: تأثير مرور الماوس والتكبير الديناميكي (Dynamic Hover &amp;
