

'use client'
import React, { useEffect, useState } from 'react';
import { getMethod } from '../utills/helper';
import Loader from '../components/Loader';
import CompareCard from '../components/CompareCard';

const Page = () => {
    const [campaigns, setcampaigns] = useState<any>([]);
    // const [campareIndexes, setcampareIndexes] = useState<any[]>([{},{}]);
    // const [compareValues, setcompareValues] = useState<any>({});
    const [compareValues, setcompareValues] = useState<any[]>([{}, {}]);

    const [filtered, setFiltered] = useState<any>({});
    const [open, setOpen] = useState<any>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [query, setQuery] = useState("");
    const onSelect = (campaignId: any, index: number) => {
        setOpen(null);
        getCampaignDetails(campaignId, index);
        // campareIndexes[index] = compare;
        // setcampareIndexes([...campareIndexes])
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
        setcampaigns(response?.campaigns || []);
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
        // setcompareValues({
        //     ...compareValues,
        //     [index]: { ...response1?.campaign, ...insights1?.insights },
        // })
        compareValues[index] = { ...response1?.campaign, ...insights1?.insights };
        setcompareValues([...compareValues])
    }

    const addColumn = () => {
        // setcampareIndexes([...campareIndexes, campareIndexes.length])
        setcompareValues([...compareValues, {}]);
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
        // campareIndexes.splice(compareIndex, 1);
        // setcampareIndexes([...campareIndexes])
        compareValues.splice(compareIndex, 1);
        setcompareValues([...compareValues])
    }
    return (
        <>
            <Loader enable={isLoading} />
            <div className='bg-[#E9EEF1] px-10 py-5 min-h-[calc(100vh-60px)]'>
                <div>
                    <p className='text-[18px] font-medium mb-2'>Compare Campaigns</p>
                </div>
                <div className='flex w-full overflow-auto'>
                    {campaigns?.length > 1 && compareValues.map((compare: any, compareIndex: number) => (
                        <div key={compareIndex} className='flex-[0_0_300px]'>
                            <div className='flex'>
                                <div className="relative flex-1">
                                    {/* Main Button */}
                                    <button
                                        onClick={() => setOpen(compareIndex)}
                                        className="w-full border p-2 rounded-md bg-white text-left text-[14px]"
                                    >
                                        {compare?.name ? compare?.name : " Select Campaign"}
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
                                                                onSelect(item.id, compareIndex);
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
                                {compareValues?.length > 1 && <div className='px-2 flex-[0_0_50px]'>
                                    <button className='transparent-button' onClick={() => removeColumn(compareIndex)}>-</button>
                                </div>}
                            </div>

                            <CompareCard value={compare} position={compareIndex} />

                        </div>
                    ))}
                    {compareValues?.length < 5 && <div className='px-2'>
                        <button className='transparent-button' onClick={addColumn}>+</button>
                    </div>}
                </div>
            </div>
        </>
    );
}

export default Page;

