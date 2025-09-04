import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import './NewsDetail.css';
import loading from './loading.gif';

const NewsDetail = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    async function fetchArticle() {
      try {
        const response = await axios.get(`http://199.83.103.203:8001/api/news/${slug}/`);
        setArticle(response.data);
      } catch (error) {
        console.error('Error fetching article:', error);
      }
    }

    fetchArticle();
  }, [slug]);

  if (!article) {
    return <div className="main">
     <Header />
      <img
        src={loading}
        alt=''
        className='loading'
      ></img>
    </div>;
  }
  const formatContent = (content) => {
    return content.split('\n').map(paragraph => `<p>${paragraph}</p>`).join('');
  };
  return (
    <div className="main">
     <Header />

      
     <div className='row'>

      <div>
        <div className='news-title-inside'>
        {article.title}
          </div>
          <div
            className="news-text"
            dangerouslySetInnerHTML={{ __html: formatContent(article.content) }}
          >
            </div>
        </div>
          <div className='news-img-container'>
            <img src={"http://199.83.103.203:8001/api/news/" + article.slug + "/download/"} className='news-img' alt={loading}></img>
          </div>
          </div>

      

      <Footer />
    </div>
  );
};

export default NewsDetail;
