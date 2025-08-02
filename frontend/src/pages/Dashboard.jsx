import React, { useState, useEffect } from "react";
import * as d3 from "d3";
import Papa from "papaparse";
import BarChart from "../components/BarChart";
import PieChart from "../components/PieChart";
import ScatterPlot from "../components/ScatterPlot";
import Histogram from "../components/Histogram";
import BoxPlot from "../components/BoxPlot";

const Dashboard = () => {
  const [data, setData] = useState([]);
  const [visualizations, setVisualizations] = useState(null);

  useEffect(() => {
    // Fetch Titanic CSV file
    Papa.parse("/titanic.csv", {
      download: true,
      header: true,
      dynamicTyping: true,
      complete: (result) => {
        console.log("CSV Data Loaded:", result.data);
        setData(result.data);
      },
    });

    // Fetch JSON file for visualizations
    fetch("/response.json")
      .then((response) => response.json())
      .then((data) => {
        console.log("Loaded Visualizations:", data);
        setVisualizations(data.visualizations || []); // Ensure it's an array
      })
      .catch((error) => console.error("Error loading JSON:", error));
  }, []);

  const renderVisualization = (viz, index) => {
    if (!Array.isArray(data) || !data.length) return null; // Ensure data is valid

    switch (viz.type) {
      case "Bar Chart":
        return <BarChart key={index} data={data} xColumn={viz.x_column} yColumn={viz.y_column} />;
      case "Pie Chart":
        return <PieChart key={index} data={data} xColumn={viz.x_column} />;
      case "Scatter Plot":
        return <ScatterPlot key={index} data={data} xColumn={viz.x_column} yColumn={viz.y_column} />;
      case "Histogram":
        return <Histogram key={index} data={data} xColumn={viz.x_column} />;
      case "Box Plot":
        return <BoxPlot key={index} data={data} xColumn={viz.x_column} yColumn={viz.y_column} />;
      default:
        return <p key={index}>Unsupported visualization type: {viz.type}</p>;
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.isArray(visualizations) &&
          visualizations.map((viz, index) => renderVisualization(viz, index))}
      </div>
    </div>
  );
};

export default Dashboard;
