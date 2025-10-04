let dropdown = document.querySelector('.dropdown-arrow');
let dropdown1 = document.querySelector('.dropdown-arrow1');
let button = document.querySelector('._button');
let cities = document.querySelector('.role');
let listofcities = document.querySelector('.listofcities');
let buttonmore = document.querySelector('.coll');
let homes = document.querySelector('.home');
let closediv = document.querySelector('.closebutton');
let hometypes = document.querySelector('.listofhomes');
let prices = document.querySelector('.Butt');
let closediv1 = document.querySelector('.max-close-button');
let pricesrange = document.querySelector('.pricesfrom_min-to_max');
let marlas= document.querySelector('.Butt1');
let closediv2 = document.querySelector('.max-close-button1');
let marlasrange = document.querySelector('.pricesfrom_min-to_max1');
let beds = document.querySelector('.Butt2');
let bedslist = document.querySelector('.pricesfrom_min-to_max2');
let closediv3 = document.querySelector('.max-close-button2');
let citydisplay = document.querySelector('.cityspan .font');
let cityitems = document.querySelectorAll('._city-item');
let hometypedisplay = document.querySelector('.homespan .font');
let homelist = document.querySelectorAll('.home-item');
let numberofbeds=document.querySelector('.allbed .fontCompensation');
let beds_list = document.querySelectorAll('._bedbutton');
let allbeds=document.querySelector('._bedbutton0');
let startingprice = document.querySelector('#fontCompensation');
let startingpricelist= document.querySelectorAll('#_minvalues ._minspan ._minbutton');
let startingprice0 = document.querySelector('#_minvalues ._minspan ._minbutton0');
let endingprice = document.querySelector('#fontCompensation1');
let endingpricelist = document.querySelectorAll('#_maxvalues ._maxspan ._maxbutton');
let endingprice0 = document.querySelector('#_maxvalues ._maxspan ._maxbutton0');
let maxprice = document.querySelector('#_maxinputfield');
let minprice = document.querySelector('#_mininputfield');



dropdown.addEventListener('click', function() {
    let dropdownContent = document.querySelector('.dropdown-content');
    if (dropdownContent.style.display === 'none') {
        dropdownContent.style.display = 'block';
    } else {
        dropdownContent.style.display = 'none';
    }
});

dropdown1.addEventListener('click', function() {
    let dropdownContent1 = document.querySelector('.dropdown-contentmore');
    if (dropdownContent1.style.display === 'none') {
        dropdownContent1.style.display = 'block';
    } else {
        dropdownContent1.style.display = 'none';
    }
});

button.addEventListener('click', function() {
    let buybuttonitems=document.querySelector('._homeinbuybutton');
    if (buybuttonitems.style.display === 'block') {
        buybuttonitems.style.display = 'none';
    }else {
        buybuttonitems.style.display = 'block';
    }
});

cities.addEventListener('click', function() {
    pricesrange.style.display = 'none';
    marlasrange.style.display = 'none';
    bedslist.style.display = 'none';
    hometypes.style.display = 'none';
    if (listofcities.style.display === 'none') {
        listofcities.style.display = 'block';
    } else {
        listofcities.style.display = 'none';
    }
});

buttonmore.addEventListener('click', function() {
    let spanless = buttonmore.querySelector('.less');
    let div = document.querySelector('.down');
    div.classList.toggle('show');
    if (div.classList.contains('show')) {
        spanless.textContent = 'Less Options';
    } else {
        spanless.textContent = 'More Options';
    }
});

homes.addEventListener('click', function() {
    listofcities.style.display = 'none';
    pricesrange.style.display = 'none';
    marlasrange.style.display = 'none';
    bedslist.style.display = 'none';
    if (hometypes.style.display === 'none') {
        hometypes.style.display = 'block';
    } else {
        hometypes.style.display = 'none';
    }
});
closediv.addEventListener('click', function() {
    hometypes.style.display = 'none';
});

prices.addEventListener('click', function() {
    listofcities.style.display = 'none';
    hometypes.style.display = 'none';
    marlasrange.style.display = 'none';
    bedslist.style.display = 'none';
    if (pricesrange.style.display === 'none') {
        pricesrange.style.display = 'block';
    } else {
        pricesrange.style.display = 'none';
    }
});
closediv1.addEventListener('click', function() {
    pricesrange.style.display = 'none';
});

marlas.addEventListener('click', function() {
    listofcities.style.display = 'none';
    hometypes.style.display = 'none';
    pricesrange.style.display = 'none';
    bedslist.style.display = 'none';
    if (marlasrange.style.display === 'none') {
        marlasrange.style.display = 'block';
    } else {
        marlasrange.style.display = 'none';
    }
});
closediv2.addEventListener('click', function() {
    marlasrange.style.display = 'none';
});

beds.addEventListener('click', function() {
    listofcities.style.display = 'none';
    hometypes.style.display = 'none';
    pricesrange.style.display = 'none';
    marlasrange.style.display = 'none';
    if (bedslist.style.display === 'none') {
        bedslist.style.display = 'block';
    } else {
        bedslist.style.display = 'none';
    }
});

