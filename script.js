let total = 0;

function addToCart(productName, price) {
    const cartList = document.getElementById("cart-list");

    const li = document.createElement("li");
    li.textContent = productName + " - ₹" + price;
    cartList.appendChild(li);

    total += price;
    document.getElementById("total").textContent = total;
}
