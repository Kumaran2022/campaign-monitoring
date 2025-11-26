



import React from 'react';
import { getMethod } from '../utills/helper';
import Link from 'next/link';



const Page = async () => {

    const campaigns = await getMethod('/campaigns');

    return (
        <>
            <div className="flex items-center justify-between pt-4 px-[20px]">
                <div>
                    <p className='text-[18px] font-medium'>Campaigns</p>
                </div>
                <div>
                    <Link href="/compare-campaign">
                        <p className="secondary-button">Compare Campaign</p>
                    </Link>
                </div>
            </div>
            <div className='flex gap-5 p-5 flex-wrap'>
                {campaigns?.campaigns?.map((campaign: any, campaignIndex: any) => (
                    <div key={campaignIndex} className="bg-[#F6F6F6] rounded-lg min-h-[100px] flex-[0_0_calc(50%-10px)] 
                flex justify-between p-4 border border-[#E6E6E6]">
                        <div>
                            <p className="text-black font-medium mb-2">{campaign?.name}</p>
                            <div className="flex justify-between mb-2">
                                {/* className="flex-[0_0_calc(33.33%_-_20px)]" */}
                                <div >
                                    <div className="text-[13px] mb-1">
                                        <span className="text-[#727272]">Budget : </span> {campaign?.budget ?? '-----'}
                                    </div>
                                    <div className="text-[13px] mb-1">
                                        <span className="text-[#727272]">Daily Budget: :  </span> {campaign?.daily_budget ?? '-----'}
                                    </div>
                                    {/* <p className="text-[12px] w-[60%] line-clamp-1">{campaign?.address}</p> */}

                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col justify-between h-full'>
                            <div className='text-end text-[13px]'>
                                <span className="text-[#727272]">status: </span> {campaign?.status ?? '-----'}
                                {/* <p className='text-end px-2 text-[14px] w-auto'>status: {campaign?.status}</p> */}
                            </div>
                            <div>
                                <Link href={`/campaigns/${campaign?.id}`} className='primary-button'>View Details</Link>
                            </div>
                        </div>
                    </div>
                    // <div key={campaignIndex}>
                    //     <p>{campaign.name}</p>
                    // </div>
                ))}
            </div>
        </>

    );
}

export default Page;
