function showWeatherDetail(event) {
    event.preventDefault()

    const city = document.getElementById("city").value // chỗ này .value là vì thẻ <input>
    const apiKey = "a5b69e68003df210514a919206cf19a8";
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

    fetch(apiUrl)
        .then(res => res.json())
        .then(data =>  {
            console.log(data);
            const weatherInfo = document.getElementById("weatherInfo");
            weatherInfo.innerHTML = `
            <h2>Weather in: ${data.name}</h2>
            <p>Temperature: ${data.main.temp}</p>
            <p>Feel likes: ${data.main.feels_like}</p>
            <p>Description: ${data.weather[0].description} ${data.weather[0].icon}</p>
            `
        })
}

document.getElementById("weatherForm").addEventListener("submit" , showWeatherDetail)