const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 50000, stock: 3 },
    { id: 2, name: "Phone", category: "Electronics", price: 20000, stock: 8 },
    { id: 3, name: "Chair", category: "Furniture", price: 2500, stock: 2 },
    { id: 4, name: "Table", category: "Furniture", price: 7000, stock: 6 },
    { id: 5, name: "Notebook", category: "Stationery", price: 100, stock: 15 }
];

function getLowStockProducts(items, threshold = 5) {
    return items.filter(product => product.stock < threshold);
}

function sortProductsByPrice(items) {
    return [...items].sort((a, b) => a.price - b.price);
}

function calculateTotalInventoryValue(items) {
    return items.reduce((total, product) => total + product.price * product.stock, 0);
}

function groupByCategory(items) {
    return items.reduce((groups, product) => {
        if (!groups[product.category]) groups[product.category] = [];
        groups[product.category].push(product);
        return groups;
    }, {});
}

console.log("Low-stock products:", getLowStockProducts(products));
console.log("Products sorted by price:", sortProductsByPrice(products));
console.log("Total inventory value: ₹", calculateTotalInventoryValue(products));
console.log("Products grouped by category:", groupByCategory(products));
