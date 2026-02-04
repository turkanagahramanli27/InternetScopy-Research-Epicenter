// BASIC 
const width = 800;
const height = 800;
const radius = 400;
const paddingTop = 120;
const paddingBottom = 250;

const svg = d3.select("#chart")
  .attr("width", "100%")
  .attr("height", "100%")
  .attr("viewBox", [
    -width / 2,
    -height / 2 - paddingTop,
    width,
    height + paddingTop + paddingBottom
  ]);

// POLAR HELPER
function polarToCartesian(angleDeg, r) {
  const a = (angleDeg - 90) * Math.PI / 180;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r };
}


// YEARS

const activeYears = [1992, 1996, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013];

const rScale = d3.scaleBand()
  .domain(activeYears)
  .range([40, radius])
  .padding(0.03);

// COLORED YEAR BANDS

const bandColors = [
  "#b14534", "#cd5c3b", "#e47844", "#f1934c", "#f8b051", "#f8cf56", 
  "#eff05f", "#c2d75e", "#8db85f", "#5ea15d", "#3c8a6b", "#3e8ea0", 
  "#4a9bc5", "#5286bf", "#5c73b2"
];

// Central core circle
svg.append("circle")
  .attr("r", 40)
  .attr("fill", "#7b1e1d");

// Draw the radial year rings
activeYears.forEach((year, i) => {
  svg.append("path")
    .attr("d", d3.arc()
      .innerRadius(rScale(year))
      .outerRadius(rScale(year) + rScale.bandwidth())
      .startAngle(0)
      .endAngle(2 * Math.PI)
    )
    .attr("fill", bandColors[i])
    .attr("opacity", 0.85);
});


// CATEGORIES & WEDGES

const categoryNames = [
  "Information Retrieval", "Data Mining", "Knowledge Discovery",
  "Decision Support Systems (DSS)", "Web Data Semantics",
  "Smart Government", "Network Science", "Network Telemetry",
  "Business Intelligence", "Business Process Management",
  "Digital Innovation", "Enterprise Architecture",
  "eGovernment 2.0", "eGovernment at W3C", "Smart Governance",
  "Systems Science and Complexity", "Computational Intelligence",
  "Internet Tomography", "Web Observatory", "Folksonomy",
  "Human–Computer Interaction", "Software Engineering & Systems"
];

const gapDegrees = 30;
const availableDegrees = 360 - gapDegrees;
const angleStep = availableDegrees / categoryNames.length;

const categories = categoryNames.map((name, i) => ({
  name,
  start: (gapDegrees / 2) + (i * angleStep),
  end: (gapDegrees / 2) + ((i + 1) * angleStep),
  mid: (gapDegrees / 2) + (i * angleStep + angleStep / 2)
}));


// CATEGORY DASHED LINES & LABELS

const labelRadius = radius + (-50);
const lineExtend = radius + 80;

const lineGroup = svg.append("g").attr("class", "category-lines");

lineGroup.selectAll(".cat-line")
  .data(categories)
  .enter()
  .append("line")
  .attr("x1", d => polarToCartesian(d.mid, 40).x)
  .attr("y1", d => polarToCartesian(d.mid, 40).y)
  .attr("x2", d => polarToCartesian(d.mid, lineExtend).x)
  .attr("y2", d => polarToCartesian(d.mid, lineExtend).y)
  .attr("stroke", "#aaa")
  .attr("stroke-width", 2.5)
  .attr("stroke-dasharray", "9,4")
  .attr("opacity", 0.7);

const capitalizeCase = str => 
  str.toLowerCase().split(' ').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');

svg.selectAll(".cat-label")
  .data(categories)
  .enter()
  .append("text")
  .attr("transform", d => {
    const isLeftSide = d.mid > 180;
    const rotation = d.mid - 90;
    const flip = isLeftSide ? 180 : 0;
    const dy = isLeftSide ? 5 : -5;
    return `rotate(${rotation}) translate(${labelRadius}, ${dy}) rotate(${flip})`;
  })
  .attr("text-anchor", d => (d.mid > 180 ? "end" : "start"))
  .style("font-size", "13px")
  .style("font-weight", "bold")
  .style("fill", "#000")
  .text(d => capitalizeCase(d.name));

