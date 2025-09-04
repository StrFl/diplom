import './Contacts.css';
import Footer from '../Footer/Footer';
import Header from '../Header/Header';

import address from './address.png';
import contact from './contact.png';
import visit from './visit.png';
import faks from './faks.png';
import expedition from './expedition.png';

function Contacts() {
    return (
        <div className="main">
        <Header />             
          <div className='cont-title'>
            Контакты
        </div>
        <section>      
            <div className='col'>
              <div>
               <div className='row cont-gap'>     
            <section>
            <div className='cont-card'>
              <img src={ address } className='cont-img' alt=''></img>
              <div className='cont-card-title'>
                АДРЕС
              </div>
              <div className='cont-line'></div>
              <div className='cont-text-title'>
                127381, г. Москва, Неглинная ул., <br/>д. 23
              </div>
            </div>
          </section>
          
            <section>
            <div className='cont-card'>
               <img src={ contact } className='cont-img contact-img' alt=''></img>
              <div className='cont-card-title'>
                КОНТАКТ-ЦЕНТР
              </div>

              <div className='cont-line'></div>
              <div className='cont-text-title'>
                8 (800) 222-22-22
                </div>
                <div className='cont-text'>
                   По данному телефону можно <br/>получить информацию справочного <br/>характера о порядке
                      проведения <br />личного приема в ФНС России, о ходе<br /> рассмотрения обращений <br />
                      поступивших в центральный аппарат <br/>ФНС России
                 </div>
            </div>
          </section>
          
            <section>
            <div className='cont-card'>
              <img src={ visit } className='cont-img' alt=''></img>
              <div className='cont-card-title'>
                ЛИЧНЫЙ ВИЗИТ
              </div>

              <div className='cont-line'></div>

              <div className='cont-text-title'>
                При личном визите следует обращаться в общественную приемную.
                    </div>
                    <div className='cont-text'>
                      При себе необходимо иметь <br />документ, удостоверяющий личность. <br />
                      Время работы:<br/>
                      пн-чт с 9:00 до 17:30<br/> пт с 9:00 до 16:15<br/> перерыв с 12:30 до 13:15
                 </div>
            </div>
          </section>
              </div>
              <div className='row cont-gap'>
              <section>
            <div className='cont-card'>
              <img src={ faks } className='cont-img' alt=''></img>
              <div className='cont-card-title'>
                ФАКС
              </div>

              <div className='cont-line'></div>

              <div className='cont-text-title'>
                +7 (495) 913-00-05
                    </div>
                    
                    <div className='cont-text'>
                    +7 (495) 913-00-06 <br/>(для обращения граждан)
                 </div>
            </div>
          </section>       <section>
            <div className='cont-card'>
              <img src={ expedition } className='cont-img' alt=''></img>
              <div className='cont-card-title'>
                ЭКСПЕДИЦИЯ
              </div>

              <div className='cont-line'></div>

              <div className='cont-text-title'>
                Корреспонденцию следует<br/> сдавать в экспедицию.
                    </div>
                    <div className='cont-text'>
                      Время работы:<br/>
                      пн-чт с 9:00 до 18:00<br/>
                      пт с 9:00 до 16:45<br/>

                      Справки о вх. корреспонденции<br/>
                      +7 (495) 913-02-37
                 </div>
            </div>
          </section>

              </div>
            
  </div>
        </div>
           </section>
        <Footer />
      </div>
    );
}

export default Contacts;
