
// 'use client'


import Image from "next/image";
import { getMethod } from "./utills/helper";
import KpiCharts from "./components/kpiCharts";
import Link from "next/link";
import LineChart from "./components/LineChart";
import BarChart from "./components/BarChart";
import ChartGraph from "./components/ChartGraph";
// import { useEffect, useRef, useState } from "react";

export default async function Home() {



  const statusList = [
    { label: "Total Campaigns", key: "total_campaigns" },
    { label: "Active", key: "active_campaigns" },
    { label: "Paused", key: "paused_campaigns" },
    { label: "Completed", key: "completed_campaigns" },
  ]

  const generalInfo = [
    { label: "Impressions", key: "total_impressions" },
    { label: "Clicks", key: "total_clicks" },
    { label: "Conversions", key: "total_conversions" },
    { label: "Spend", key: "total_spend" },
  ]

  // const pathRef = useRef<any>(null);
  // const [pathLength, setPathLength] = useState(0);
  // const [insights, setInsights] = useState<any>(null);

  // useEffect(() => {
  //   getTe()
  //   if (pathRef.current) {
  //     const length = pathRef.current.getTotalLength();
  //     setPathLength(length);
  //     console.log(length, "lengthlength");

  //   }
  // }, []);

  // useEffect(() => {
  //   getTe()
  // }, [])

  // const getTe = async () => {
  //   const insights = await getMethod('/campaigns/insights');
  //   setInsights(insights)
  //   // console.log(insights);
  // }
  const insights = await getMethod('/campaigns/insights');
  console.log(insights);

  // const ConversionRate = (insights?.insights?.total_conversions / insights?.insights?.total_clicks) * 100;
  // const CTR = (insights?.insights?.total_clicks / insights?.insights?.total_impressions) * 100
  return (
    <div className="bg-[#E9EEF1] p-4">
      <div className=" flex items-center gap-4 rounded-xl">
        {statusList.map((status) => (
          <div key={status.label} className="flex-[0_0_calc(24%-0px)] p-3 hover:-translate-y-[2px] hover:transition 
          duration-700 ease-out rounded-xl overflow-hidden shadow bg-[#fff] relative cursor-pointer">
            <p>{status.label}</p>
            <p>{insights?.insights?.[status.key]}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between py-2 mt-3">
        <div></div>
        <Link href="compare-campaign">
          <p className="secondary-button">Compare Campaign</p>
        </Link>

      </div>
      {/* <div className="grid grid-cols-12 p-2">
        <div className=' col-span-11 gap-2 mt-2'> */}
      <div className={'grid grid-cols-4 my-4 border border-[#ddd] rounded p-2 bg-white'}>
        {generalInfo.map((info: any) => (<div key={info.label} className={`my-1`}>
          <p className="text-[#8B8B8B] text-[12px]">{info?.label}</p>
          <p className={`text-[#000] text-[18px]`}>
            {insights?.insights?.[info?.key]}
          </p>
        </div>))}
      </div>
      {/* </div>
      </div> */}
      <div className="flex gap-2 justify-between">
        <div className="flex-[0_0_50%]">
          <LineChart impressions={insights?.insights?.total_impressions} clicks={insights?.insights?.total_clicks}
            conversions={insights?.insights?.total_conversions} />
        </div>
        {/* <div className="flex-[0_0_30%]">
          <ChartGraph />
        </div> */}
        <div className="flex-1">
          <BarChart labels={["Impressions", "Clicks", "Conversions"]} values={[insights?.insights?.total_impressions,
          insights?.insights?.total_clicks, insights?.insights?.total_conversions]} />
        </div>
      </div>

      <div className="flex gap-2 justify-between">
        <div className="bg-white shadow p-4 flex-[0_0_calc(33.33%_-_10px)] rounded"><KpiCharts percent={insights?.insights?.avg_conversion_rate} text={"Convertion Rate"} /></div>
        <div className="bg-white shadow p-4 flex-[0_0_calc(33.33%_-_10px)] rounded"><KpiCharts percent={insights?.insights?.avg_ctr} text={"CTR(Click-Through Rate)"} /></div>
        <div className="bg-white shadow p-4 flex-[0_0_calc(33.33%_-_10px)] rounded"><KpiCharts percent={insights?.insights?.avg_cpc} text={"CPC(Cost Per Click)"} /></div>
      </div>


      {/* <div className="relative flex flex-col items-center">
        <div className="relative w-64 h-40 mt-4">
          <svg viewBox="0 0 100 50" className="w-full h-full ">
            <path
              d="M 10 45 A 40 40 0 0 1 90 45"
              fill="none"
              stroke="#ECF2FB"
              strokeWidth="14" 
            />
            <path
              d="M 10 45 A 40 40 0 0 1 90 45"
              fill="none"
              stroke="#4E7FD7"
              strokeWidth="14" // Wider stroke
              strokeDasharray={6}
              strokeLinecap="butt"
              style={{
                transition: "stroke-dasharray 1s ease-out", // Smooth animation
              }}
            />
          </svg>
        </div>
        <p className="text-center text-sm font-medium text-gray-600 mt-4">
          Your Overall Performance is{" "}
          <span className="text-blue-500">{1}%</span>
        </p>
      </div> */}

    </div>
  );
}
