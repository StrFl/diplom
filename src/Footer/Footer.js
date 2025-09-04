import './Footer.css';

import { Link } from 'react-router-dom';

import gover from "./gover.png";
import gosuslugi from "./gosuslugi.png";
import openGover from "./openGover.png";

function Footer() {
  return (
    <div className='footer'>
      <div className='row'>

          <div className='footer-title'>
            ФНС России
        </div>
        
        <div className='footer-links'>
            <Link to='/contacts' className='footer-link'><div>Контакты</div></Link>   
            <Link to='/about' className='footer-link'><div>О ФНС России</div></Link>   
            <Link to='/docs' className='footer-link'><div>Документы</div></Link>   
        </div>
        <div className='footer-logos'>
          <Link to='http://government.ru/' className='footer-link'>
            <img src={gover} className='footer-img' alt=''></img> 
            </Link>   
          <Link to='http://www.gosuslugi.ru/' className='footer-link'>
            <img src={gosuslugi} className='footer-img' alt=''></img> 
            </Link>   
          <Link to='https://www.nalog.gov.ru/rn77/about_fts/og/' className='footer-link'>
            <img src={openGover} className='footer-img' alt=''></img> 
            </Link>   
        </div>


      </div>



      
    </div>

);
}

export default Footer;