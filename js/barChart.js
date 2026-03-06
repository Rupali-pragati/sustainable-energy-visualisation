function drawBarChart(data){

d3.select("#barChart").selectAll("*").remove();

const width = 500;
const height = 300;

const svg = d3.select("#barChart")
.append("svg")
.attr("width",width)
.attr("height",height);

// Get the most recent year data
const latest = data[data.length-1];


// Prepare dataset for the bar chart
const sources = [
{type:"Hydro", value:latest.hydro},
{type:"Wind", value:latest.wind},
{type:"Solar", value:latest.solar}
];

const x = d3.scaleBand()
.domain(sources.map(d=>d.type))
.range([60,width-20])
.padding(0.4);

const y = d3.scaleLinear()
.domain([0,d3.max(sources,d=>d.value)])
.range([height-40,20]);

const tooltip = d3.select("#tooltip");

svg.selectAll("rect")
.data(sources)
.enter()
.append("rect")
.attr("x",d=>x(d.type))
.attr("y",d=>y(d.value))
.attr("width",x.bandwidth())
.attr("height",d=>height-40-y(d.value))
.attr("fill","#2ecc71")

.on("mouseover",(event,d)=>{

tooltip
.style("opacity",1)
.html(`${d.type}<br>${d.value}`)
.style("left",(event.pageX+10)+"px")
.style("top",(event.pageY-20)+"px");

})

.on("mouseout",()=>tooltip.style("opacity",0));

svg.append("g")
.attr("transform",`translate(0,${height-40})`)
.call(d3.axisBottom(x));

svg.append("g")
.attr("transform","translate(60,0)")
.call(d3.axisLeft(y));

}