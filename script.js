const ruleCards = document.querySelectorAll(".rule-card");

ruleCards.forEach((card) => {

    const header = card.querySelector(".rule-header");

    header.addEventListener("click", () => {

        const isActive = card.classList.contains("active");

        ruleCards.forEach((otherCard) => {
            otherCard.classList.remove("active");
        });

        if (!isActive) {
            card.classList.add("active");
        }

    });

});