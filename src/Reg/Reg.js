import './Reg.css';
import logo from './logo.png';
import { Link, useNavigate  } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';

function Reg() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const navigate = useNavigate()

    const handleRegister = async () => {
        try {
            const response = await axios.post('http://199.83.103.203:8001/api/register/', {
                username: email,
                password: password,
                email: "test@test.com"
            });
            setSuccess('Регистрация успешна!');
            setError('');
            navigate('/lk');
        } catch (error) {
            setError('Ошибка регистрации');
            setSuccess('');
        }
    };

    return (

<div className="main-auth">
            <div className='auth-img-container'>
                <Link to='/'>
                <img src={logo} className='auth-logo' alt=""></img>
                </Link>
            </div>

            <section>
                <div className='auth-container'>
                    <div className='auth-con-title'>
                        Регистрация аккаунта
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
                        <button className='auth-btn' onClick={handleRegister}>
                            Создать аккаунт
                        </button>
                    </div>
                    {error && <div className="auth-error">{error}</div>}
                    {success && <div className="auth-success">{success}</div>}

                    <div className='auth-line row'>
                        <div className='reg-line-1'></div>
                        <div className='reg-line-text'>или войти в существующий</div>
                        <div className='reg-line-1'></div>
                    </div>

                    <div className='auth-reg-btn'>
                        <Link to='/auth'>
                        <button className='reg-btn'>
                            Вход
                        </button>
                        </Link>
                    </div>
                </div>
            </section>
    
        </div>
);
}

export default Reg;