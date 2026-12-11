document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".principle-card, .impact-card, .small-card");
  const buttons = document.querySelectorAll(".btn-gold, .btn-white, .card-link");

  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      const heading = this.querySelector("h3");
      const titleText = heading ? heading.textContent : "Judicial Integrity Topic";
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
      console.log("Button clicked: " + this.textContent.trim());
    });
  });
});
