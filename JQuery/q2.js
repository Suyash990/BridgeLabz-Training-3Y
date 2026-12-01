const products = document.querySelectorAll(".product");

products.forEach(function(product) {

    product.addEventListener("click", function() {
        product.classList.toggle("highlight");
    });

    const favorite = product.querySelector(".favorite");

    favorite.addEventListener("click", function(event) {

        event.stopPropagation();

        favorite.classList.toggle("selected");

        if (favorite.classList.contains("selected")) {
            favorite.innerText = "♥ Favorite";
        }
        else {
            favorite.innerText = "♡ Favorite";
        }
    });

    if (product.getAttribute("data-stock") === "no") {
        product.style.borderColor = "red";
    }
    else {
        product.style.borderColor = "green";
    }

    product.addEventListener("dblclick", function() {

        if (product.dataset.stock === "no") {
            alert("Sorry! This product is out of stock.");
        }
        else {
            alert("This product is available!");
        }
    });

});