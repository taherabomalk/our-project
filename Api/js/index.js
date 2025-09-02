let box =document.querySelector(".lightboxcontainer");
let lightbox = document.querySelector(".lightbox");
let close = document.querySelector("#close");
let next = document.querySelector("#next");
let prev = document.querySelector("#prev");
let img = document.querySelectorAll("img")  ;
let currentIndex ;
// console.log(document.querySelector(".item img"));








// 1. Fetching data from the API

let maillist = [];

getrecipe("pasta");

async function getrecipe(meal) {
    try {
    
        let recipe = await fetch(`https://forkify-api.herokuapp.com/api/search?q=${meal}`);
        let data = await recipe.json()
        maillist = data.recipes;
        
        display()

    } catch (error) {
        
        document.querySelector('.row').innerHTML = `<div class="alert alert-danger text-center text-capitalize">Error fetching data</div>`;
    }

}

function display(){
     let mail ="";

    for(let i = 0; i < maillist.length; i++){
        mail += `
        
         <div class="col-md-4">
                <div class="item">
                    <img src="${maillist[i].image_url}" alt="" class="w-100">
                    <h3 class="text-center h4">${maillist[i].title.split(' ').slice(0,4).join(' ')}</h3>
                </div>
                </div>
        `
    }
    document.querySelector('.row').innerHTML = mail;
    
}



    for (let i = 0; i < img.length; i++) {
        img[i].addEventlistener("clilck", function (e) {
            console.log(e);

            // box.classList.remove("d-none");
            // box.classList.add("d-flex");

            // let mysrc = e.target.getAttribute("src");
            // lightbox.style.backgroundImage = `url(${mysrc})`;

            // currentIndex = img.indexof(e.target);

        })
    }




