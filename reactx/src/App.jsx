import { Link } from 'react-router-dom';
import './App.css';

function App() {
    return (
        <div className="app-container">
            <div className="image-card">
                <h1 className="form-title">Добро пожаловать!</h1>

                <div className="image-gallery">
                    <img
                        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
                        alt="Программирование"
                        className="gallery-img"
                    />
                    <img
                        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
                        alt="Команда"
                        className="gallery-img"
                    />
                    <img
                        src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
                        alt="Мотивация"
                        className="gallery-img"
                    />
                </div>

                <p className="welcome-text">
                    Это демонстрационная страница приложения. <br />

                </p>
            </div>
        </div>
    );
}

export default App;
