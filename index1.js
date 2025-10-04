let properties = JSON.parse(localStorage.getItem("properties"))  || [];
let housepics = document.querySelector("#Housespics1");
let cardtemplate = document.getElementById("first_house_pic");
let firstrow;

console.log(properties);

for (let i = 0; i <= properties.length; i++) {
  const property = properties[i];

  if (i % 3 === 0) {
    firstrow = document.createElement("div");
    firstrow.className = "Housepicsfirstrow";
    housepics.appendChild(firstrow);
  }
  const newcard = cardtemplate.cloneNode(true);
  newcard.setAttribute("href", "index2.html?id="+i);
  newcard.querySelector(".firstimage8").style.backgroundImage = `url(${property.image[0]})`;
  newcard.querySelector(".twenty").innerHTML = property.image.length;
  newcard.querySelector(".pkr").innerHTML = property.pkr;
  newcard.querySelector(".crore").innerHTML = property.price;
  newcard.querySelector(".b-17").innerHTML = property.location;
  newcard.querySelector(".bedspan").innerHTML = property.bed;
  newcard.querySelector(".bathspan").innerHTML = property.bath;
  newcard.querySelector(".areaspan").innerHTML = property.area;
  console.log(newcard.querySelector(".areaspan").innerHTML);
  firstrow.appendChild(newcard);
}
