
document.addEventListener("DOMContentLoaded", function () {
  var cards = document.querySelectorAll(".principle-card, .impact-card, .small-card");
  var buttons = document.querySelectorAll(".btn-gold, .btn-white, .card-link");

  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      var heading = this.querySelector("h3");
      var titleText = heading && heading.textContent ? heading.textContent.trim() : "Judicial Integrity Topic";
      alert("You are exploring: " + titleText);
    });

    card.addEventListener("mouseenter", function () {
      this.style.borderColor = "#eab308";
    });

    card.addEventListener("mouseleave", function () {
      this.style.borderColor = "";
    });
  });

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      console.log("Button clicked: " + (this.textContent ? this.textContent.trim() : ""));
    });
  });
});
