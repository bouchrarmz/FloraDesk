import {getData} from "./api.js";
import {getMeteo,rechercheville} from "./meteo.js";
import { setplante, getplante } from "./localStoreg.js";
const fermerModal=document.querySelector('#fermerModal')
const modal=document.querySelector('#modal')
const btnsovrir=document.querySelectorAll('.ovrirmodal')
const annuler=document.querySelector('#annuler')
const formPlante=document.querySelector('#formPlante')

// evevtmodal
btnsovrir.forEach((btns)=>{
btns.addEventListener('click', (e)=>{
    modal.classList.remove('hidden')
})
})
annuler.addEventListener('click',(e)=>{

         modal.classList.add('hidden')
    }
)
fermerModal.addEventListener('click',()=>{
    modal.classList.add('hidden')
})
const plantcontainer = document.querySelector('#plantcontainer');
const toutescatégories = document.querySelector('#toutescatégories');
const totalstock = document.querySelector('.totalstock');
const totalprices = document.querySelector('#prices');
 const totalRef=document.querySelector('.references')
console.log(totalstock)

// const data = await getData();
//  let plants=[];
//  plants.push(...data.plants);
//  console.log(plants)
// // totalprices
//  const sum =plants.reduce((accumulator,plant) => accumulator + plant.price , 0);
// totalprices.textContent=sum+"DH"
// // totalquantity
// const totolquantity=plants.reduce((accumulator,plant) => accumulator + plant.quantity , 0);
// totalstock.textContent= totolquantity 
// // totalReferences
// const totalReferences = plants.reduce((acc, plant) => {
//     if (plant.quantity > 0) {
//         return acc + 1;
//     }
//     return acc;
// }, 0);
// totalRef.textContent=totalReferences
 const data = await getData();
 let plants=[];
 
 plants.push(...data.plants);
 console.log(plants)
setplante("plants",plants)
async function aficherdata() {
// totalprices
// let plants=getplante("plantes");
 const sum =plants.reduce((accumulator,plant) => accumulator + plant.price , 0);
totalprices.textContent=sum+"DH"
// totalquantity
const totolquantity=plants.reduce((accumulator,plant) => accumulator + plant.quantity , 0);
totalstock.textContent= totolquantity 
// totalReferences
const totalReferences = plants.reduce((acc, plant) => {
    if (plant.quantity > 0) {
        return acc + 1;
    }
    return acc;
}, 0);
totalRef.textContent=totalReferences
 plantcontainer.innerHTML = "";
    plants.forEach((plant) => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-xl shadow p-4';
        const img = document.createElement('img');
        img.src = plant.image;
        img.className = 'w-full h-48 object-cover rounded-lg';
        const nomplant = document.createElement('h2');
        nomplant.textContent = plant.name;
        nomplant.className = 'text-xl font-bold mt-3';
        const snomplant = document.createElement('p');
        snomplant.textContent = plant.scientificName;

        const prix = document.createElement('p');
        prix.textContent = plant.price + ' DH';
        prix.className = 'text-green-600 font-bold';

        const category = document.createElement('p');
        category.textContent = plant.category;

        const exposition = document.createElement('p');
        exposition.textContent = plant.exposition;
        const quantity = document.createElement('p');
        quantity.textContent = 'Quantity : ' + plant.quantity;
        const stock = document.createElement('p');

        if (plant.quantity > 0) {
            stock.textContent = 'In stock';
            stock.className = 'text-green-600';
        } else {
            stock.textContent = 'Out of stock';
            stock.className = 'text-red-600';
        }
        const div=document.createElement('div')
        div.classList.add('flex','gap-10', 'mt-3','items-center','justify-center');
        const supp=document.createElement('button')
        supp.textContent='suppreme'
        supp.dataset.id = plant.id
        supp.className = 'bg-red-500 text-white px-3 py-2 rounded suppreme';
        const modifier=document.createElement('button')
        modifier.textContent='modifier'
        modifier.className = 'bg-green-500 text-white px-3 py-2 rounded modifier ';
        modifier.dataset.id = plant.id
       div.append(supp,modifier)

        card.append(img, nomplant, snomplant, prix, category, exposition, quantity, stock,div);

        plantcontainer.append(card);
    });
}

aficherdata();
// form
const inputNomcommun=document.querySelector('.Nomcommun')
const inputnoms=document.querySelector('.noms')
const inputcategory=document.querySelector('#cat')
const inputexpo=document.querySelector('#Expo') 
const inputQuantité=document.querySelector('#Quantité')
const inputprice=document.querySelector('#price')
const inputimage=document.querySelector('.image')
let idModifier = null
 const regexnom = /^[a-zA-ZÀ-ÿ\s-]+$/;
 const regexprix=/^\d+([.,]\d{1,2})?$/
 const regexcuantité= /^[1-9][0-9]*$|^0$/
function ajouteplante() {

    if (!regexnom.test(inputNomcommun.value && inputnoms.value)) {
        return;
    }

    if (!regexcuantité.test(inputQuantité.value)) {
        return;
    }

    if (!regexprix.test(inputprice.value)) {
        return;
    }

    const plante = {
        id:plants.length,
        name: inputNomcommun.value,
        scientificName: inputnoms.value,
        category: inputcategory.value,
        exposition: inputexpo.value,
        watering: "Faible",
        quantity: Number(inputQuantité.value),
        price: Number(inputprice.value.replace(',', '.')),
        image: inputimage.value
    };

    plants.push(plante);

    aficherdata();
}
console.log(formPlante)
formPlante.addEventListener('submit',(e)=>{
    e.preventDefault()
    if (idModifier!==null){
        const plant = plants.find((p) => p.id === idModifier);

        plant.name = inputNomcommun.value;
        plant.scientificName = inputnoms.value;
        plant.category = inputcategory.value;
        plant.exposition = inputexpo.value;
        plant.quantity = Number(inputQuantité.value);
        plant.price = Number(inputprice.value);
        plant.image = inputimage.value;}
    else{
ajouteplante()}
 aficherdata();
 modal.classList.add('hidden')
 console.log(plants)
 formPlante.reset()
 idModifier = null;
})
function modifierPlant(plant) {
    inputNomcommun.value = plant.name;
    inputnoms.value = plant.scientificName;
    inputcategory.value = plant.category;
    inputexpo.value = plant.exposition;
    inputQuantité.value = plant.quantity;
    inputprice.value = plant.price;
    inputimage.value = plant.image;
}

plantcontainer.addEventListener('click' , (e)=>{
const btnmodider=e.target.closest('.modifier')
const btnsuppreme=e.target.closest('.suppreme')
if(btnmodider){
    modal.classList.remove('hidden')
    idModifier=btnmodider.dataset.id
    const  modifer= plants.find((plant)=>plant.id===idModifier)
    modifierPlant(modifer)
}
if(btnsuppreme){
    console.log("hi btn sup")
    const  id=btnsuppreme.dataset.id
   plants= plants.filter((plant)=>plant.id!==id)
 aficherdata()
 console.log(plants)
}
})
















