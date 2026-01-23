// script.js
document.addEventListener('DOMContentLoaded', () => {

    const storyEventsContainer = document.getElementById('story-events');
    const finalCta = document.getElementById('final-cta');

    // Get dashboard elements
    const cashEl = document.getElementById('cash');
    const salesEl = document.getElementById('sales');
    const debtsEl = document.getElementById('debts');
    const inventoryEl = document.getElementById('inventory');

    // Define the story as a series of events
    const story = [
        {
            title: "فروش نقدی",
            titleClass: "sale",
            details: "فروش ۲ دانه کتاب. پول نقد دریافت شد.",
            action: () => {
                updateValue(salesEl, 2 * 250, true);
                updateValue(cashEl, 500, true);
                updateValue(inventoryEl, -2, true, " دانه");
                highlight(salesEl);
                highlight(cashEl);
                highlight(inventoryEl, 'red');
            }
        },
        {
            title: "خرید قرضه",
            titleClass: "purchase",
            details: "خرید ۱۰ دانه کتاب جدید. پرداخت بعداً.",
            action: () => {
                updateValue(debtsEl, 10 * 150, true); // Assuming purchase price is 150
                updateValue(inventoryEl, 10, true, " دانه");
                highlight(debtsEl, 'red');
                highlight(inventoryEl);
            }
        },
        {
            title: "فروش قرضه",
            titleClass: "sale",
            details: "فروش ۳ دانه کتاب به احمد. پرداخت بعداً.",
            action: () => {
                updateValue(salesEl, 3 * 250, true);
                // Cash does NOT change
                updateValue(inventoryEl, -3, true, " دانه");
                highlight(salesEl);
                highlight(inventoryEl, 'red');
            }
        },
        {
            title: "پرداخت کرایه",
            titleClass: "purchase",
            details: "پرداخت ۱۰۰۰ افغانی بابت کرایه دکان.",
            action: () => {
                updateValue(cashEl, -1000, true);
                highlight(cashEl, 'red');
            }
        }
    ];

    // --- Core Storytelling Engine ---
    let currentStep = 0;
    function runStory() {
        if (currentStep >= story.length) {
            // Story is over, show the final call to action
            setTimeout(() => finalCta.classList.add('show'), 1000);
            return;
        }

        const event = story[currentStep];

        // Create and display the event card
        const eventDiv = document.createElement('div');
        eventDiv.className = 'story-event';
        eventDiv.innerHTML = `<div class="story-event-title ${event.titleClass}">${event.title}</div><div class="story-event-details">${event.details}</div>`;
        storyEventsContainer.appendChild(eventDiv);

        // Make it visible
        setTimeout(() => eventDiv.classList.add('visible'), 100);

        // Run the associated dashboard update
        setTimeout(() => event.action(), 600);

        // Move to the next step
        currentStep++;
        setTimeout(runStory, 3000); // Wait 3 seconds before showing the next event
    }

    // --- Helper Functions ---
    function updateValue(element, change, isRelative, unit = " افغانی") {
        const currentValue = parseFloat(element.innerText.replace(/[^0-9.-]+/g,"")) || 0;
        const newValue = isRelative ? currentValue + change : change;
        element.innerText = `${newValue.toLocaleString('en-US')}${unit}`;
    }
    
    function highlight(element, color = 'green') {
        const animationClass = color === 'green' ? 'animate-green' : 'animate-red';
        element.parentElement.classList.add(animationClass);
        setTimeout(() => {
            element.parentElement.classList.remove(animationClass);
        }, 1500);
    }

    // Start the story after a brief delay
    setTimeout(runStory, 1000);
});