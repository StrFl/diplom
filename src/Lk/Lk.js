import './Lk.css';
import Footer from '../Footer/Footer';
import { Link } from 'react-router-dom';
import logo from './logo.png';
import lupa from './lupa.png';
import { useState } from 'react';

function Lk() {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    var url = "http://suggestions.dadata.ru/suggestions/api/4_1/rs/findById/party";
    var token = "463d7b72fbe13c02791766b8a5207858732b335e"; 
    var query = search;

    var options = {
        method: "POST",
        mode: "cors",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "Authorization": "Token " + token 
        },
        body: JSON.stringify({query: query})
}

fetch(url, options)
.then(response => response.json())
.then(data => {
    setResults(data.suggestions[0]); 
})
.catch(error => {
    console.error('Ошибка при получении данных:', error);
});
  };
    return (
        <div className="main">
        <div className='row'>
          <Link to="/" className=''>
            <img src={logo} className='logo' alt=''></img>
          </Link>
        <div className='nav'>
          <Link to="/about" className='nav-item'>О ФНС России</Link>
          <Link to="/docs" className='nav-item'>Документы</Link>
          <Link to="/contacts" className='nav-item'>Контакты</Link>
          <Link to="/" className='nav-item nav-item-lk'>Выход</Link>
        </div>
      </div>  
        <div className='row'>

          <div>
            <div className='lk-title'>
              Личный кабинет
              </div>
                    <div className='lk-main'>
                        <div className='lk-input-label'>
                            <div className='lk-input-label-text'>Введите ИНН для поиска</div>
                            <div className='row'>
                              <input
                                  className='lk-input'
                                  value={search}
                                  onChange={(e) => setSearch(e.target.value)}
                              ></input>
                                <img src={lupa} className='lupa' onClick={handleSearch} alt=''></img>
                            </div>
                        </div>

   

                    </div>
                    <div className='lk-otvet-container'>

                        <div className='lk-otvet'>
                          
             {results ? (
                <div>
                    
                    {results.data && (
                        <>
                        <div className='lk-otvet-text'>
                                Наименование организации: {results.value}<br/>
                                КПП: {results.data.kpp}<br/>
                                ИНН: {results.data.inn}<br/>
                                ОГРН: {results.data.ogrn}<br/>
                                ОКПО: {results.data.okpo}<br/>
                                Филиалов: {results.data.branch_count}<br/>
                            </div>
                            
                            {results.data.management && (
                                <>
                                    <div className='lk-otvet-text'>
                                        Руководитель: {results.data.management.name}
                                    </div>
                                    <div className='lk-otvet-text'>
                                        Должность: {results.data.management.post}
                                    </div>
                                </>
                            )}
                            
                        {results.data.address && (
                             <div className='lk-otvet-text'>
                             Адрес: {results.data.address.unrestricted_value}
                              </div>
                            )}

                        </>
                    )}
                </div>
            ) : (
                <div className='lk-otvet-text'>Данные не найдены</div>
            )}     
                                  
                                              
                        
                        </div>
                    </div>
          </div>
          

          
           </div>
        <Footer />
         </div>
);
}

export default Lk;