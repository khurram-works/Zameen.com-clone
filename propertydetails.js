let querystring = window.location.search;
let params = new URLSearchParams(querystring);
let id = params.get("id");
let index = parseInt(id);
console.log(index);

let properties = JSON.parse(localStorage.getItem("properties")) || [];
let property = properties[index];

let houseref = document.querySelector("#houseref");

houseref.querySelector(".zameen1").innerHTML = property.city + " "+"Houses";
houseref.querySelector(".zameen2").innerHTML = property.location + " "+"Houses";
houseref.querySelector(".zameen3").innerHTML = property.location +" "+"- Block B"+" Houses";

let houselocation = document.querySelector(".houselocation");
houselocation.querySelector(".block").innerHTML = property.title;
houselocation.querySelector(".top").innerHTML = property.location+" - Block B,"+" "+property.location+", "+property.city+" Capital";

let housepicture = document.querySelector(".housepicture");
housepicture.querySelector(".housepic").style.backgroundImage = `url(${property.image[0]})`;
housepicture.querySelector(".beds").innerHTML = property.bed + " "+"Beds";
housepicture.querySelector(".beds1").innerHTML = property.bath+" Baths";
housepicture.querySelector(".beds2").innerHTML = property.area;

let detail = document.querySelector(".detail");
detail.querySelector(".spanhouseprice").innerHTML =property.pkr+" "+ property.price;
detail.querySelector(".spanhouse1").innerHTML = property.location+", "+property.city;
detail.querySelector(".spanhouse3").innerHTML = property.bath;
detail.querySelector(".spanhousearea").innerHTML = property.area;
detail.querySelector(".spanhouse4").innerHTML = property.bed;

let description = document.querySelector(".detail1");

description.querySelector(".descriptionspan").innerHTML = property.description;

let amenities = document.querySelector(".detail10");
amenities.querySelector(".builtspanbedroom").innerHTML ="Bedrooms: "+property.bed;
amenities.querySelector(".builtspanbathroom").innerHTML ="Bathrooms: "+property.bath;

