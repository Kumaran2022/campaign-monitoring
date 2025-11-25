

'use client'
import React, { useEffect, useState } from 'react';
import { getMethod } from '../utills/helper';
import Loader from '../components/Loader';

const Page = () => {
    const [campaigns, setcampaigns] = useState<any>([]);
    const [campareIndexes, setcampareIndexes] = useState<any[]>([0, 1]);
    const [compareValues, setcompareValues] = useState<any>({});
    const [filtered, setFiltered] = useState<any>({});
    const [open, setOpen] = useState<any>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [query, setQuery] = useState("");
    // const options = ["sdsdsd"]



    const onSelect = (campaignId: any, index: number, compare: number) => {
        setOpen(null);
        getCampaignDetails(campaignId, index);
        campareIndexes[index] = compare;
        setcampareIndexes([...campareIndexes])
    }

    useEffect(() => {
        getCampaigns()
    }, [])

    const getCampaigns = async () => {
        setIsLoading(true);
        const response = await getMethod('/campaigns');
        if (response?.error) alert(response?.message)
        setIsLoading(false);
        if (response?.error) {
            alert(response?.message);
        }
        setcampaigns(response?.campaigns)
        // getFiltered()
        if (!response?.campaigns) return
        getCampaignDetails(response?.campaigns?.[0]?.id, 0)
    }

    const getCampaignDetails = async (campaignId: number, index: number) => {
        setIsLoading(true);
        const response1 = await getMethod('/campaigns/' + campaignId);
        const insights1 = await getMethod('/campaigns/' + campaignId + "/insights");
        if (response1?.error || insights1?.error) alert(response1?.message || insights1?.message)
        setIsLoading(false);
        setcompareValues({
            ...compareValues,
            [index]: { ...response1?.campaign, ...insights1?.insights },
        })
    }

    const addColumn = () => {
        setcampareIndexes([...campareIndexes, campareIndexes.length])
    }

    useEffect(() => {
        getFiltered()
    }, [query, campaigns])

    const getFiltered = () => {
        if (!query) setFiltered([...campaigns]);
        else {
            let filteredCampaigns = campaigns?.filter((item: any) =>
                item?.name?.toLowerCase().includes(query.toLowerCase()));
            setFiltered([...filteredCampaigns]);
        }
    }

    const removeColumn = (compareIndex: number) => {
        campareIndexes.splice(compareIndex, 1);
        setcampareIndexes([...campareIndexes])
    }
    return (
        <>
            <Loader enable={isLoading} />
            <div className='bg-[#E9EEF1] p-10'>
                <div className='flex w-full overflow-auto'>
                    {campaigns?.length > 1 && campareIndexes.map((compare: any, compareIndex: number) => (
                        <div key={compareIndex} className='flex-[0_0_300px]'>
                            <div className='flex'>
                                <div className="relative flex-1">
                                    {/* Main Button */}
                                    <button
                                        onClick={() => setOpen(compareIndex)}
                                        className="w-full border p-2 rounded-md bg-white text-left"
                                    >
                                        {compareValues?.[compare]?.name ? compareValues[compare]?.name : " Select Campaign"}
                                    </button>
                                    {compareIndex == open && (
                                        <div className="absolute w-full mt-2 bg-white rounded-md shadow-md border z-50 p-2">

                                            {/* Search Box */}
                                            <input
                                                type="text"
                                                value={query}
                                                onChange={(e) => setQuery(e.target.value)}
                                                className="w-full p-2 mb-2 border rounded"
                                                placeholder="Search..."
                                            />

                                            {/* Dropdown Items */}
                                            <ul className="max-h-40 overflow-y-auto">
                                                {filtered.length ? (
                                                    filtered.map((item: any) => (
                                                        <li
                                                            key={item.id}
                                                            onClick={() => {
                                                                onSelect(item.id, compareIndex, compare);
                                                            }}
                                                            className="p-2 hover:bg-blue-100 cursor-pointer rounded"
                                                        >
                                                            {item.name}
                                                        </li>
                                                    ))
                                                ) : (
                                                    <li className="p-2 text-gray-500">No results</li>
                                                )}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                                {campareIndexes?.length > 1 && <div className='px-2 flex-[0_0_50px]'>
                                    <button className='transparent-button' onClick={() => removeColumn(compareIndex)}>-</button>
                                </div>}
                            </div>

                            <CompareCard value={compareValues[compare]} position={compareIndex} />

                        </div>
                    ))}
                    {campareIndexes?.length < 5 && <div className='px-2'>
                        <button className='transparent-button' onClick={addColumn}>+</button>
                    </div>}
                </div>

            </div>

        </>

    );
}

export default Page;



const CompareCard = ({ value, position }: any) => {


    return (
        // border border-[#ddd]
        <>


            <div className=' flex-[0_0_25%] rounded'>
                {/* {value.toStrigify()} */}
                <div className='p-2 border-b border-r border-[#ddd] bg-[#acc9da]'>
                    <span className='border p-1 text-[10px] mb-1 w-auto rounded px-2'>{value?.status ?? '--'}</span>
                    <p>{value?.name ?? '--'}</p>
                    <p>{value?.id ?? '--'}</p>
                </div>

                <div className='bg-[#e9eef1] h-[30px] flex items-center px-2 text-[#343b3f] text-[14px] font-medium'>
                    {position == 0 && <p>Budget Info</p>}
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-[#000] text-[16px]`}>
                        {value?.impressions ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">Budget</p>
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-[#000] text-[16px]`}>
                        {value?.daily_budget ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">Daily Budget</p>
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-[#000] text-[16px]`}>
                        {value?.spend ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">Spend</p>
                </div>
                <div className='bg-[#e9eef1] h-[30px] flex items-center px-2 text-[#343b3f] text-[14px] font-medium'>
                    {position == 0 && <p>Performance Metrics</p>}
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-[#000] text-[16px]`}>
                        {value?.impressions ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">Impressions</p>
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-[#000] text-[16px]`}>
                        {value?.clicks ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">Clicks</p>
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-[#000] text-[16px]`}>
                        {value?.conversions ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">conversions</p>
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-[#000] text-[16px]`}>
                        {value?.ctr ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">CTR</p>
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-[#000] text-[16px]`}>
                        {value?.cpc ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">CPC</p>
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-[#000] text-[16px]`}>
                        {value?.conversion_rate ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">Convertion Rate</p>
                </div>
            </div>
        </>


    )
}