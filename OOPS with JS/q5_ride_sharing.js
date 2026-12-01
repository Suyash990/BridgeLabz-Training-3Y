class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle, vehicleNumber) {
        super(name, rating);
        this.vehicle = vehicle;
        this.vehicleNumber = vehicleNumber;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance, driver) {
        if (distance === undefined || distance === null || distance < 0 || !Number.isFinite(distance)) {
            throw new Error("Trip distance must be provided and cannot be negative.");
        }
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
        this.driver = driver;
    }

    calculateFare() {
        const ratePerKm = 12;
        return this.distance * ratePerKm;
    }
}

const driver = new Driver("Raj", 4.8, "Sedan", "UP-00-AB-1234");

try {
    const trip = new Trip("Kosi", "Mathura", 30, driver);
    console.log(`Driver: ${trip.driver.name}`);
    console.log(`Vehicle: ${trip.driver.vehicle} (${trip.driver.vehicleNumber})`);
    console.log(`Trip: ${trip.fromLocation} to ${trip.toLocation}`);
    console.log(`Fare: ₹${trip.calculateFare()}`);

    const invalidTrip = new Trip("Kosi", "Mathura", -5, driver);
    console.log(invalidTrip.calculateFare());
} catch (error) {
    console.log("Trip error:", error.message);
}
