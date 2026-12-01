class MovieTicket {
    constructor(movieName, seatNo, price) {
        this.movieName = movieName;
        this.seatNo = seatNo;
        this.price = price;
    }
}

MovieTicket.prototype.printTicket = function() {
    console.log(`Movie: ${this.movieName} | Seat: ${this.seatNo} | Ticket Price: ₹${this.price}`);
};

class OnlineTicket extends MovieTicket {
    constructor(movieName, seatNo, price, convenienceFee) {
        super(movieName, seatNo, price);
        this.convenienceFee = convenienceFee;
    }

    getTotalAmount() {
        return this.price + this.convenienceFee;
    }
}

const ticket1 = new OnlineTicket("Inception", "A10", 250, 30);
const ticket2 = new OnlineTicket("Interstellar", "B5", 300, 40);

ticket1.printTicket();
console.log("Total amount: ₹", ticket1.getTotalAmount());

ticket2.printTicket();
console.log("Total amount: ₹", ticket2.getTotalAmount());
console.log("printTicket inherited from MovieTicket.prototype:", OnlineTicket.prototype.__proto__ === MovieTicket.prototype);
