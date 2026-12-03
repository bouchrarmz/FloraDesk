export async function rechercheville(nomVille) {
    const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${nomVille}&count=1&language=fr&countryCode=MA`
        
    );
    const data = await response.json();

    return data;
}

export async function getMeteo(latitude, longitude) {
    const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&timezone=auto`
    );
    const data = await response.json();
    return data;
    
}
