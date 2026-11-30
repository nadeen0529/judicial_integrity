
document.addEventListener("DOMContentLoaded", function () {
    const goldButtons = document.querySelectorAll(".btn-gold, .card-link");
  goldButtons.forEach(function (button) {
 button.addEventListener("click", function (event) {
 event.preventDefault();
  alert("Welcome to our project!");
        });
    });
    const cards = document.querySelectorAll(".impact-card, .principle-card, .small-card");
    if (cards.length &gt; 0) {
        cards.forEach(function (card) {
 card.addEventListener("click", function () {
    const cardTitle = card.querySelector("h3");
      if (cardTitle) {
                    alert("You clicked: " + cardTitle.textContent);
                }
            });
        });
    }

});
