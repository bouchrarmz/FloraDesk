import {getData} from "./api.js";
import {getMeteo,rechercheville} from "./meteo.js";
let  plants=[]
function setplante() {
    localStorage.setItem("plant", JSON.stringify(plants));
}

function getplante() {
    return JSON.parse(localStorage.getItem("plant")) || [];
}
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
 plants = getplante();

if (plants.length === 0) {
    const data = await getData();
    plants = data.plants;
    setplante();
}
 plants=getplante();
async function aficherdata(plantes = plants) {
// totalprices
 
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
    plantes.forEach((plant) => {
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
        id: `plt-${Date.now()}`,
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
    setplante()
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
        plant.image = inputimage.value;
     setplante()
    }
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
const modalSuppression= document.querySelector('#modalSuppression')
const annulerSuppression= document.querySelector('#annulerSuppression')
const confirmerSuppression= document.querySelector('#confirmerSuppression')


console.log(modalSuppression);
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
   modalSuppression.classList.remove('hidden');
 confirmerSuppression.dataset.id = btnsuppreme.dataset.id;
 console.log(modalSuppression.className);
}
})
modalSuppression.addEventListener('click', (e) => {
    if (e.target.closest('#annulerSuppression')) {
        modalSuppression.classList.add('hidden');
    }
    if (e.target.closest('#confirmerSuppression')) {

        const id =confirmerSuppression.dataset.id;

        plants = plants.filter((plant) => plant.id !== id);
        setplante();
        aficherdata();

        modalSuppression.classList.add('hidden');
    }
});
// tri recherch filtrage
const inputsearch=document.querySelector('#nomsearch')
const selectcat=document.querySelector('.cat')
const selecttri=document.querySelector('.tri')
function searchplant() {
    inputsearch.addEventListener('input', function() {
      console.log(inputsearch.value)
        const nomsearch = inputsearch.value.trim().toLowerCase();
       const  planteserch =plants.filter((plant) => plant.name.toLowerCase().includes(nomsearch) );
        aficherdata(planteserch);
    });
}searchplant();
function filterplante(){
selectcat.addEventListener('change',()=>{
    const cate=selectcat.value.trim()
 if(cate==="tout"){
     aficherdata(plants)
 }
 if(cate==="Plante d'intérieur"){
    const ct=plants.filter((plant)=> plant.category==="Plante d'intérieur")
 aficherdata(ct)
}
   
   if(cate==="Aromatique"){
const ctA=plants.filter((plant)=> plant.category==="Aromatique")
 aficherdata(ctA)
}
    
if(cate==="Arbre fruitier"){
const ctB=plants.filter((plant)=> plant.category==="Arbre fruitier")
 aficherdata(ctB)
}
    
if(cate==="Succulente"){
const ctC=plants.filter((plant)=> plant.category==="Succulente")
 aficherdata(ctC)
}
})

}
filterplante()
function triplante(){
selecttri.addEventListener('change',()=>{
 const tri= selecttri.value
if (tri==="Nom A-Z"){
   const triA = plants.sort((a,b)=>a.name.localeCompare(b.name))
   aficherdata(triA)
}
if (tri==="Nom Z-A"){
   const triZ = plants.sort((a,b)=>b.name.localeCompare(a.name))
   aficherdata(triZ)
}
if (tri==="Prix croissant"){
   const triprix = plants.sort((a,b)=>a.price-b.price)
   
   aficherdata(triprix)
}
if (tri==="Prix décroissant"){
   const triprixB = plants.sort((a,b)=>b.price-a.price)
   aficherdata(triprixB)
}
})
}
triplante()
 const localisation=document.querySelector('.localisation')
 const tempirateur=document.querySelector('.tempirateur')
 const searchville=document.querySelector('#searchville')
  const Actualiser=document.querySelector('.Actualiser')
 const  messageerr=document.querySelector('#messageerror')
 const  meteohedden=document.querySelector('#meteohedden')
 const  Précipitations=document.querySelector('.Précipitations')
  const vent =document.querySelector('.vent')
   const cas=document.querySelector('#sun-run')

   
console.log(Actualiser
)
function meteo() {
    Actualiser.addEventListener('click', async () => {

        const ville = searchville.value.trim();
        
        if (ville === "") {
             
              meteohedden.classList.add('hidden')
              messageerr.textContent='entre une ville'
            return;
        }

        const dataVille = await rechercheville(ville);

        if (!dataVille.results || dataVille.results.length === 0) {
           
            meteohedden.classList.add('hidden')
             messageerr.textContent='Ville introuvable !'
            return;
        }
        
         messageerr.textContent=''
        meteohedden.classList.remove('hidden')

        const latitude = dataVille.results[0].latitude;
        const longitude = dataVille.results[0].longitude;
        const dataMeteo = await getMeteo(latitude, longitude);
       console.log(dataMeteo)
        tempirateur.textContent =
            dataMeteo.current.temperature_2m + " °C";
             Précipitations.textContent=
             dataMeteo.current.precipitation + ' ' +"mm";
             vent.textContent=dataMeteo.current.wind_speed_10m +" "+ "km/h";
             localisation.textContent=ville +', Maroc'
             if (dataMeteo.current.precipitation>0){
                cas.classList.add('cloud-rain')
             }

    });

}

meteo();














