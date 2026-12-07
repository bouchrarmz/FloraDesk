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
 export function getIrrigationAdvice(temperature, precipitation) {
  if (precipitation > 0) {
    return "Des précipitations sont enregistrées actuellement. Vérifiez l'humidité du sol avant d'arroser.";
  }

  if (temperature >= 30) {
    return "Temps chaud : surveillez l'humidité du sol. Si nécessaire, privilégiez un arrosage tôt le matin ou en soirée.";
  }

  return "Aucune précipitation enregistrée actuellement. Vérifiez l'humidité du sol avant d'arroser.";
}
