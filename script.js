let cart = [];

function updateCartDisplay() {
    const tbody = document.querySelector('#cartTable tbody');
    tbody.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        let row = `<tr>
            <td>${item.name}</td>
            <td>$${item.price}</td>
            <td>${item.qty}</td>
            <td>$${item.price * item.qty}</td>
            <td><button onclick="removeFromCart(${index})">❌</button></td>
        </tr>`;
        tbody.innerHTML += row;
        total += item.price * item.qty;
    });

    document.getElementById('cartTotal').innerText = `Total: $${total}`;
    document.getElementById('cartCount').innerText = cart.length;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
}

document.querySelectorAll('.addToCart').forEach(btn => {
    btn.addEventListener('click', () => {
        let name = btn.dataset.name;
        let price = parseFloat(btn.dataset.price);

        let existing = cart.find(item => item.name === name);
        if (existing) {
            existing.qty++;
        } else {
            cart.push({ name, price, qty: 1 });
        }
        updateCartDisplay();
    });
});

document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let name = document.getElementById('name').value;
    let address = document.getElementById('address').value;
    let trackingID = 'ORD' + Math.floor(Math.random() * 1000000);

    let orderSummary = cart.map(item => `${item.qty} x ${item.name}`).join(', ');

    document.getElementById('confirmationMessage').innerHTML = 
        `✅ Thank you, <b>${name}</b>!<br>
        Your order: <b>${orderSummary}</b><br>
        📦 Tracking ID: <b>${trackingID}</b><br>
        Delivery to: ${address}`;

    document.getElementById('confirmationMessage').classList.remove('hidden');
    cart = [];
    updateCartDisplay();
    document.getElementById('orderForm').reset();
});
