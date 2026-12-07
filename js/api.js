export async function getData() {
    try {
        const response = await fetch('./plants.json');

        if (!response.ok) {
            throw new Error('Erreur de chargement');
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.log(error);
    }
}
getData()

 

