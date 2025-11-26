



'use client'

import Link from 'next/link';
import React from 'react';
import { usePathname } from 'next/navigation';
const Sidemenu = () => {
    const pathname = usePathname();
    return (
        <div className='text-white  transition-all pb-10  duration-500 bg-[#0C0E28] h-screen overflow-auto no-scrollbar scroll-smooth 
        w-[220px] flex-[0_0_220px]'>
            <div className='bg-[#0C0E28] flex text-center justify-center  h-[60px] flex-col  border-b border-[#646786] mx-2'>
                <div className='text-[#0873CD] text-[14px] font-semibold'>Campaign Monitoring</div>
            </div>
            <Link href={'/'} className={`sideParentImage p-2.5 flex items-center 
            justify-between hover:bg-[#0873CD]  rounded-l-xl cursor-pointer ${pathname == '/' && 'bg-[#0873CD]'}`}>
                Dashboard
            </Link>
            <Link href={'/campaigns'} className={`sideParentImage p-2.5 flex items-center justify-between hover:bg-[#0873CD]
                  rounded-l-xl cursor-pointer ${pathname.startsWith('/campaigns') && 'bg-[#0873CD]'}`}>
                Campaigns
            </Link>
            <Link href={'/compare-campaign'} className={`sideParentImage p-2.5 flex items-center 
            justify-between hover:bg-[#0873CD]  rounded-l-xl cursor-pointer ${pathname == '/compare-campaign' && 'bg-[#0873CD]'}`}>
                Compare Campaigns
            </Link>
        </div>
    );
}

export default Sidemenu;
