function drawDonutChart(data){

d3.select("#donutChart").selectAll("*").remove();

const width = 420;
const height = 320;
const radius = 120;

// Create SVG container for the donut chart

const svg = d3.select("#donutChart")
.append("svg")
.attr("width",width)
.attr("height",height)
.append("g")
.attr("transform","translate(200,160)");

// Get the most recent year from the filtered dataset
// The donut chart represents the latest selected year
const latest = data[data.length-1];

const sources = [
{type:"Hydro", value:latest.hydro},
{type:"Wind", value:latest.wind},
{type:"Solar", value:latest.solar}
];

// Color scale used for different energy sources
const color = d3.scaleOrdinal()
.domain(["Hydro","Wind","Solar"])
.range(["#3498db","#27ae60","#f39c12"]);

// D3 pie generator converts data into angles
const pie = d3.pie()
.value(d=>d.value);

const arc = d3.arc()
.innerRadius(60)
.outerRadius(radius);

const tooltip = d3.select("#tooltip");

// Draw donut slices
svg.selectAll("path")
.data(pie(sources))
.enter()
.append("path")
.attr("d",arc)
.attr("fill",d=>color(d.data.type))

// Show energy source information when user hovers
.on("mousemove",(event,d)=>{

tooltip
.style("opacity",1)
.html(`<b>${d.data.type}</b><br>Value: ${d.data.value}`)
.style("left",(event.pageX+10)+"px")
.style("top",(event.pageY-20)+"px");

})

.on("mouseout",()=>tooltip.style("opacity",0));

}