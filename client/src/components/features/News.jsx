import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Slider from 'react-slick';

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFootballNews = async () => {
      try {
        const response = await axios.get('https://newsapi.org/v2/everything', {
          params: {
            q: 'soccer -nfl', // Search query
            sortBy: 'publishedAt', // Sort by latest
            apiKey: 'b616efa78d464d53b36e0ba877cc16a2', // Replace with your API key
          },
        });
        setNews(response.data.articles);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching news", error);
        setLoading(false);
      }
    };

    fetchFootballNews();
  }, []);

  if (loading) {
    return <p className="text-center text-lg text-white">Loading football news...</p>;
  }

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="bg-[#101010] min-h-screen px-4 py-8">
      <h2 className="text-3xl font-bold text-left mb-8 " style={{color:"#b8b8b8", fontSize:"40px"}}>Football News</h2>
      <Slider {...settings}>
        {news.map((article, index) => (
            
<div
  key={index}
  className="news-card p-4 bg-[#000000] rounded-lg shadow-md hover:shadow-lg transition-all duration-300 w-80 h-[420px] flex flex-col m-4"
  style={{
    transition: 'transform 0.3s ease-in-out',
  }}
>
  <img
    src={article.urlToImage || 'https://via.placeholder.com/150'}
    alt={article.title}
    className="w-full h-40 object-cover rounded-lg"
  />
  <div className="news-info flex-grow">
    <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">{article.title}</h3>
    <p className="text-white mb-4 text-sm line-clamp-3">{article.description}</p>
  </div>
  <a
    href={article.url}
    target="_blank"
    rel="noopener noreferrer"
    className="text-red-500 font-bold hover:underline self-start"
  >
    Read more
  </a>
</div>

        ))}
      </Slider>
    </div>
  );
};

export default News;
