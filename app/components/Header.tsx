

import React from 'react';

const Header = () => {
  return (
    <div className='h-[60px]  border-b border-[#ddd] flex items-center justify-between header font-semibold sticky top-0 bg-[white] z-100 px-4 shadow'>
      <div className="relative">
        <span className="border p-1 rounded-lg bg-[#e9eef1]  ml-auto">
          <input
            type="text"
            placeholder="Search"
            className="py-2 px-1 font-medium"
          />
        </span>
      </div>
      <button>

        <div
          className="min-h-[38px] min-w-[100px] bg-[#e9eef1] rounded-full flex items-center 
                    justify-between cursor-pointer pl-1 pr-3 py-1 gap-3 max-w-[250px] line-clamp-1"
        >

          <div
            className={`rounded-full flex items-center justify-center overflow-hidden bg-blue-200`}
            style={{ width: 30, height: 30 }}
          >
            <p className={`text-sm font-medium text-center whitespace-nowrap`}>
              PK
            </p>
          </div>

          <p className="p-medium truncate"> Premkumar </p>
        </div>
      </button>
    </div>
  );
}

export default Header;
