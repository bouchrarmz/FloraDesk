import {getData} from "./api.js";
import {getMeteo,rechercheville,getIrrigationAdvice} from "./meteo.js";
let  plants=[]
// ----------localStorage plants ----------------
function setplante() {
    localStorage.setItem("plant", JSON.stringify(plants));
}

function getplante() {
    return JSON.parse(localStorage.getItem("plant")) || [];
}
// -----------------evevtmodal----------------------
const fermerModal=document.querySelector('#fermerModal')
const modal=document.querySelector('#modal')
const btnsovrir=document.querySelectorAll('.ovrirmodal')
const annuler=document.querySelector('#annuler')
const formPlante=document.querySelector('#formPlante')

btnsovrir.forEach((btns)=>{
btns.addEventListener('click', (e)=>{
    modal.classList.remove('hidden')
})
})
annuler.addEventListener('click',(e)=>{
         modal.classList.add('hidden')
         formPlante.reset()
         msgErrNom.textContent = "";
    msgErrNoms.textContent = "";
    msgErrQuantité.textContent = "";
    msgErrPrix.textContent = "";

    }
)
fermerModal.addEventListener('click',()=>{
    modal.classList.add('hidden')
    formPlante.reset()
    msgErrNom.textContent = "";
    msgErrNoms.textContent = "";
    msgErrQuantité.textContent = "";
    msgErrPrix.textContent = "";

})
// -------------------KPIs selectore-------------------
const plantcontainer = document.querySelector('#plantcontainer');
const toutescatégories = document.querySelector('#toutescatégories');
const totalstock = document.querySelector('.totalstock');
const totalprices = document.querySelector('#prices');
 const totalRef=document.querySelector('.references')
console.log(totalstock)

//---------------------- dashbord--------------------
function dashbord(){
// totalprices
 const sum =plants.reduce((acc,plant) => acc + (plant.price * plant.quantity) , 0);
totalprices.textContent=sum+"DH"
// totalquantity
const totolquantity=plants.reduce((acc,plant) => acc+ plant.quantity , 0);
totalstock.textContent= totolquantity 
// totalReferences
const totalReferences = plants.reduce((acc, plant) => {
    if (plant.quantity > 0) {
        return acc + 1;
    }
    return acc;
}, 0);
totalRef.textContent=totalReferences
}
 
 plants = getplante();
if (plants.length === 0) {
    const data = await getData();
    plants = data.plants;
    setplante();
}
 plants=getplante();