closediv3.addEventListener('click', function() {
    bedslist.style.display = 'none';
});

document.addEventListener('click', function(event) {
    if(!event.target.closest('.dropdown-container')){
        listofcities.style.display = 'none';
        hometypes.style.display = 'none';
        pricesrange.style.display = 'none';
        marlasrange.style.display = 'none';
        bedslist.style.display = 'none';
    }

});


cityitems.forEach(function(city) {
    city.addEventListener('click', function(){
        cityitems.forEach(item=>{
            item.style.backgroundColor ="#fff";
        });
        citydisplay.textContent = city.textContent.trim();
        listofcities.style.display='none';
        city.style.backgroundColor = "#0792ea";
    });
});

homelist.forEach(home =>{
    home.addEventListener('click', ()=>{
        homelist.forEach(home=>{
            home.style.backgroundColor = "#fff";
        });
        hometypedisplay.textContent = home.textContent.trim();
        hometypes.style.display='none';
        home.style.backgroundColor = "#0792ea";
    });
});


beds_list.forEach(bed=>{
    bed.addEventListener('click',()=>{
        beds_list.forEach(bed=>{
            bed.style.backgroundColor = "#fff";
        });
        numberofbeds.textContent=bed.textContent.trim();
        bedslist.style.display='none';
        bed.style.backgroundColor = "#0792ea";
        allbeds.style.backgroundColor ="#fff";
        allbeds.style.color="#444";
    });
});


allbeds.addEventListener('click',()=>{
    beds_list.forEach(bed=>{
        bed.style.backgroundColor = "#fff";
    });   
    numberofbeds.textContent=allbeds.textContent.trim();
    bedslist.style.display='none';
    allbeds.style.backgroundColor = "#0792ea";
    allbeds.style.color= "#fff";
});


startingpricelist.forEach(min_price=>{
    min_price.addEventListener('click',()=>{
        startingpricelist.forEach(price=>{
            price.style.background="#fff";
        });
        startingprice.textContent=min_price.textContent.trim();
        minprice.value = startingprice.textContent.trim();
        startingprice0.style.backgroundColor = "#fff";
        startingprice0.style.color = "#444";
        min_price.style.backgroundColor = "#0792ea";
    });
});

startingprice0.addEventListener('click',()=>{
    startingpricelist.forEach(price=>{
        price.style.background="#fff";
    });
    startingprice.textContent=startingprice0.textContent.trim();
    minprice.value = startingprice0.textContent.trim();
    startingprice0.style.backgroundColor = "#0792ea";
    startingprice0.style.color="#fff";
});

endingpricelist.forEach(max_price=>{

    max_price.addEventListener('click',()=>{
        endingpricelist.forEach(price=>{
            price.style.background = "#fff";
        });
        endingprice.textContent=max_price.textContent.trim();
        maxprice.value = endingprice.textContent.trim();
        endingprice0.style.backgroundColor = "#fff";
        endingprice0.style.color = "#444";
        max_price.style.backgroundColor = "#0792ea";
    });
});

endingprice0.addEventListener('click',()=>{
    endingpricelist.forEach(price=>{
        price.style.background = "#fff";
    });
    endingprice.textContent=endingprice0.textContent.trim();
    maxprice.value = endingprice0.textContent.trim();
    endingprice0.style.backgroundColor = "#0792ea";
    endingprice0.style.color = "#fff";
});

let startingmarlas = document.querySelector('#_bufontCompensation');
let startingmarlaslist = document.querySelectorAll('#minvalues ._minspan ._minbutton');
let startingmarlas0 = document.querySelector('#minvalues ._minspan ._minbutton0');
let maxmarlas = document.querySelector('#_bufontCompensation_1');
let maxmarlaslist = document.querySelectorAll('#maxvalues ._maxspan ._maxbutton');
let maxmarlas0 = document.querySelector('#maxvalues ._maxspan ._maxbutton0');
let min_marlas = document.querySelector('#_mininputfield_1');
let max_marlas = document.querySelector('#_maxinputfield_1');
startingmarlaslist.forEach(minmarla1=>{
    minmarla1.addEventListener('click',()=>{
        startingmarlaslist.forEach(minmarla2=>{
            minmarla2.style.backgroundColor = "#fff";
        });
        startingmarlas.textContent=minmarla1.textContent.trim();
        min_marlas.value = startingmarlas.textContent.trim();
        startingmarlas0.style.background = "#fff";
        minmarla1.style.background = "#0792ea";
        startingmarlas0.style.color = "#444";
    });
});


maxmarlaslist.forEach(maxmarla1 => {
    maxmarla1.addEventListener('click', () => {
        maxmarlaslist.forEach(maxmarla2 => {
            maxmarla2.style.backgroundColor = "#fff";
        });
        maxmarla1.style.backgroundColor = "#0792ea";
        maxmarlas.textContent = maxmarla1.textContent.trim();
        max_marlas.value = maxmarlas.textContent.trim();
        maxmarlas0.style.backgroundColor = "#fff";
        maxmarlas0.style.color = "#444";
    });
});



