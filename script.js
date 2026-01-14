"use strict";
const container = document.querySelector(".container");
const city = document.querySelector("#city");
const searchBtn = document.querySelector("#search");
const resultDiv = document.createElement("div");
const infoLine = document.createElement("p");
const loading = document.querySelector("#loading");

searchBtn.addEventListener("click", () => handleClick(city.value));
function handleClick(location) {
  if (location) {
    loading.showModal();
    console.log(`User searched for ${location}.`);
    fetchWeatherData(location)
      .then(() => {
        loading.close();
      })
      .catch((err) => {
        {
          console.error("Error: ", err);
        }
      });
  }
}
async function fetchWeatherData(location) {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=WJQXUFY3LNL5TUZ3XRLY87N4A&options=nonulls%2Cminuteinterval_30&contentType=json`
    );
    const data = await response.json();
    console.log(data);
    displayWeatherData(data);
  } catch (err) {
    console.error("Error:", err);
  }
}
function displayWeatherData(data) {
  const temp = data.currentConditions.temp;
  infoLine.textContent = `It is currently ${temp}\u{02103} in ${titleCaser(
    data.address
  )} .`;
  container.appendChild(resultDiv);
  resultDiv.appendChild(infoLine);
}
function titleCaser(str) {
  return str.at(0).toUpperCase().concat(str.slice(1).toLowerCase());
}
