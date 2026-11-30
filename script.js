document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".impact-card, .principle-card, .small-card");
    cards.forEach(function (card) {
        card.addEventListener("mouseenter", function () {
            card.style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.15)";
            card.style.transform = "translateY(-4px)";
            card.style.transition = "all 0.3s ease";
        });
        card.addEventListener("mouseleave", function () {
            card.style.boxShadow = "none";
            card.style.transform = "translateY(0)";
        });
    });

});
```
