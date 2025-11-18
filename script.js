// script.js
document.addEventListener('DOMContentLoaded', function () {
  // ====== Price Calculation & Booking Form ======
  const rideTypeSelect = document.getElementById('ride-type');
  const distanceInput = document.getElementById('distance');
  const estimatedPriceElement = document.getElementById('estimated-price');
  const bookingForm = document.querySelector('.booking-form');

  const prices = {
    'mini': 12,
    'auto': 10,
    'suv': 18
  };

  function updatePrice() {
    const rideType = rideTypeSelect.value;
    const distance = parseFloat(distanceInput.value) || 0;

    if (rideType && distance > 0) {
      const price = prices[rideType] * distance;
      // show as integer if whole, otherwise two decimals
      estimatedPriceElement.textContent = Number.isInteger(price) ? price : price.toFixed(2);
    } else {
      estimatedPriceElement.textContent = '0';
    }
  }

  if (rideTypeSelect) rideTypeSelect.addEventListener('change', updatePrice);
  if (distanceInput) distanceInput.addEventListener('input', updatePrice);

  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const rideType = rideTypeSelect.value;
      const distance = parseFloat(distanceInput.value) || 0;

      if (!rideType) {
        alert('Please select a ride type');
        return;
      }

      if (distance <= 0) {
        alert('Please enter a valid distance');
        return;
      }

      const price = prices[rideType] * distance;
      const rideTypeName = rideTypeSelect.options[rideTypeSelect.selectedIndex].text.split(' - ')[0];
      alert(`Your estimated fare for ${rideTypeName} is ₹${Number.isInteger(price) ? price : price.toFixed(2)} for ${distance} km`);
    });
  }

});
