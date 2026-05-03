import Link from 'next/link';
import React from 'react';

const LeftSidebar = ({categories, activeId}) => {
    return (
        <div>
             <h3 className="font-bold text-xl mb-3"> All categories</h3>
        <ul className="flex flex-col gap-4 text-center text-xl mt-2">
              {
            categories.map(category => {
              return <li className={`${activeId === category.category_id && 'bg-purple-800 text-white'} `} key={category.category_id}>
                
                <Link className='block py-3' href={`/category/${category.category_id}`}>{category.category_name}</Link></li>
            })
          }
        </ul>
        </div>
    );
};

export default LeftSidebar;