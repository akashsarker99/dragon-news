import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const getNewsDetailsById = async (news_id) =>{
  const res = await fetch(`https://openapi.programming-hero.com/api/news/${news_id}`);
  const data = await res.json();
  return data.data[0];
}

const NewsDetailsPage = async ({params}) => {
    const {newsid} = await params; 

    const news = await getNewsDetailsById(newsid);
    console.log(news)
    return (
        <div className='container mx-auto'>
            <Image src={news.image_url} width={500} height={400} alt='photo' ></Image>
           <h2>{news.title}</h2>

           <Link href={`/category/${news.category_id}`}><button className='btn'>See other news</button></Link>
        </div>
    );
};

export default NewsDetailsPage;