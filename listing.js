// let bedroomssetA=document.querySelector(".bedroomsnumber1");
// let bedroomssetB=document.querySelectorAll(".bedroomsnumber");
// let bedroomssetC=document.querySelector(".bedroomsnumber2");
// let bedroomssetD=document.querySelector(".bedroomsnumber3");

// bedroomssetA.addEventListener("click",()=>{
//   if(!bedroomssetA.classList.contains("active-sell")){
//     bedroomssetB.forEach(bedroom=>{
//       bedroom.classList.add("inactive-sell1", "disabled");
//       bedroom.classList.remove("active-sell");
  
//     });

//     bedroomssetC.classList.add("inactive-sell1", "disabled");
//     bedroomssetC.classList.remove("active-sell");
  
//     bedroomssetD.classList.add("inactive-sell1", "disabled");
//     bedroomssetD.classList.remove("active-sell");

//     bedroomssetA.classList.add("active-sell");
//     bedroomssetA.classList.remove("inactive-sell1","disabled");
//   }

// });

// bedroomssetC.addEventListener("click",()=>{
//   if(!bedroomssetA.classList.contains("active-sell")){
//     bedroomssetB.forEach(bedroom=>{
//       bedroom.classList.add("inactive-sell1", "disabled");
//       bedroom.classList.remove("active-sell");
  
//     });

//     bedroomssetA.classList.add("inactive-sell1", "disabled");
//     bedroomssetA.classList.remove("active-sell");
  
//     bedroomssetD.classList.add("inactive-sell1", "disabled");
//     bedroomssetD.classList.remove("active-sell");

//     bedroomssetC.classList.add("active-sell");
//     bedroomssetC.classList.remove("inactive-sell1", "disabled");
//   }

// });

// bedroomssetD.addEventListener("click",()=>{
//   if(!bedroomssetA.classList.contains("active-sell")){
//     bedroomssetB.forEach(bedroom=>{
//       bedroom.classList.add("inactive-sell1", "disabled");
//       bedroom.classList.remove("active-sell");
  
//     });

//     bedroomssetC.classList.add("inactive-sell1", "disabled");
//     bedroomssetC.classList.remove("active-sell");
  
//     bedroomssetA.classList.add("inactive-sell1", "disabled");
//     bedroomssetA.classList.remove("active-sell");

//     bedroomssetD.classList.add("active-sell");
//     bedroomssetD.classList.remove("inactive-sell1", "disabled")
//   }

// });


// bedroomssetB.forEach(bed=>{
//   bed.addEventListener("click", ()=>{
//     if(!bed.classList.contains("active-sell")){

//       bedroomssetB.forEach(bedroom=>{
//         bedroom.classList.add("inactive-sell1", "disabled");
//         bedroom.classList.remove("active-sell");
//       });

//       bedroomssetC.classList.add("inactive-sell1", "disabled");
//       bedroomssetC.classList.remove("active-sell");
    
//       bedroomssetA.classList.add("inactive-sell1", "disabled");
//       bedroomssetA.classList.remove("active-sell");
  
//       bedroomssetD.classList.remove("active-sell");
//       bedroomssetD.classList.add("inactive-sell1");
  
//       bed.classList.add("active-sell");
//       bed.classList.remove("inactive-sell1","disabled");

//     };

//   });

// });


// const imageInput = document.getElementById("imageuploader");

// imageInput.addEventListener("change", function () {
//   const files = this.files;
//   const imageList = [];

//   let loaded = 0;

//   for (let i = 0; i < files.length; i++) {
//     const reader = new FileReader();

//     reader.onload = function (event) {
//       imageList.push(event.target.result);
//       loaded++;

//       if (loaded === files.length) {
//         localStorage.setItem("All_Images", JSON.stringify(imageList));
//       }
//     };

//     reader.readAsDataURL(files[i]);
//   }
// });

// const image = document.querySelector("#imageuploader");

// image.addEventListener("change", function () {
//   const file = image.files[0];

//   if (file) {
//     const reader = new FileReader();

