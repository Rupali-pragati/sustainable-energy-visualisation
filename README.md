# sustainable-energy-visualisation
# Renewable Energy Consumption Explorer

## Project Overview

This project is an interactive data visualization dashboard that explores renewable energy consumption over time.
The dashboard allows users to examine trends and compare different renewable energy sources using interactive charts.

The dataset used contains yearly renewable energy consumption values for sources such as Hydroelectric power, Wind energy, and Solar photovoltaic energy.

---

# Technologies Used

* **D3.js (v7)** – for creating interactive data visualizations
* **HTML5** – for page structure
* **CSS3** – for styling and layout
* **JavaScript** – for data processing and interactivity

---

# Project Structure

```
sustainable-energy-visualisation
│
├── index.html
│
├── css
│   └── dashboard.css
│
├── js
│   ├── app.js
│   ├── areaChart.js
│   ├── barChart.js
│   └── donutChart.js
│
└── data
    └── renewable_cleaned.csv
```

---

# Visualizations in the Dashboard

## 1. Renewable Energy Trend (Line Chart)

This chart shows how renewable energy production has changed over time.

Each colored line represents a different energy source:

* **Blue Line** → Hydroelectric Power
* **Green Line** → Wind Energy
* **Orange Line** → Solar Energy

The x-axis represents **Year** and the y-axis represents **Energy Consumption**.

This chart allows users to observe long-term trends in renewable energy production.

---

## 2. Energy Source Comparison (Bar Chart)

This chart compares the amount of energy produced by each renewable source for the selected year.

Bars represent:

* **Hydro**
* **Wind**
* **Solar**

The height of each bar shows the relative energy contribution of each source.

---

## 3. Energy Distribution (Donut Chart)

The donut chart displays the **proportion of renewable energy sources** for the currently selected year.

Each slice represents a source:

| Color  | Energy Source       |
| ------ | ------------------- |
| Blue   | Hydroelectric Power |
| Green  | Wind Energy         |
| Orange | Solar Energy        |

### Interaction

When the user **hovers over a slice**, a tooltip appears showing:

* Energy source name
* Energy value for that year

Example tooltip:

```
Hydro
Value: 0.48
```

---

# Interaction Features

The dashboard includes interactive elements to improve exploration:

### Year Slider

Users can move the slider to change the year range displayed in the charts.

All charts update automatically based on the selected year.

### Hover Tooltip

Hovering over the donut chart slices displays detailed information about that energy source.


# How to Run the Project

Because D3 loads data from CSV files, the project must be run using a **local server**.

Open the terminal in the project folder and run:

npx http-server

Then open the provided link in the browser (usually):
http://localhost:8080

