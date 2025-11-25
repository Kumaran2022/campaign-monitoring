


'use client'
import React from 'react';
import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend
);
const LineChart = ({ impressions, clicks, conversions }: any) => {
    console.log(impressions, clicks, conversions, "=========");

    const data = {
        labels: ["Impressions", "Clicks", "Conversions"],
        datasets: [
            {
                label: "Impressions",
                data: 0.2,
                borderWidth: 2,
                fill: false,
                backgroundColor: "rgba(54, 162, 235, 0.2)",
            },
            {
                label: "Clicks",
                data: clicks,
                borderWidth: 2,
                fill: false,
                backgroundColor: "rgba(255, 99, 132, 0.2)",
            },
            {
                label: "Conversions",
                data: conversions,
                borderWidth: 2,
                fill: false,
                backgroundColor: "rgba(75, 192, 192, 0.2)",
            },
        ],
    };
    return (
        <Line data={data} />

    );
}

export default LineChart;
