import './Header.css';

import { Link } from 'react-router-dom';
import logo from './logo.png';

function Header() {
  return (
  
      <div className='row'>
          <Link to="/" className=''>
          <img src={logo} className='logo' alt=''></img>
          </Link>
        <div className='nav'>
          <Link to="/about" className='nav-item'>О ФНС России</Link>
          <Link to="/docs" className='nav-item'>Документы</Link>
          <Link to="/contacts" className='nav-item'>Контакты</Link>
          <Link to="/auth" className='nav-item nav-item-lk'> Личный кабинет</Link>
        </div>
      </div>      
        );
    }
    
export default Header;
    