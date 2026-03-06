function drawAreaChart(data){

d3.select("#areaChart").selectAll("*").remove();

const width = 600;
const height = 300;

const svg = d3.select("#areaChart")
.append("svg")
.attr("width",width)
.attr("height",height);

const x = d3.scaleLinear()
.domain(d3.extent(data,d=>d.year))
.range([60,width-20]);

const y = d3.scaleLinear()
.domain([0,d3.max(data,d=>Math.max(d.hydro,d.wind,d.solar))])
.range([height-40,20]);

const line = (key)=>d3.line()
.x(d=>x(d.year))
.y(d=>y(d[key]));

svg.append("path")
.datum(data)
.attr("fill","none")
.attr("stroke","#3498db")
.attr("stroke-width",3)
.attr("d",line("hydro"));

svg.append("path")
.datum(data)
.attr("fill","none")
.attr("stroke","#27ae60")
.attr("stroke-width",3)
.attr("d",line("wind"));

svg.append("path")
.datum(data)
.attr("fill","none")
.attr("stroke","#f39c12")
.attr("stroke-width",3)
.attr("d",line("solar"));

svg.append("g")
.attr("transform",`translate(0,${height-40})`)
.call(d3.axisBottom(x));

svg.append("g")
.attr("transform","translate(60,0)")
.call(d3.axisLeft(y));

}