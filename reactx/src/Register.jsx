import { useState } from 'react';
import { Link } from 'react-router-dom';
import './App.css';

function Register() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setResponse('');

        // Проверка совпадения паролей
        if (formData.password !== formData.confirmPassword) {
            setResponse('Ошибка: Пароли не совпадают');
            return;
        }

        setLoading(true);

        try {
            const res = await fetch('http://localhost:8080/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                const message = await res.text();
                setResponse(message);
                setFormData({
                    email: '',
                    password: '',
                    confirmPassword: ''
                });
            } else {
                throw new Error('Ошибка сервера');
            }
        } catch (error) {
            setResponse('Ошибка: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app-container">
            <div className="form-card">
                <h1 className="form-title">Регистрация</h1>
                <form onSubmit={handleSubmit} className="form">
                    <div className="input-group">
                        <label htmlFor="email" className="label">Логин</label>
                        <input
                            type="text"
                            id="email"
                            name="email"
                            value={formData.login}
                            onChange={handleChange}
                            required
                            className="input"
                            disabled={loading}
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password" className="label">Пароль</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="input"
                            disabled={loading}
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="confirmPassword" className="label">Подтверждение пароля</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            className="input"
                            disabled={loading}
                        />
                        {formData.password !== formData.confirmPassword && formData.confirmPassword && (
                            <p className="error">Пароли не совпадают</p>
                        )}

                    </div>
                    <button type="submit" className={`submit-btn ${loading ? 'disabled' : ''}`} disabled={loading}>
                        {loading ? 'Регистрация...' : 'Зарегистрироваться'}
                    </button>
                    {response && (
                        <div className={`response ${response.includes('Ошибка') ? 'error' : 'success'}`}>
                            {response}
                        </div>
                    )}
                </form>
                <p className="register-link">
                    Уже есть аккаунт? <Link to="/">Вход</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
