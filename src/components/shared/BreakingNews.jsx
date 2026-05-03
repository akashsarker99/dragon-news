import React from 'react';
import Marquee from 'react-fast-marquee';

const BreakingNews = () => {
    return (
        <div className='flex justify-between gap-4 items-center bg-gray-200 p-3 container mx-auto'>
            <button className='btn bg-pink-700 text-white'>Latest News</button>
            <Marquee pauseOnHover={true}>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odio sint tempore minima. Magnam minus itaque ab velit cum, voluptatum voluptate tempora ad eveniet aut dolorem veritatis rem obcaecati similique nihil?
            </Marquee>
        </div>
    );
};

export default BreakingNews;