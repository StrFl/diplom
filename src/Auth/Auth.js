import './Auth.css';
import { Link, useNavigate  } from 'react-router-dom';
import logo from './logo.png';
import { useState } from 'react';
import axios from 'axios';

function Auth() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');


    const navigate = useNavigate()

    const handleAuth = async () => {
        try {
            const response = await axios.post('http://199.83.103.203:8001/api/login/', {
                username: email,
                password: password
            });
            setError('');
            navigate('/lk');
        } catch (error) {
            setError('Неверный логин или пароль');
        }
    };
    return (
        <div className="main-auth">
            <div className='auth-img-container'>
            <Link to='/'>
                <img src={logo} className='auth-logo' alt=''></img>
            </Link>
            </div>

            <section>
                <div className='auth-container'>
                    <div className='auth-con-title'>
                        Вход в личный кабинет
                    </div>
                    <div className='auth-con-subtitle'>
                        Введите адрес электронной почты ниже
                    </div>
                    <div className='auth-con-input'>
                    <input 
                            className='auth-input' 
                            placeholder='адрес@почта.ру'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <input 
                            type='password'
                            className='auth-pass' 
                            placeholder='пароль'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className='auth-con-btn'>
                        <button className='auth-btn'  onClick={handleAuth}>
                            Войти в личный кабинет
                        </button>
                    </div>
                    {error && <div className="auth-error">{error}</div>}

                    <div className='auth-line row'>
                        <div className='auth-line-1'></div>
                        <div className='auth-line-text'>или создать аккаунт</div>
                        <div className='auth-line-1'></div>
                    </div>

                    <div className='auth-reg-btn'>
                        <Link to='/registration'>
                        <button className='reg-btn'>
                            Регистрация
                        </button>
                        </Link>
                    </div>
                </div>
            </section>
    
        </div>
);
}

export default Auth;