//     reader.onload = function () {
//       const imageasbase64 = reader.result;
//       localStorage.setItem("image", imageasbase64);
//     };

//     reader.readAsDataURL(file); 
//   }
// });

// let _imagelist = JSON.parse(localStorage.getItem("imagelist"));




// let submit = document.getElementById("submit");


// submit.addEventListener("click", ()=>{

//   let bedroomsNumber = document.querySelectorAll(".bedroomsnumber");
//   let bedrooms;

//   bedroomsNumber.forEach(bed => {
//     if (bed.classList.contains("active-sell")) {
//       const span = bed.querySelector("span");
//       if(span){
//         bedrooms = span.innerHTML;
//       }
//     }
//   });

//   let bathrooms = document.querySelectorAll(".__bedroomsnumber");
//   let total_baths;

//   bathrooms.forEach(bath=>{
//     if(bath.classList.contains("active-sell")){
//       const span = bath.querySelector("span");
//       if(span){
//         total_baths = span.innerHTML;
//       }
//     }
//   });





//   const property = {
//     city: document.querySelector(".inputvaluecity").value,
//     location: document.querySelector(".inputvaluelocation").value,
//     area: document.querySelector(".inputvaluemarla ").value +" " + document.querySelector(".marlainput").value,
//     price: document.querySelector(".inputvalueprice ").value,
//     pkr: document.querySelector(".marlainput2").value,
//     title: document.querySelector(".inputvaluetitle").value,
//     description: document.querySelector(".inputvaluedescription").value,
//     email: document.querySelector(".inputvalueemail").value,
//     mobilenumber: document.querySelector(".mobilenumberinput").value,  
//     landline: document.querySelector(".inputvaluelandline").value,
//     bed: bedrooms,   
//     bath: total_baths,
//     image: _imagelist    
//   }


//   let properties = JSON.parse(localStorage.getItem("properties")) || [];
  
//   properties.push(property);
  
//   localStorage.setItem("properties", JSON.stringify(properties));

//   const housepics = document.querySelector(".housepics");
//   const cardtemplate = document.querySelector(".firsthousepic");

//   let firstrow;



//   for(let i =0; i<properties.length;i++){

//     const property = properties[i];

//     const newcard = cardtemplate.cloneNode(true);
//     newcard.querySelector(".firstimage").style.backgroundImage = `url(${property.image._imagelist[0]})`;
//     newcard.querySelector(".twenty").innerHTML=property.images._imagelist.length;
//     newcard.querySelector(".pkr").innerHTML=property.pkr;
//     newcard.querySelector(".crore").innerHTML=property.price;
//     newcard.querySelector(".b-17").innerHTML=property.location;
//     newcard.querySelector(".bespan").innerHTML=property.bed;
//     newcard.querySelector(".bathspan").innerHTML=property.bath;
//     newcard.querySelector(".areaspan").innerHTML=property.area;
//     firstrow.appendChild(newcard);

//     if(i%3===0){
//       const firstrow = document.createElement("div");
//       firstrow.className = "Housepicsfirstrow";
//       housepics.appendChild(firstrow);
//     }

//   }


// });

// let image_list = [];



let sell = document.querySelector("#___sell");
let rent = document.querySelector("#___rent");


sell.addEventListener("click", () => {


  sell.classList.add("active-sell");
  sell.classList.remove("inactive-sell", "disabled");
  rent.classList.add("inactive-sell", "disabled");
  rent.classList.remove("active-sell");

});



rent.addEventListener("click", () => {
  if (!rent.classList.contains("active-sell")) {
    rent.classList.add("active-sell");
    rent.classList.remove("inactive-sell", "disabled");

    sell.classList.add("inactive-sell", "disabled");
    sell.classList.remove("active-sell");
  }
});

let optionssetA = document.querySelectorAll(".property-option");
let optionssetB = document.querySelectorAll(".property-option1");