// YEAR BAR ÜÇÜN FUNKSIYA 
function drawYearBar() {
  const barX = -22;
  const barWidth = 44;
  const barTop = -radius;
  const barBottom = -40;
  const barHeight = Math.abs(barTop - barBottom);
  const yearHeight = barHeight / activeYears.length;

  const yearBar = svg.append("g").attr("class", "year-legend-bar");

  yearBar.append("rect")
    .attr("x", barX - 4)
    .attr("y", barTop)
    .attr("width", barWidth + 8)
    .attr("height", barHeight)
    .attr("fill", "#a05f5d")
    .attr("opacity", 0.5)
    .attr("rx", 4);

  const barData = [...activeYears].reverse();

  yearBar.selectAll(".year-text")
    .data(barData)
    .enter()
    .append("text")
    .attr("x", barX + barWidth / 2)
    .attr("y", (d, i) => barTop + i * yearHeight + yearHeight / 2)
    .attr("text-anchor", "middle")
    .attr("dominant-baseline", "middle")
    .style("font-size", "12px")
    .style("font-weight", "bold")
    .style("fill", "#ffffff")
    .text(d => d);

  yearBar.selectAll(".separator")
    .data(barData.slice(0, -1))
    .enter()
    .append("line")
    .attr("x1", barX)
    .attr("x2", barX + barWidth)
    .attr("y1", (d, i) => barTop + (i + 1) * yearHeight)
    .attr("y2", (d, i) => barTop + (i + 1) * yearHeight)
    .attr("stroke", "rgba(255,255,255,0.3)")
    .attr("stroke-width", 1);

  yearBar.append("rect")
    .attr("x", barX - 4)
    .attr("y", barTop)
    .attr("width", barWidth + 8)
    .attr("height", barHeight)
    .attr("fill", "none")
    .attr("stroke", "#271413")
    .attr("stroke-width", 3)
    .attr("opacity", 0.5)
    .attr("rx", 4);
}


// TITLE

svg.append("text")
  .attr("y", -radius - 60)
  .attr("text-anchor", "middle")
  .style("font-size", "30px")
  .style("font-weight", "bold")
  .text("Internetscopy Epicenter");


// LEGENDS 

const legendY = radius + 100;

// ---- STRATEGIC VALUE (RƏNG + ÖLÇÜ)
const valueLegend = svg.append("g")
  .attr("transform", `translate(${radius + (-150)}, ${legendY})`);

const valueLevels = [
  { label: "low", color: "#4385f4", radius: 12, range: "0-0.5" },
  { label: "medium", color: "#deda0b", radius: 12, range: "0.5-0.79" },
  { label: "high", color: "#34a853", radius: 12, range: "0.8-1.0" }
];

// Xətt əlavə etmək
valueLegend.append("line")
  .attr("x1", -30)
  .attr("y1", 47)
  .attr("x2", 235)
  .attr("y2", 47)
  .attr("stroke", "#000")
  .attr("stroke-width", 1);

valueLegend.selectAll("circle")
  .data(valueLevels)
  .enter()
  .append("circle")
  .attr("cx", (d, i) => i * 100)
  .attr("r", d => d.radius)
  .attr("fill", d => d.color)
  .attr("stroke", "#000")
  .attr("stroke-width", 1);

valueLegend.selectAll(".legend-label")
  .data(valueLevels)
  .enter()
  .append("text")
  .attr("class", "legend-label")
  .attr("x", (d, i) => i * 100)
  .attr("y", 28)
  .attr("text-anchor", "middle")
  .style("font-size", "11px")
  .style("font-weight", "bold")
  .text(d => d.label);

valueLegend.selectAll(".legend-range")
  .data(valueLevels)
  .enter()
  .append("text")
  .attr("class", "legend-range")
  .attr("x", (d, i) => i * 100)
  .attr("y", 42)
  .attr("text-anchor", "middle")
  .style("font-size", "11px")
  .style("fill", "#666")
  .text(d => d.range);

valueLegend.append("text")
  .attr("y", 65)
  .style("font-size", "14px")
  .style("font-weight", "bold")
  .text("Strategic Value (Color & Size)");

// ---- LEVEL OF EFFORT (SAYI GÖSTƏRİR)
const effortLegend = svg.append("g")
  .attr("transform", `translate(${-radius-60}, ${legendY})`);

// Xətt əlavə et - Level of Effort sözlərinin yuxarısına
effortLegend.append("line")
  .attr("x1", -30)
  .attr("y1", 47)
  .attr("x2", 235)
  .attr("y2", 47)
  .attr("stroke", "#000")
  .attr("stroke-width", 1);

// 3 fərqli ölçüdə boş dairə
const effortCircles = [
  { label: "high", r: 17 },
  { label: "medium", r: 12 },
  { label: "low", r: 7 }
];

effortLegend.selectAll(".effort-circle")
  .data(effortCircles)
  .enter()
  .append("circle")
  .attr("class", "effort-circle")
  .attr("cx", (d, i) => i  * 100)
  .attr("cy", -5)
  .attr("r", d => d.r)
  .attr("fill", "none")
  .attr("stroke", "#000")
  .attr("stroke-width", 1.5);

