interface CardTopic {
  title: string;
}

document.addEventListener("DOMContentLoaded", (): void => {
  const cards: NodeListOf<HTMLElement> = document.querySelectorAll(".principle-card, .impact-card, .small-card");
  const buttons: NodeListOf<HTMLElement> = document.querySelectorAll(".btn-gold, .btn-white, .card-link");

  cards.forEach((card: HTMLElement): void => {
    card.addEventListener("click", function (this: HTMLElement): void {
      const heading: HTMLElement | null = this.querySelector("h3");
      const topic: CardTopic = {
        title: heading && heading.textContent ? heading.textContent.trim() : "Judicial Integrity Topic"
      };
      alert("You are exploring: " + topic.title);
    });

    card.addEventListener("mouseenter", function (this: HTMLElement): void {
      this.style.borderColor = "#eab308";
    });

    card.addEventListener("mouseleave", function (this: HTMLElement): void {
      this.style.borderColor = "";
    });
  });

  buttons.forEach((btn: HTMLElement): void => {
    btn.addEventListener("click", function (this: HTMLElement): void {
      console.log("Button clicked: " + (this.textContent ? this.textContent.trim() : ""));
    });
  });
});
