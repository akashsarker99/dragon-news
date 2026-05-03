import LeftSidebar from '@/components/hompage/news/LeftSidebar';
import NewsCard from '@/components/hompage/news/NewsCard';
import RightSidebar from '@/components/hompage/news/RightSidebar';
import React from 'react';

const getCategories = async () =>{
  const res = await fetch('https://openapi.programming-hero.com/api/news/categories');
  const data = await res.json();
  return data.data.news_category;
}
const getNewsByCategoryId = async (category_id) =>{
  const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${category_id}`);
  const data = await res.json();
  return data.data;
}


const NewsCategory = async ({params}) => {
    
    const {id} = await params;
    console.log(id)

    
  const categories = await getCategories();
  const news = await getNewsByCategoryId(id)
    return (
        <div className="grid grid-cols-4 container mx-auto gap-3.5 my-6">
        <div  className=" py-3">
         
          <LeftSidebar categories={categories} activeId={id}></LeftSidebar>
          </div>
        <div  className=" col-span-2 p-3">
         <h2 className='text-xl font-bold mb-3'>  Dragon News Home</h2>
          
         <div className="space-y-3">
           { news.length> 0? 
            news.map(n => {
              return <NewsCard key={n.id} n={n}></NewsCard>
            }) :
            <h3>No news Found</h3>
          }
         </div>
          </div>
        <div className=" py-3">
          <RightSidebar></RightSidebar>
          </div>
  </div>
    );
};

export default NewsCategory;