effortLegend.selectAll(".effort-label")
  .data(effortCircles)
  .enter()
  .append("text")
  .attr("class", "effort-label")
  .attr("x", (d, i) => i  * 100)
  .attr("y", 28)
  .attr("text-anchor", "middle")
  .style("font-size", "11px")
  .style("font-weight", "bold")
  .text(d => d.label);

// Effort miqdarını göstərən vizual
effortLegend.append("text")
  .attr("y", 65)
  .style("font-size", "14px")
  .style("font-weight", "bold")
  .text("Level of Effort (Bubble Count)");

effortLegend.append("text")
  .attr("y", 42)
  .style("font-size", "11px")
  .style("fill", "#666")
  .text("Higher effort = More bubbles per category");


// FIGURE CAPTION

const captionY = radius + 220;

function measureText(text, fontSize = 18, fontWeight = "normal") {
  const temp = svg.append("text")
    .style("font-size", fontSize + "px")
    .style("font-weight", fontWeight)
    .attr("visibility", "hidden")
    .text(text);
  const w = temp.node().getBBox().width;
  temp.remove();
  return w;
}

const figLabel = "Fig. 1.";
const figTitle = " InternetScopy Research Epicenter";
const figLabelWidth = measureText(figLabel, 18, "bold");
const figTitleWidth = measureText(figTitle, 18);
const totalWidth = figLabelWidth + figTitleWidth;

svg.append("rect")
  .attr("x", -totalWidth / 2)
  .attr("y", captionY - 16)
  .attr("width", figLabelWidth + 8)
  .attr("height", 30)
  .attr("fill", "red");

const caption = svg.append("text")
  .attr("x", -totalWidth / 2 + 4)
  .attr("y", captionY)
  .attr("dominant-baseline", "middle")
  .style("font-size", "18px");

caption.append("tspan")
  .style("font-weight", "bold")
  .style("fill", "black")
  .text(figLabel);

caption.append("tspan")
  .style("fill", "black")
  .text(figTitle);


// DATA BUBBLES 


// Strategic Value-ya görə RƏNG və ÖLÇÜ müəyyən edən funksiya
function getBubbleStyle(strategicValue) {
  const val = parseFloat(strategicValue);
  
  if (val >= 0.8) {
    return { color: "#34a853", radius: 13, level: "high" };     
  } else if (val >= 0.5) {
    return { color: "#deda0b", radius: 9, level: "medium" };     
  } else {
    return { color: "#4385f4", radius: 6, level: "low" };       
  }
}

d3.json("http://127.0.0.1:5000/api/bubbles").then(apiData => {
  console.log("Gələn data sayı:", apiData.length);
  
  if (!apiData || apiData.error) {
    console.error("API xətası:", apiData?.error || "Unknown error");
    return;
  }

  // Bubble-ları çəkir
  const bubbles = svg.selectAll(".bubble")
    .data(apiData)
    .enter()
    .append("circle")
    .attr("class", "bubble");

  bubbles.each(function(d) {
    const dCat = d.category ? d.category.toString().trim().toLowerCase() : "";
    const cat = categories.find(c => c.name.toLowerCase().trim() === dCat);
    
    if (cat) {
      // Bucaq: Kateqoriya xətti ətrafında kiçik titrəyiş etmək üçün
      const style = getBubbleStyle(d.strategic_value);
      const jitterRange = style.radius * 0.8;
      const jitterAngle = (Math.random() - 0.5) * (jitterRange / 2);
      const finalAngle = cat.mid + jitterAngle;

      // Radius: Xəttin bütün uzunluğu boyunca səpələnmə edir
      const minRadius = 50;
      const maxRadius = radius - 20;
      const randomFactor = Math.random();
      const radiusPosition = minRadius + (randomFactor * (maxRadius - minRadius));
      
      const pos = polarToCartesian(finalAngle, radiusPosition);

      const style_info = getBubbleStyle(d.strategic_value);

      d3.select(this)
        .attr("cx", pos.x)
        .attr("cy", pos.y)
        .attr("r", style_info.radius)
        .attr("fill", style_info.color)
        .attr("opacity", 0.8)
        .attr("stroke", "#ffffff")
        .attr("stroke-width", 0.5);
    } else {
      console.warn("Kateqoriya tapılmadı:", d.category);
      d3.select(this).style("display", "none");
    }
  });

  // Tooltip əlavə etmək
  bubbles.append("title")
    .text(d => {
      const style = getBubbleStyle(d.strategic_value);
      return `${d.category}\nYear: ${d.year}\nStrategic Value: ${d.strategic_value} (${style.level})\nEffort Level: Multiple bubbles`;
    });

  // BUBBLE-LARDAN SONRA YEAR BAR-I ÇƏKİR - ÜSTDƏ GÖSTƏRİR
  drawYearBar();

}).catch(err => {
  console.error("Fetch xətası:", err);
  // Xəta olsa belə year bar-ı çəkir
  drawYearBar();
});