// -------------------- afficher les plants-----------------
async function aficherdata(plantes = plants) {
let cat=null
 plantcontainer.innerHTML = "";
    plantes.forEach((plant) => {
        const card = document.createElement('div');
        card.className = 'card bg-white rounded-xl shadow p-4';
        const img = document.createElement('img');
        img.src = plant.image;
        img.className = 'w-full h-48 object-cover rounded-lg';
        const nomplant = document.createElement('h2');
        nomplant.textContent = plant.name;
        nomplant.className = 'text-xl font-bold mt-3 nom';
        const snomplant = document.createElement('p');
        snomplant.textContent = plant.scientificName;

        const prix = document.createElement('p');
        prix.textContent = plant.price + ' DH';
        prix.className = 'text-green-600 font-bold prix';

        const category = document.createElement('p');
        category.textContent = plant.category;
        category.classList.add('caty')
        const exposition = document.createElement('p');
        exposition.textContent = plant.exposition;
        const quantity = document.createElement('p');
        quantity.classList.add('quantity')
        quantity.textContent = 'Quantity : ' + plant.quantity;
        const stock = document.createElement('p');
        if (plant.quantity <= 5) {
            stock.textContent = 'Stock critique';
            stock.className = 'text-orange-600 rounded stockcritiqu';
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

        card.append(img, nomplant, snomplant, prix, category, exposition, quantity, stock,div );

        plantcontainer.append(card);
    });
}

dashbord()
aficherdata();

// ------------------------form---------------------------
const inputNomcommun=document.querySelector('.Nomcommun')
const inputnoms=document.querySelector('.noms')
const inputcategory=document.querySelector('#cat')
const inputexpo=document.querySelector('#Expo') 
const inputQuantité=document.querySelector('#Quantité')
const inputprice=document.querySelector('#price')
const inputimage=document.querySelector('.image')
const msgErrNom=document.querySelector('#msgErrNom')
const msgErrNoms=document.querySelector('#msgErrNoms')
const msgErrQuantité=document.querySelector('#msgErrQuantité')
const msgErrPrix=document.querySelector('#msgErrPrix')
let idModifier = null
// -------------------validation----------------
 const regexnom = /^[a-zA-ZÀ-ÿ\s-]+$/;
 const regexprix=/^\d+([.,]\d{1,2})?$/
 const regexcuantité= /^[1-9][0-9]*$|^0$/
 function validation() {
    msgErrNom.textContent = "";
    msgErrNoms.textContent = "";
    msgErrQuantité.textContent = "";
    msgErrPrix.textContent = "";
    let valid=true;
    if (!regexnom.test(inputNomcommun.value)) {
        msgErrNom.textContent = "Nom commun invalide";
        valid=false;
    }

    if (!regexnom.test(inputnoms.value)) {
        msgErrNoms.textContent = "Nom scientifique invalide";
        valid=false;
    }

    if (!regexcuantité.test(inputQuantité.value)) {
        msgErrQuantité.textContent = "Quantité invalide";
        valid=false;
    }

    if (inputexpo.value==='') {
        msgErrPrix.textContent = "Veuillez sélectionner une exposition";
        valid=false;
    }
     if (inputcategory==='') {
        msgErrPrix.textContent = "Veuillez sélectionner une catégorie";
        valid=false;
    }
     if (!regexprix.test(inputprice.value)) {
        msgErrPrix.textContent = "Prix invalide";
        valid=false;
    }
    if(!valid){
        return false;
    }
    return true;
}
function ajouteplante() {

     if (!validation()) {
        return;
    }
else{
    const plante = {
        id: `plt-${Date.now()}`,
        name: inputNomcommun.value,
        scientificName: inputnoms.value,
        category: inputcategory.value,
        exposition: inputexpo.value,
        watering: "-",
        quantity: Number(inputQuantité.value),
        price: Number(inputprice.value.replace(',', '.')),
        image: inputimage.value
    };

    plants.push(plante);
}
    aficherdata();
    setplante()
    
}
console.log(formPlante)
formPlante.addEventListener('submit',(e)=>{
    e.preventDefault()
     if (!validation()) {
        return;
    }
    if (idModifier!==null){
        const plant = plants.find((p) => p.id === idModifier);

        plant.name = inputNomcommun.value;
        plant.scientificName = inputnoms.value;
        plant.category = inputcategory.value;
        plant.exposition = inputexpo.value;
        plant.quantity = Number(inputQuantité.value);
        plant.price = Number(inputprice.value.replace(',', '.'));
        plant.image = inputimage.value;
     setplante()
    }
    else{

       ajouteplante()
}
 aficherdata();
 dashbord();
 modal.classList.add('hidden')
 console.log(plants)
 formPlante.reset()
 idModifier = null;
})
// --------------------modifier-------------------
function modifierPlant(plant) {
    inputNomcommun.value = plant.name;
    inputnoms.value = plant.scientificName;
    inputcategory.value = plant.category;
    inputexpo.value = plant.exposition;
    inputQuantité.value = plant.quantity;
    inputprice.value = plant.price;
    inputimage.value = plant.image;
}

//------------------- modification et  supprision-----------------
const modalSuppression= document.querySelector('#modalSuppression')
const annulerSuppression= document.querySelector('#annulerSuppression')
const confirmerSuppression= document.querySelector('#confirmerSuppression')
 
plantcontainer.addEventListener('click' , (e)=>{
const btnmodider=e.target.closest('.modifier')
const btnsuppreme=e.target.closest('.suppreme')
const btnadd=e.target.closest('.add')

if(btnmodider){
    modal.classList.remove('hidden')
    idModifier=btnmodider.dataset.id
    const  modifer= plants.find((plant)=>plant.id===idModifier)
    modifierPlant(modifer)
dashbord()
   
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
         dashbord()

        modalSuppression.classList.add('hidden');
    }
});
// ----------------------tri recherch filtrage------------------
const inputsearch=document.querySelector('#nomsearch')
const selectcat=document.querySelector('.cat')
const selecttri=document.querySelector('.tri')

function filtrerTrierSearch() {
    let resultat = [...plants];
    const nom = inputsearch.value.trim().toLowerCase();
    resultat = resultat.filter((plant) =>
        plant.name.toLowerCase().includes(nom) ||
        plant.scientificName.toLowerCase().includes(nom)
    );
    const categorie = selectcat.value;
    if (categorie !== "tout") {
        resultat = resultat.filter((plant) =>
            plant.category === categorie

        );
    }
    const tri = selecttri.value;

    if (tri === "Nom A-Z") {
        resultat.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    if (tri === "Nom Z-A") {
        resultat.sort((a, b) =>
            b.name.localeCompare(a.name)
        );
    }

    if (tri === "Prix croissant") {
        resultat.sort((a, b) =>
            a.price - b.price
        );
    }

    if (tri === "Prix décroissant") {
        resultat.sort((a, b) =>
            b.price - a.price
        );
    }
    if (tri === "Quantité croissante") {
        resultat.sort((a, b) =>
            a.quantity - b.quantity
        );
    }

    if (tri === "Quantité décroissante") {
        resultat.sort((a, b) =>
            b.quantity - a.quantity
        );
    }

    aficherdata(resultat);
}
inputsearch.addEventListener('input', filtrerTrierSearch);

selectcat.addEventListener('change', filtrerTrierSearch);

selecttri.addEventListener('change', filtrerTrierSearch);


// ---------------------Météo-------------------------
const localisation = document.querySelector('.localisation');
const tempirateur = document.querySelector('.tempirateur');
const searchville = document.querySelector('#searchville');
const actualiser = document.querySelector('.Actualiser');
const messageerr = document.querySelector('#messageerror');
const meteohedden = document.querySelector('#meteohedden');
const Précipitations = document.querySelector('.Précipitations');
const vent = document.querySelector('.vent');
const cas = document.querySelector('#sun-run');
const advic = document.querySelector('.advic');
const loader = document.querySelector('#loader');

// -------LocalStorage--------
function setmeteo(dataMeteo) {
    localStorage.setItem('ville', JSON.stringify(dataMeteo));
}

function getmeteo() {
    return JSON.parse(localStorage.getItem('ville')) || null;
}

//------- Afficher météo-------
function afficherMeteo(dville) {
    if (!dville) return;

    tempirateur.textContent = dville.tempirateur;
    Précipitations.textContent = dville.Précipitations;
    vent.textContent = dville.vent;
    localisation.textContent = dville.localisation;
    advic.textContent = dville.advic;

    if (dville.precipitation > 0) {
        cas.classList.add('cloud-rain');
    } else {
        cas.classList.remove('cloud-rain');
    }

    meteohedden.classList.remove('hidden');
}
//------- Recherche météo--------
function meteo() {
    actualiser.addEventListener('click', async () => {

        const ville = searchville.value.trim();

        if (ville === "") {
            meteohedden.classList.add('hidden');
            messageerr.textContent = 'Entre une ville';
            return;
        }

        loader.classList.remove('hidden');
        messageerr.textContent = '';

        try {
            const dataVille = await rechercheville(ville);

            if (!dataVille.results || dataVille.results.length === 0) {
                meteohedden.classList.add('hidden');
                messageerr.textContent = 'Ville introuvable !';
                return;
            }

            messageerr.textContent = '';

            const latitude = dataVille.results[0].latitude;
            const longitude = dataVille.results[0].longitude;

            const dataMeteo = await getMeteo(latitude, longitude);

            const dville = {
                tempirateur: dataMeteo.current.temperature_2m + " °C",
                Précipitations: dataMeteo.current.precipitation + " mm",
                vent: dataMeteo.current.wind_speed_10m + " km/h",
                localisation: ville + ', Maroc',
                advic: getIrrigationAdvice(
                    dataMeteo.current.temperature_2m,
                    dataMeteo.current.precipitation
                ),
                precipitation: dataMeteo.current.precipitation
            };

            afficherMeteo(dville);
            setmeteo(dville);

        } catch (error) {

            messageerr.textContent = "Erreur lors du chargement";

        } finally {

            loader.classList.add('hidden');

        }
    });
}

meteo();
//------- Récupérer la dernière météo--------- 
const ancienneMeteo = getmeteo();
if (ancienneMeteo) {
    afficherMeteo(ancienneMeteo);
}
const max =document.querySelector('#max')
// max.addEventListener('click',()=>{
//     let max=0
//     let cartmax=null;
// const cards=document.querySelectorAll('.card')
// cards.forEach((crd)=>{
//     const prixe=crd.querySelector('.prix')
//     const prixm= Number(prixe.textContent.replace('DH',''))
//     if(prixm>=max){
//         max=prixm
//         cartmax=crd
        
//     }
    
// })
// console.log(max)
// if(cartmax)
//     cartmax.classList.remove('bg-white')
// cartmax.classList.add('bg-red-400')

// })
// max.addEventListener('click', function(){
//     let nomp
//     let maxcarcter =0;
//     let cartc=null; 
// const cartes=document.querySelectorAll('.card')
// cartes.forEach((carte)=>{
// const nom=carte.querySelector('.nom')
//  nomp=nom.textContent.length
//  if(nomp > maxcarcter)
//     maxcarcter=nomp
//      cartc=carte
     
// })

//  if(cartc)
//     cartc.classList.remove('bg-white')
// cartc.classList.add('bg-red-400')


// })
//  const cartes=document.querySelectorAll('.card')
//  cartes.forEach((c)=>{
//      c.addEventListener('click',()=>{
        
//        const cat= c.querySelector('.caty').textContent
//        console.log(cat)

//      })


//  })

// const complant=plants.map((p)=>({ ... p, 
// isfv:false
// })
// )
// console.log(complant)
// plantcontainer.addEventListener('click',(e)=>{
//     const btn=e.target.closest('.favori')
//     if(btn){
//     const id = btn.dataset.id
//    complant.forEach((p)=>{
//         if(p.id===id)
//   p.isfv=true
// btn.classList.add('bg-red-400')
// })
//     }
// })
//  let count=0
// totalprices.addEventListener('click',function(){
//     count++
//     totalprices.textContent=(totalprices.textContent)
// })
const cardes= document.querySelectorAll('.card')
//  console.log(cardes.length)
// cardes.forEach((card)=>{
//  const c=card.querySelector('.nom').textContent
//  console.log(c)
// })
// cardes.forEach((card)=>{
//      const c=card.querySelector('.quantity').textContent
//      if(c<=5){
//          const n=card.querySelector('.nom').textContent
//          console.log(n)
//      }
// })
//  const c =plants.filter((c)=>
//     c.quantity<=5 ).map((p)=> p.name)
// console.log(c)
// const npmplant= plants.map((p)=>p.price)
// console.log(npmplant)
// cardes.forEach((c)=>{

//    const plncr= c.querySelector('.stockcritiqu')
//    if(plncr){
//       c.className='bg-red-300'
//    }
// })
//  const npmplant= plants.map((p)=>p.id)
//  console.log(npmplant)
// let cat= {}
// plants.forEach((p)=>{
//     if(cat[p.category]){
//         cat[p.category]++

//     }
//     else{
//          cat[p.category]=1
//     }
        
// })
// console.log(cat)
// cardes.forEach((p)=>{
//     const cat=p.querySelector('.caty').textContent
//     if(cat==='Succulente')
//         p.classList.add('hidden')

// })
// console.log(cardes)

// plants.forEach((p)=>{
//     if(p.price>50){
// console.log(p)
//     }
// })
// let cont=0
// plants.forEach((p)=>{
// if(p.quantity!==0){   
//    cont+=p.quantity

// }  
// })
// console.log(cont)
// let prix
// cardes.forEach((p)=>{
//       const cat=p.querySelector('.caty').textContent
//       if(cat==='Succulente'){
//      prix = p.querySelector('prix').textContent
//      Number(prix)
//       prix= prix+10

//       }
// })
// console.log(prix)
   
// plants.forEach((p)=>{
//    if(p.category==='Succulente')
//    p.price +=10
   
// })
// let acc={}
// plants.forEach((p)=>{
//      if(acc[p.category]){
//         acc[p.category]++
        
//      }
//      else{
//         acc[p.category]=1
//      }


// })
// console.log(acc)
// let acc={}
// let array2 = ["Rose", "Cactus", "Lavande", "Tulipe", "Menthe"];
// let array1 = ["Rose", "Tulipe","Cactus", "Menthe", "Cactus"];
//  array1.forEach((e)=>{
//     if(acc[e.includes(array2)]){
//         acc[e.includes(array2)]++
//     }
//     else{
//          acc[e.includes(array2)]=1
//     }

//  })
let prix=[]
prix=plants.sort((a,b)=> b.price-a.price)
console.log (prix[0].name)
