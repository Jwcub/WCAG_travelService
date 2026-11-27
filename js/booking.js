"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* 
        Hantera resebokning
    */

    // Resa så snart som möjligt
    const travelSoon = document.getElementById("booking-gonow");
    const bookingTime = document.getElementById("booking-time");
    const bookingDate = document.getElementById("booking-date");

    travelSoon.addEventListener("change", function () {
        if (this.checked) {
            bookingTime.type = "text";
            bookingTime.value = "Snarast";
            bookingTime.disabled = true;
            bookingTime.removeAttribute('required');

            bookingDate.type = "text";
            bookingDate.value = "Snarast";
            bookingDate.disabled = true;
            bookingDate.removeAttribute('required');
        } else {
            bookingTime.type = "time";
            bookingTime.disabled = false;
            bookingTime.setAttribute('required', '');

            bookingDate.type = "date";
            bookingDate.disabled = false;
            bookingDate.setAttribute('required', '');
        }
    });

    // Sparade resmål
    const bookingFrom = document.getElementById("booking-from");
    const bookingTo = document.getElementById("booking-to");
    const savedTravelsFrom = document.getElementById("saved-from");
    const savedTravelsTo = document.getElementById("saved-to");

    savedTravelsFrom.addEventListener("click", function (e) {
        if (e.target.tagName === "BUTTON") {
        bookingFrom.value = e.target.value;
        }
    });

       savedTravelsTo.addEventListener("click", function (e) {
        if (e.target.tagName === "BUTTON") {
        bookingTo.value = e.target.value;
        }
    });

    // Boka returresa
    const bookReturn = document.getElementById("book-return");
    const returnArea = document.getElementById("return-area");
    const returnDate = document.getElementById("return-date");
    const returnTime = document.getElementById("return-time");

    bookReturn.addEventListener("change", function () {
        if (this.checked) {
            returnArea.style.display = "block"; // Korrekt sätt att ändra stil
        } else {
            returnArea.style.display = "none";
            returnDate.value = "";
            returnTime.value = "";
        }
    });

    // Bekräfta bokning
    const booking = document.getElementById("booking");
    booking.addEventListener('submit', (e) => {
        e.preventDefault();

        document.getElementById('booking').style.display = "none";
        document.getElementById('confirm-booking').style.display = "block";
        
        // Valda hjälpmedel
        let bookingAid = document.querySelectorAll('input[name="booking-aid"]:checked');
        let bookingAidList = [];
        bookingAid.forEach((checkbox) => {
            bookingAidList.push(checkbox.value); 
        });

        // Hantera tidsvisning om "resa så snart som möjligt" är vald.
        let displayTime = "";
        if (!travelSoon.checked) {
        displayTime = ", kl " + bookingTime.value;
        }

        // Skapa fält för returresa om valt.
        let returnHtml = "";
        if (bookReturn.checked) {

            returnHtml = `
            <div class="contentgrid__content">
                <strong>Retur:</strong> ${returnDate.value}, kl ${returnTime.value}
            </div>
            `;
        }

        // Generera bekräftelsevy av resedetaljer
        const confirmBookingArea = document.getElementById("confirm-booking");
        
        const bookingHelper = document.getElementById("ledsagare");
        const bookingPassenger = document.getElementById("medresenar");
        const bookingMessage = document.getElementById("booking-message");

        confirmBookingArea.innerHTML = `
        <strong id="double-check">Kontrollera att följande uppgifter stämmer.</strong>
        

         <section class="contentgrid">
            <div class="contentgrid__icon">
            <i class="fa-solid fa-calendar" aria-hidden="true"></i>
            </div>

            <div class="contentgrid__content">
                 <strong>Upphämtning:</strong> ${bookingDate.value} ${displayTime}
            </div>

                ${returnHtml}

        </section>

        <section class="contentgrid">
            <div class="contentgrid__icon">
            <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
            </div>

            <div class="contentgrid__content">
                <strong>Resa från:</strong> ${bookingFrom.value}
            </div>

            <div class="contentgrid__content">
                <strong>Resa till:</strong> ${bookingTo.value}
            </div>
        </section>

        <section class="contentgrid">
            <div class="contentgrid__icon">
            <i class="fa-solid fa-universal-access" aria-hidden="true"></i>
            </div>

            <div class="contentgrid__content">
                <strong>Hjälpmedel & tillval:</strong> ${bookingAidList} ${bookingHelper.value > 0 ? `, ${bookingHelper.value} ledsagare` : ""}  ${bookingPassenger.value > 0 ? `, ${bookingPassenger.value} medresenärer` : ""}
            </div>
        </section>

        <section class="contentgrid">
            <div class="contentgrid__icon">
                <i class="fa-solid fa-message" aria-hidden="true" aria-hidden="true"></i>
            </div>
            <div class="contentgrid__content">
                <strong>Meddelande till chaufför:</strong> ${bookingMessage.value}
            </div>
        </section>

        <section class="contentgrid">
            <div class="contentgrid__icon" aria-hidden="true">
                <i class="fa-solid fa-money-bill"></i>
            </div>
            <div class="contentgrid__content">
                <strong>Kostnad:</strong> 50kr
            </div>
        </section>

        

        <div id="booking-buttons">
            <button id="change-booking" type="button" class="button--grey">
            <span class="icon-margin-right">Ändra</span> <i class="fa-regular fa-pen-to-square" aria-hidden="true"></i>
            </button>

            <button id="confirm-booking-button" type="button" id="confirm-booking" class="button--green">
                <span class="icon-margin-right">Genomför bokning</span><i class="fa-solid fa-check" aria-hidden="true"></i>
            </button>
        </div>
        `;

    // Ändra rubrik till "beäkräfta resa" och skrolla upp till rubrik vid knapptryck.
    document.getElementById("title--book-journey").innerHTML="Bekräfta resa";
    document.getElementById("booking-content").scrollIntoView({ behavior: "smooth" });

    // Dölj "boka återkommande resa"-knapp
    document.getElementById("reaccurent-button").style.display = "none";

    // Dölj bekräftelseformulär vid tryck på "ändra resa"
    const changeBooking = document.getElementById("change-booking");
    changeBooking.addEventListener("click", () => {
        document.getElementById('booking').style.display = "block";
        document.getElementById('confirm-booking').style.display = "none";
    });

    // Funktion för bekräfta resa
    const confirmBookingButton = document.getElementById("confirm-booking-button");
    confirmBookingButton.addEventListener("click", () => {
        document.getElementById("title--book-journey").scrollIntoView({ behavior: "smooth" });

        const bookingButtons = document.getElementById("booking-buttons");
        
        const boxes = document.getElementsByClassName("contentgrid");

        for (let i = 0; i < boxes.length; i++) {
            boxes[i].style.backgroundColor = "#C0DDB7";
        }

        document.getElementById("title--book-journey").innerHTML="Bokning bekräftad";
        document.getElementById("double-check").innerHTML="Bokningen lyckades!";

        bookingButtons.innerHTML = ` 
        <button class="button--grey">
            <span class="icon-margin-right">Avboka resa</span> <i class="fa-solid fa-x" aria-hidden="true"></i>
        </button>
        `;
    });

    });

});