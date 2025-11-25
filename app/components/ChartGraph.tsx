


"use client"
import React from 'react';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);
const ChartGraph = () => {
    const data = {
        labels: ["Spend", "Remaining"],
        datasets: [
            {
                data: [500, 1000 - 500],
                backgroundColor: [
                    "rgba(255, 99, 132, 0.8)", // Spend
                    "rgba(201, 203, 207, 0.5)" // Remaining
                ],
                // data: [spend, budget - spend],
            },
        ],
    };

    return <Doughnut data={data} />;
}

export default ChartGraph;
