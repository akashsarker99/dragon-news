import Link from 'next/link';
import React from 'react';

const NewsCard = ({n}) => {

    return (
        <div className='border p-3.5'>
            <h2>{n.title}</h2>
           <Link href={`/news/${n._id}`}> <button className='btn'>Show Details</button></Link>
        </div>
    );
};

export default NewsCard;