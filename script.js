const btn = document.getElementById("searchBtn");

btn.addEventListener("click", getWeather);

async function getWeather(){

    const city=document.getElementById("city").value.trim();

    const loading=document.getElementById("loading");

    if(city===""){
        alert("Please enter city name");
        return;
    }

    loading.innerHTML="Loading...";

    try{

        const geoResponse=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);

        const geoData=await geoResponse.json();

        if(!geoData.results){
            loading.innerHTML="";
            alert("City Not Found");
            return;
        }

        const latitude=geoData.results[0].latitude;
        const longitude=geoData.results[0].longitude;
        const cityName=geoData.results[0].name;
        const country=geoData.results[0].country;

        const weatherResponse=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`);

        const weatherData=await weatherResponse.json();

        let weatherText="";

        switch(weatherData.current.weather_code){

            case 0:
                weatherText="☀ Clear Sky";
                break;

            case 1:
            case 2:
            case 3:
                weatherText="⛅ Partly Cloudy";
                break;

            case 61:
            case 63:
            case 65:
                weatherText="🌧 Rain";
                break;

            default:
                weatherText="🌤 Weather Available";
        }

        document.getElementById("cityName").innerHTML=`${cityName}, ${country}`;

        document.getElementById("date").innerHTML=new Date().toLocaleString();

        document.getElementById("temperature").innerHTML=`🌡 ${weatherData.current.temperature_2m} °C`;

        document.getElementById("condition").innerHTML=`Condition : ${weatherText}`;

        document.getElementById("humidity").innerHTML=`Humidity : ${weatherData.current.relative_humidity_2m}%`;

        document.getElementById("wind").innerHTML=`Wind Speed : ${weatherData.current.wind_speed_10m} km/h`;

        loading.innerHTML="";

    }

    catch(error){

        loading.innerHTML="";

        alert("Something went wrong.");

    }

}