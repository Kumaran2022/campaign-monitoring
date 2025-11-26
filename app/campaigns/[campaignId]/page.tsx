

"use client"
import React, { useEffect, useState } from 'react';
import Image from "next/image";
import { getMethod } from '@/app/utills/helper';
import KpiCharts from '@/app/components/kpiCharts';
import Link from "next/link";
import LineChart from '@/app/components/LineChart';
import BarChart from '@/app/components/BarChart';
import { useParams } from 'next/navigation'
import ChartGraph from '@/app/components/ChartGraph';
import Loader from '@/app/components/Loader';


const Page = () => {
    const params: any = useParams();
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const [insights, setInsights] = useState<any>(null);

    const campaignId = params?.campaignId || null;

    const generalInfo = [
        { label: "Impressions", key: "impressions" },
        { label: "Clicks", key: "clicks" },
        { label: "Conversions", key: "conversions" },
        { label: "Spend", key: "spend" },
    ]

    useEffect(() => {
        getCampaignDetails()
    }, [])

    const getCampaignDetails = async () => {
        setIsLoading(true);
        const response = await getMethod(`/campaigns/${campaignId}/insights`);
        const response2 = await getMethod(`/campaigns/${campaignId}`);
        setIsLoading(false);
        if (response?.error || response2?.error) {
            alert(response?.message || response2?.message);
        }
        setInsights({ ...response?.insights, ...response2?.campaign });
    }

    return (
        <>
            <Loader enable={isLoading} />

            <div className="bg-[#E9EEF1] p-4 min-h-[calc(100vh-60px)]">

                <div className="flex items-center justify-between py-2">

                    <div className='flex gap-2 items-center'>
                        <Link href="/campaigns" className='text-[14px] font-medium text-[#0873CD]'>Campaigns</Link>
                        <div> {'>'} </div>
                        <p className='text-[14px] font-medium'>{insights?.name}</p>
                    </div>
                    <Link href="/compare-campaign">
                        <p className="secondary-button">Compare Campaign</p>
                    </Link>

                </div>
                {/* <div className="grid grid-cols-12 p-2">
        <div className=' col-span-11 gap-2 mt-2'> */}
                <div className={'grid grid-cols-4 my-4 border border-[#ddd] rounded p-2 bg-white'}>
                    {generalInfo.map((info: any) => (<div key={info.label} className={`my-1`}>
                        <p className="text-[#8B8B8B] text-[12px]">{info?.label}</p>
                        <p className={`text-[#000] text-[18px]`}>
                            {insights?.[info?.key]}
                        </p>
                    </div>))}
                </div>
                <div className="flex gap-2 justify-between mb-4 h-[300px]">
                    {insights && <div className="flex-[0_0_40%] bg-white p-2 rounded text-center">
                        {/* <div className="flex-[0_0_30%]"> */}
                        <ChartGraph budget={insights?.budget} spend={insights?.spend} />
                        {/* </div> */}
                        {/* <LineChart impressions={insights?.impressions} clicks={insights?.clicks}
                        conversions={insights?.conversions} /> */}
                    </div>}

                    {insights && <div className="flex-1  bg-white p-2 rounded">
                        <BarChart labels={["Impressions", "Clicks", "Conversions"]} values={[insights?.impressions,
                        insights?.clicks, insights?.conversions]} />
                    </div>}
                </div>

                {insights && <div className="flex gap-2 justify-between">
                    <div className="bg-white shadow p-4 flex-[0_0_calc(33.33%_-_10px)] rounded"><KpiCharts percent={insights?.conversion_rate} text={"Convertion Rate"} /></div>
                    <div className="bg-white shadow p-4 flex-[0_0_calc(33.33%_-_10px)] rounded"><KpiCharts percent={insights?.ctr} text={"CTR(Click-Through Rate)"} /></div>
                    <div className="bg-white shadow p-4 flex-[0_0_calc(33.33%_-_10px)] rounded"><KpiCharts percent={insights?.cpc} text={"CPC(Cost Per Click)"} /></div>
                </div>}


            </div>
        </>

    );
}
export default Page;
