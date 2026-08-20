const ruleCards = document.querySelectorAll(".rule-card");

ruleCards.forEach((card) => {

    const header = card.querySelector(".rule-header");

    header.addEventListener("click", () => {

        const isActive = card.classList.contains("active");

        // Alle anderen Regelwerke schließen
        ruleCards.forEach((otherCard) => {
            otherCard.classList.remove("active");
        });

        // Angeclicktes Regelwerk öffnen
        if (!isActive) {
            card.classList.add("active");
        }

    });

});