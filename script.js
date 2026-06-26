// const cityInput = document.getElementById('city')
const Submitbtn = document.getElementById('submit')
const result = document.getElementById('result')

Submitbtn.addEventListener('click', function(){
	getWeather()
});

async function getWeather(){
	const api = "https://api.open-meteo.com/v1/forecast?latitude=-7.1827&longitude=107.9017&hourly=temperature_2m&timezone=Asia%2FBangkok&forecast_days=16";

	try{
		const response = await fetch(api);

		if (!response.ok) {
      		throw new Error(`HTTP error! Status: ${response.status}`);
    	}
	
		const data = await response.json();

		result.textContent = "Temperature: " + data.hourly.temperature_2m[0];
	} catch(error){
		console.log("Fetch Error");
	}
}