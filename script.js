// ----------------------
// Populate Offer Dropdown
// ----------------------
const dropdown = document.getElementById('offerDropdown');

// Add a placeholder option
const placeholder = document.createElement('option');
placeholder.text = 'Select Amount';
placeholder.disabled = true;
placeholder.selected = true;
dropdown.add(placeholder);

// Generate options from 5.00 to 100.00 in increments of 5.00
for (let i = 5; i <= 100; i += 5) {
    let option = document.createElement('option');
    option.value = i.toFixed(2);
    option.text = i.toFixed(2);
    dropdown.add(option);
}

// ----------------------
// Handle Form Submission
// ----------------------
let orders = JSON.parse(localStorage.getItem("orders")) || [];

document.getElementById("requestForm").addEventListener("submit", function (event) {
    event.preventDefault();  // Prevent form from refreshing the page

    // Get form values
    let senderName = document.getElementById("senderName").value;
    let vehicleType = document.getElementById("vehicleType").value;
    let itemType = document.getElementById("itemType").value;
    let offer = document.getElementById("offerDropdown").value;
    let fragile = document.querySelector('input[name="fragile"]:checked').value;
    let trolley = document.querySelector('input[name="trolley"]:checked').value;
    let notes = document.getElementById("notes").value;

    // Pick up fields
    let pickUpBlock = document.getElementById('pickUpBlock').value;
    let pickUpUnit = document.getElementById('pickUpUnit').value;
    let pickUpPostal = document.getElementById('pickUpPostal').value;
    let pickUpLocation = `Block: ${pickUpBlock}, Unit #: ${pickUpUnit}, ${pickUpPostal}`;

    // Drop off fields
    let dropOffBlock = document.getElementById('dropOffBlock').value;
    let dropOffUnit = document.getElementById('dropOffUnit').value;
    let dropOffPostal = document.getElementById('dropOffPostal').value;
    let dropOffLocation = `Block: ${dropOffBlock}, Unit #: ${dropOffUnit}, ${dropOffPostal}`;

    // Create order object
    let order = {
        senderName,
        vehicleType,
        itemType,
        offer,
        fragile,
        trolley,
        notes,
        pickUpLocation,
        dropOffLocation
    };

    // Add order to array
    orders.push(order);

    // Save orders to localStorage
    localStorage.setItem("orders", JSON.stringify(orders));

    // Update HTML
    displayOrders();

    // Reset form
    document.getElementById("requestForm").reset();
});

// ----------------------
// Function to display orders
// ----------------------
function displayOrders() {
    const orderBlock = document.getElementById("orderBlock");
    orderBlock.innerHTML = ""; // Clear current content

    orders.forEach((order, index) => {  // Add index to know which order
        let orderHTML = `
            <div class="orderBlock mb-3">
                <div class="row">
                    <div class="col-md-6">
                        <p><strong>Requester Name:</strong> ${order.senderName}</p>
                        <p><strong>Vehicle Type:</strong> ${order.vehicleType}</p>
                        <p><strong>Item:</strong> ${order.itemType}</p>
                    </div>
                    <div class="col-md-6">
                        <p><strong>Pick up Location:</strong> ${order.pickUpLocation}</p>
                        <p><strong>Drop off Location:</strong> ${order.dropOffLocation}</p>
                        <p><strong>Offer:</strong> $${order.offer}</p>
                    </div>
                    <div class="col-md-12">
                        <p><strong>Fragile:</strong> ${order.fragile}</p>
                        <p><strong>Requires Trolley:</strong> ${order.trolley}</p>
                        <p><strong>Notes:</strong> ${order.notes}</p>
                        <button class="btn btn-danger btn-sm mt-2" onclick="removeOrder(${index})">Cancel Order</button>
                    </div>
                </div>
            </div>
        `;
        orderBlock.innerHTML += orderHTML;
    });
}

function removeOrder(index) {
    // Remove the order from the array
    orders.splice(index, 1);

    // Update localStorage
    localStorage.setItem("orders", JSON.stringify(orders));

    // Refresh the displayed orders
    displayOrders();
}


// ----------------------
// Load orders on page load
// ----------------------
window.addEventListener('DOMContentLoaded', () => {
    displayOrders();
});

