const cars = [
  { name: "Toyota Innova", price: 2000 },
  { name: "Swift Dzire", price: 1500 },
  { name: "Honda City", price: 2200 }
];

const carList = document.getElementById("car-list");
const carSelect = document.getElementById("carSelect");
const bookingList = document.getElementById("booking-list");

cars.forEach(car => {
  const div = document.createElement("div");
  div.innerHTML = `<strong>${car.name}</strong> - ₹${car.price}/day`;
  carList.appendChild(div);

  const opt = document.createElement("option");
  opt.value = car.name;
  opt.textContent = car.name;
  carSelect.appendChild(opt);
});

document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const car = document.getElementById("carSelect").value;
  const date = document.getElementById("date").value;

  const li = document.createElement("li");
  li.textContent = `${name} booked ${car} for ${date}`;
  bookingList.appendChild(li);

  e.target.reset();
});
