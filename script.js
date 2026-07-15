const billingToggle = document.getElementById('billing-toggle');
const priceAmounts = document.querySelectorAll('.price-amount');


// Listen for the toggle being clicked
billingToggle.addEventListener('change', (e) => {

    // Check if the switch is ON or OFF
    const isAnnual = e.target.checked;

    // Loop through each price amount and update it
    priceAmounts.forEach(amount => {
        if(isAnnual) {
            // Pull the monthly price from the HTML data attribute
            amount.innerText = amount.dataset.monthly;
        } else {
            amount.innerText = amount.dataset.annually;
        }
    });
});