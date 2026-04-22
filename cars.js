// Student Number: 223007982

const cars = [
  { name: "Volkswagen Beetle", type: "Coupe", make: "VW", img: "images/vw-beetle-1960.png" },
  { name: "BMW 2002", type: "Sedan", make: "BMW", img: "images/BMW-2002.png" },
  { name: "Mercedes-Benz 300SL Gullwing", type: "Sports", make: "Benz", img: "images/Mercedes-Benz-300SL-Gullwing (1950s).png" },
  { name: "Audi Quattro", type: "Coupe", make: "Audi", img: "images/Audi-Quattro-1980s.png" },
  { name: "Ford Mustang", type: "Coupe", make: "Ford", img: "images/Ford-Mustang-1965.png" },
  { name: "Toyota 2000GT", type: "Sports", make: "Toyota", img: "images/Toyota-2000GT-1967.png" },
      // additional unique cars
  { name: "Porsche 911", type: "Sports", make: "Porsche", img: "images/Porsche-911-1964.png" },
  { name: "Ferrari 250 GTO", type: "Sports", make: "Ferrari", img: "images/Ferrari-250-GTO-1962.png" },
  { name: "Maserati Ghibli", type: "Coupe", make: "Maserati", img: "images/Maserati-Ghibli-1967.png" }
];

let correctCount = 0;
let totalCount = 0;
let currentCar = null;


const makeList = document.getElementById("make-list");
["VW", "BMW", "Benz", "Audi", "Ford", "Toyota", "Porsche", "Ferrari", "Maserati"].forEach(make => {
  const option = document.createElement("option");
  option.value = make;
  option.textContent = make;
  makeList.appendChild(option);
});


function getRandomCar() {
  return cars[Math.floor(Math.random() * cars.length)];
}


function showCar(car) {
  document.getElementById("car-name").textContent = car.name;
  document.getElementById("car-type").textContent = car.type;
  const img = document.getElementById("car-img");
  img.src = car.img;
  img.classList.remove("hidden");
  document.getElementById("guess-btn").classList.remove("disabled");
}


function newRound() {
  currentCar = getRandomCar();
  showCar(currentCar);
}


document.getElementById("guess-btn").addEventListener("click", () => {
  document.getElementById("guess-btn").classList.add("disabled");
  const guess = makeList.value;

  if (guess === currentCar.make) {
    correctCount++;
    document.getElementById("correct").textContent = correctCount;
  }
  totalCount++;
  document.getElementById("total").textContent = totalCount;

  newRound();
});


window.onload = () => {
  newRound();
};
