import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

import Footer from '../Footer/Footer';
import Header from '../Header/Header';
import './Landing.css';
import Faq from '../faq/Faq.js';

function Landing() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    async function fetchNews() {
      try {
        const response = await axios.get('http://199.83.103.203:8001/api/news/');
        setNews(response.data);
      } catch (error) {
        console.error('Error fetching news:', error);
      }
    }
    fetchNews();
  }, []);

  
  return (
    <div className="main">
     <Header />    
      <div className='land-title --center'>
        Федеральная налоговая служба
      </div>
      <section>
        <div className='news'>
          <p className='news-title'>Новости</p>        
          <div className='row news-gap grid'>
            {/* КАРТОЧКА       */}
            {news.map(item => (
            <div
              className='news-card'
              key={item.slug}
            >
            <div className='row'>
                  <div className='news-1'>
                    <img src={"http://199.83.103.203:8001/api/news/" + item.slug + "/download/"}
                      className='news-img' alt=''></img>    
                </div>
                  <div className='news-2'>
                      <div className='news-2-title'>
                      {item.title}
                     </div>
                <Link className='news-2-btn' to={`/news/${item.slug}`}>
                  Подробнее
                </Link>
                  </div>
            </div>
            </div>
          ))}
            {/* КАРТОЧКА       */}
          </div>
        </div>
      </section>    

      <section>
        <div className='faq'>
          <p className='faq-title'>Отчеты на часто задаваемые вопросы</p>
          <Faq />
        </div>
      </section>
      <Footer />
  </div>
  );
}

export default Landing;