optionssetA.forEach(option=>{
  option.addEventListener("click", ()=>{
    optionssetB.forEach(opt => {
      opt.classList.remove("active-sell");
      opt.classList.add("inactive-sell", "disabled");
    });

    optionssetA.forEach(opt => {
      opt.classList.remove("active-sell");
      opt.classList.add("inactive-sell", "disabled");
    });

    option.classList.add("active-sell");
    option.classList.remove("inactive-sell", "disabled");

  });

});


optionssetB.forEach(option=>{
  option.addEventListener("click", ()=>{
    optionssetB.forEach(opt=>{
      opt.classList.remove("active-sell");
      opt.classList.add("disabled", "inactive-sell");
    });

    optionssetA.forEach(opt=>{
      opt.classList.remove("active-sell");
      opt.classList.add("disabled", "inactive-sell");
    });


    option.classList.add("active-sell");
    option.classList.remove("inactive-sell", "disabled");

  });

});

const allBedrooms = document.querySelectorAll(".bedroomsnumber");

allBedrooms.forEach(bedroom => {
  bedroom.addEventListener("click", () => {
    allBedrooms.forEach(b =>{
      b.classList.remove("active-sell");
      b.classList.add("inactive-sell1", "disabled")
    });
    bedroom.classList.add("active-sell");
    bedroom.classList.remove("inactive-sell1", "disabled")
  });
});

let bathroomsset=document.querySelectorAll(".__bedroomsnumber");

bathroomsset.forEach(bathroom=>{
  bathroom.addEventListener("click",()=>{
    bathroomsset.forEach(bathroom=>{
      bathroom.classList.add("inactive-sell1", "disabled");
      bathroom.classList.remove("active-sell");

    });

    bathroom.classList.remove("inactive-sell1", "disabled");
    bathroom.classList.add("active-sell");
  });

});

const image = document.getElementById("imageuploader");
let imagelist = [];

image.addEventListener("change", function(){
  const files = this.files;
  imagelist = [];
  let loaded =0;

  for(var i=0; i<files.length; i++){
    const file = files[i];
    const reader = new FileReader();
    reader.onload = function(){
      const imageasBase64 = reader.result;
      imagelist.push(imageasBase64);
      loaded++;
      if(loaded === files.length){
        JSON.parse(localStorage.getItem("All-Images"));
        localStorage.setItem("All-Images", JSON.stringify(imagelist));
      }
    }

    reader.readAsDataURL(file);
  }

});





let submit = document.getElementById("submit");

submit.addEventListener("click", () => {

  let bedroomsNumber = document.querySelectorAll(".bedroomsnumber");
  let bedrooms = null;

  bedroomsNumber.forEach(bed => {
    if (bed.classList.contains("active-sell")) {
      bedrooms = bed.querySelector("span").innerText.trim();
    }
  });

  let bathrooms = document.querySelectorAll(".__bedroomsnumber");
  let total_baths = null;

  bathrooms.forEach(bath => {
    if (bath.classList.contains("active-sell")) {

      total_baths = bath.querySelector("span").innerText.trim();

    }
  });
  

  let _imagelist = JSON.parse(localStorage.getItem("All-Images"));
  console.log(_imagelist);

  const property = {
    city: document.querySelector(".inputvaluecity").value,
    location: document.querySelector(".inputvaluelocation").value,
    area: document.querySelector(".inputvaluemarla").value + " " + document.querySelector(".marlainput").value,
    price: document.querySelector(".inputvalueprice").value,
    pkr: document.querySelector(".marlainput2").value,
    title: document.querySelector(".inputvaluetitle").value,
    description: document.querySelector(".inputvaluedescription").value,
    email: document.querySelector(".inputvalueemail").value,
    mobilenumber: document.querySelector(".mobilenumberinput").value,
    landline: document.querySelector(".inputvaluelandline").value,
    bed: bedrooms,
    bath: total_baths,
    image: _imagelist,
  };


  let properties = JSON.parse(localStorage.getItem("properties"))  || [];
  properties.push(property);
  localStorage.setItem("properties", JSON.stringify(properties));
});









