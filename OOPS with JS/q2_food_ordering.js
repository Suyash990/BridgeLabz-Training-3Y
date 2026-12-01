const menu = {
    Pizza: 250,
    Burger: 120,
    Pasta: 180,
    Sandwich: 100
};

function calculateBill(orderItems) {
    const prices = orderItems.map(item => {
        if (!(item in menu)) throw new Error(`Invalid menu item: ${item}`);
        return menu[item];
    });
    return prices.reduce((total, price) => total + price, 0);
}

try {
    const order = ["Pizza", "Burger", "Pasta"];
    console.log("Order:", order.join(", "));
    console.log("Total bill: ₹", calculateBill(order));

    const invalidOrder = ["Pizza", "Sushi"];
    console.log("Total bill: ₹", calculateBill(invalidOrder));
} catch (error) {
    console.log("Order error:", error.message);
}
