function Product(name, price) {
    this.name = name;
    this.price = price;
}

Product.prototype.applyDiscount = function(percent) {
    return this.price - (this.price * percent / 100);
};

const products = [
    new Product("Laptop", 50000),
    new Product("Phone", 25000),
    new Product("Headphones", 3000)
];

products.forEach((product, index) => {
    const discounts = [10, 15, 20];
    console.log(`${product.name}: Original price ₹${product.price}, Price after ${discounts[index]}% discount ₹${product.applyDiscount(discounts[index])}`);
});

console.log("The applyDiscount method simplifies the operation by allowing each product's discount calculation through one method.");
