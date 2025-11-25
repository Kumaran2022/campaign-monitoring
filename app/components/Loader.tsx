


import React from 'react';

interface loaderInterface {
    enable: boolean
}

const Loader = ({ enable }: loaderInterface) => {
    return (
        enable ? <div className="fixed inset-0 flex items-center justify-center bg-white/60 backdrop-blur-sm z-100">
            <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
        </div> :
            <></>
    );
}

export default Loader;
