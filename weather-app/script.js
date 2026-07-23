const apiKey = "c30233496d19a38215f7db99d7c14bea";

document.getElementById("searchBtn").addEventListener("click", async () => {

    const city = document.getElementById("city").value;

    if(city===""){
        alert("Enter city name");
        return;
    }

    try{
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);

        const data = await response.json();

        if(data.cod != 200){
            document.getElementById("weather").innerHTML="<p>City not found</p>";
            return;
        }

        document.getElementById("weather").innerHTML=`
        <h2>${data.name}</h2>
        <p>🌡 Temperature: ${data.main.temp} °C</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind: ${data.wind.speed} m/s</p>
        <p>☁ Weather: ${data.weather[0].main}</p>
        `;
    }
    catch(error){
        document.getElementById("weather").innerHTML="<p>Something went wrong.</p>";
    }

});