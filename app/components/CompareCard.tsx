import BarChart from "./BarChart"




const CompareCard = ({ value, position }: any) => {
    return (
        // border border-[#ddd]
        <>
            <div className=' flex-[0_0_25%] rounded'>
                {/* {value.toStrigify()} */}
                <div className='p-2 border-b border-r border-[#ddd] bg-[#acc9da]'>
                    <span className='border p-1 text-[10px] mb-2 w-auto rounded px-2'>{value?.status ?? '--'}</span>
                    <p>{value?.name ?? '--'}</p>
                    <p>{value?.id ?? '--'}</p>
                </div>
                <div className="flex-1  bg-[#eee] p-2 rounded">
                    <BarChart labels={["Impressions", "Clicks", "Conversions"]} values={[value?.impressions,
                    value?.clicks, value?.conversions]} />
                </div>
                <div className='bg-[#e9eef1] h-[30px] flex items-center px-2 text-[#343b3f] text-[14px] font-medium'>
                    {position == 0 && <p>Performance Metrics</p>}
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-black text-[16px]`}>
                        {value?.impressions ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">Impressions</p>
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-black text-[16px]`}>
                        {value?.clicks ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">Clicks</p>
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-black text-[16px]`}>
                        {value?.conversions ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">conversions</p>
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-black text-[16px]`}>
                        {value?.ctr ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">CTR</p>
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-black text-[16px]`}>
                        {value?.cpc ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">CPC</p>
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-black text-[16px]`}>
                        {value?.conversion_rate ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">Convertion Rate</p>
                </div>
                <div className='bg-[#e9eef1] h-[30px] flex items-center px-2 text-[#343b3f] text-[14px] font-medium'>
                    {position == 0 && <p>Budget Info</p>}
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-black text-[16px]`}>
                        {value?.impressions ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">Budget</p>
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-black text-[16px]`}>
                        {value?.daily_budget ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">Daily Budget</p>
                </div>
                <div className='px-2 py-1 border-b border-r border-[#ddd] bg-[#eeeeee]'>
                    <p className={`text-black text-[16px]`}>
                        {value?.spend ?? '--'}
                    </p>
                    <p className="text-[#8B8B8B] text-[10px]">Spend</p>
                </div>
            </div>
        </>
    )
}

export default CompareCard