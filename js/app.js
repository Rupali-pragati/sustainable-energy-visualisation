const slider = document.getElementById("yearSlider");
const label = document.getElementById("yearLabel");

let globalData = [];

label.innerText = slider.value;

d3.csv("data/renewable_cleaned.csv").then(data => {

data.forEach(d => {

d.year = +d["Year"];

d.hydro = +d["Hydroelectric power"];
d.wind = +d["Wind, wave, tidal [note1]"];
d.solar = +d["Solar photovoltaic"];

});

globalData = data;

updateCharts(+slider.value);

});

slider.addEventListener("input", () => {

const year = +slider.value;

label.innerText = year;

updateCharts(year);

});

function updateCharts(year){

const filtered = globalData.filter(d => d.year <= year);

drawAreaChart(filtered);
drawBarChart(filtered);
drawDonutChart(filtered);

}

