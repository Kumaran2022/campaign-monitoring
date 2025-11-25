


"use client"
import React from 'react';
import {
    Chart as ChartJS,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
    PointElement
} from "chart.js";
import { Bar } from "react-chartjs-2";
ChartJS.register(
    BarElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend
);
const BarChart = ({ labels, values }: any) => {
    const data = {
        labels: labels,
        datasets: [
            {
                label: "Metrics",
                data: values,
                borderWidth: 1,
                backgroundColor: [
                    "rgba(54, 162, 235, 0.6)",  // Impressions
                    "rgba(255, 206, 86, 0.6)",  // Clicks
                    "rgba(75, 192, 192, 0.6)"   // Conversions
                ],
            },
        ],
    };

    return <Bar data={data} />;
}

export default BarChart;
