



import React from 'react';
import { getMethod } from '../utills/helper';



const Page = async () => {

    const campaigns = await getMethod('/campaigns');
    console.log(campaigns);

    return (
        <div className='flex gap-[20px] p-[20px] flex-wrap'>
            {campaigns?.campaigns?.map((campaign: any, campaignIndex: any) => (
                <div key={campaignIndex} className="bg-[#F6F6F6] rounded-lg min-h-[100px] flex-[0_0_calc(50%_-_10px)] p-4 border border-[#E6E6E6]">
                    <p className="text-[#000] font-medium my-2">{campaign?.name}</p>
                    <div className="d-flex justify-between mb-2">
                        <div className="flex-[0_0_calc(33.33%_-_20px)]">
                            <div className="text-[13px] mb-1">
                                <span className="text-[#727272]">Budget : </span> {campaign?.budget ?? '-----'}
                            </div>
                            <div className="text-[13px] mb-1">
                                <span className="text-[#727272]">Daily Budget: :  </span> {campaign?.daily_budget ?? '-----'}
                            </div>
                            <p className="text-[12px] w-[60%] line-clamp-1">{campaign?.address}</p>

                        </div>


                    </div>
                </div>

                // <div key={campaignIndex}>
                //     <p>{campaign.name}</p>
                // </div>
            ))}
        </div>
    );
}

export default Page;
