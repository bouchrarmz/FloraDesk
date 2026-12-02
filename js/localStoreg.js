 export function setplante(key,tablue){
 localStorage.setItem(key, JSON.stringify(tablue));

}
 export function getplante(key){
    const entry = JSON.parse(localStorage.getItem(key))||[];
    return entry
}