startingmarlas0.addEventListener('click',()=>{
    startingmarlaslist.forEach(marla=>{
        marla.style.backgroundColor = "#fff";
    })
    startingmarlas.textContent=startingmarlas0.textContent.trim();
    min_marlas.value = startingmarlas0.textContent.trim();
    startingmarlas0.style.backgroundColor = "#0792ea";
    startingmarlas0.style.color = "#fff";
});


maxmarlas0.addEventListener('click',()=>{
    maxmarlaslist.forEach(max=>{
        max.style.backgroundColor = "#fff";
    });

    maxmarlas.textContent=maxmarlas0.textContent.trim();
    max_marlas.value = maxmarlas0.textContent.trim();
    maxmarlas0.style.backgroundColor = "#0792ea";
    maxmarlas0.style.color = "#fff";
});


let buybutton = document.querySelector(".buy");
let rentbutton = document.querySelector(".rent");
let projectbutton = document.querySelector(".projects");

rentbutton.addEventListener("click", function(){
    rentbutton.style.backgroundColor = "#fff";
    rentbutton.style.color = "#444";
    buybutton.style.backgroundColor = "rgba(86, 90, 92, 0.5)";
    buybutton.style.color = "#fff";
    projectbutton.style.backgroundColor = "rgba(86, 90, 92, 0.5)";
    projectbutton.style.color = "#fff";
});

buybutton.addEventListener("click", ()=>{
    rentbutton.style.backgroundColor = "rgba(86, 90, 92, 0.5)";
    rentbutton.style.color = "#fff";
    buybutton.style.backgroundColor = "#fff";
    buybutton.style.color = "#444";
    projectbutton.style.backgroundColor = "rgba(86, 90, 92, 0.5)";
    projectbutton.style.color = "#fff";
});

projectbutton.addEventListener("click", ()=>{
    projectbutton.style.backgroundColor = "#fff";
    projectbutton.style.color = "#444";
    rentbutton.style.backgroundColor = "rgba(86, 90, 92, 0.5)";
    rentbutton.style.color = "#fff";
    buybutton.style.backgroundColor = "rgba(86, 90, 92, 0.5)";
    buybutton.style.color = "#fff";
});


let Housesdiv = document.querySelector(".bottomelements");
let Housesdiv1 = document.querySelector(".bottomelements1");
let next = document.querySelector(".aa");
let bottomcircle = document.querySelector("._circle");
let bottomcircle1 = document.querySelector(".colorlesscircle");
let prev = document.querySelector("#box1");

next.addEventListener("click", function(){
    Housesdiv.style.display="none";
    Housesdiv1.style.display="flex";
    bottomcircle.style.border = "2px solid #919699";
    bottomcircle.style.borderradius = "50%";
    bottomcircle.style.margin = "2px";
    bottomcircle1.style.border= "3px solid #00a651";
    bottomcircle1.style.margin= "1px";
    bottomcircle1.style.borderradius = "50%";
    prev.style.display = "block";

});

prev.addEventListener("click", function(){
    Housesdiv.style.display="flex";
    Housesdiv1.style.display="none";
    bottomcircle1.style.border = "2px solid #919699";
    bottomcircle1.style.borderradius = "50%";
    bottomcircle1.style.margin = "2px";
    bottomcircle.style.border= "3px solid #00a651";
    bottomcircle.style.margin= "1px";
    bottomcircle.style.borderradius = "50%";
    prev.style.display = "block";
});


let Housesdiv2 = document.querySelector("#bottomelements2");
let Housesdiv3 = document.querySelector("#bottomelements3");
let next1 = document.querySelector(".aa3");
let bottomcircle2 = document.querySelector("._circle");
let bottomcircle3 = document.querySelector(".colorlesscircle");
let prev1 = document.querySelector("#box2");


next1.addEventListener("click", function(){
    Housesdiv2.style.display="none";
    Housesdiv3.style.display="flex";
    bottomcircle2.style.border = "2px solid #919699";
    bottomcircle2.style.borderradius = "50%";
    bottomcircle2.style.margin = "2px";
    bottomcircle3.style.border= "3px solid #00a651";
    bottomcircle3.style.margin= "1px";
    bottomcircle3.style.borderradius = "50%";
    prev1.style.display = "block";
});

prev1.addEventListener("click", function(){
    Housesdiv2.style.display="flex";
    Housesdiv3.style.display="none";
    bottomcircle3.style.border = "2px solid #919699";
    bottomcircle3.style.borderradius = "50%";
    bottomcircle3.style.margin = "2px";
    bottomcircle2.style.border= "3px solid #00a651";
    bottomcircle2.style.margin= "1px";
    bottomcircle2.style.borderradius = "50%";
    prev1.style.display = "block";
});








        
    
