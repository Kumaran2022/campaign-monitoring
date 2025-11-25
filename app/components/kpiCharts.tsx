




import React from 'react';


interface KpiChartsInterdace {
    percent: number,
    text: string
}
const KpiCharts = ({ percent, text }: KpiChartsInterdace) => {
    const pathLength = 125.68138885498047;
    return (
        <div className="relative flex flex-col items-center">
            <div className="relative w-64 h-40 mt-4">
                <svg viewBox="0 0 100 50" className="w-full h-full">

                    {/* Background Arc */}
                    <path
                        d="M 10 45 A 40 40 0 0 1 90 45"
                        fill="none"
                        stroke="#ECF2FB"
                        strokeWidth="14"
                    />

                    {/* Progress Arc */}
                    <path
                        // ref={pathRef}
                        d="M 10 45 A 40 40 0 0 1 90 45"
                        fill="none"
                        stroke="#4E7FD7"
                        strokeWidth="14"
                        strokeLinecap="round"
                        strokeDasharray={pathLength}
                        strokeDashoffset={pathLength - (pathLength * percent) / 100}
                        style={{
                            transition: "stroke-dashoffset 0.8s ease-out",
                        }}
                    />
                </svg>
            </div>
            <p className="text-center text-sm font-medium text-gray-600 mt-4">
                {text}{" "}
                <span className="text-blue-500">{percent}%</span>
            </p>
        </div>
    );
}

export default KpiCharts;
