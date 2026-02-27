// src/App.tsx

import { useState } from "react";
import "./App.css";

interface Apple {
    id: number;
    variety: string;
    color: string;
    taste: string;
    season: string;
    image: string;
}

function App() {
    const [selectedApple, setSelectedApple] = useState<Apple | null>(null);
    const [showFact, setShowFact] = useState(false);

    const apples: Apple[] = [
        {
            id: 1,
            variety: "Гала",
            color: "Красный с оранжевым оттенком",
            taste: "Сладкий, сочный",
            season: "Осень",
            image: "🍎"
        },
        {
            id: 2,
            variety: "Гренни Смит",
            color: "Ярко-зеленый",
            taste: "Кисло-сладкий, хрустящий",
            season: "Осень-Зима",
            image: "🍏"
        },
        {
            id: 3,
            variety: "Фуджи",
            color: "Розово-красный",
            taste: "Очень сладкий, ароматный",
            season: "Осень",
            image: "🍎"
        },
        {
            id: 4,
            variety: "Хоней Крисп",
            color: "Желтый с красным румянцем",
            taste: "Медовый, хрустящий",
            season: "Осень",
            image: "🍏"
        }
    ];

    const facts = [
        "🍎 Яблоки на 25% состоят из воздуха, поэтому они не тонут в воде!",
        "🍏 В мире существует более 7500 сортов яблок.",
        "🍎 Яблоки помогают проснуться лучше кофе благодаря природным сахарам.",
        "🍏 Самое тяжелое яблоко в мире весило почти 2 кг!",
        "🍎 Яблоки относятся к семейству Розовых, как и груши с персиками.",
        "🍏 Для производства одного литра яблочного сока нужно около 40 яблок."
    ];

    return (
        <div className="apple-page">
            <header className="apple-header">
                <h1 className="apple-title">🍎 Яблочный Рай 🍏</h1>
                <p className="apple-subtitle">Всё о самых удивительных фруктах в мире</p>
            </header>

            <section className="apple-hero">
                <div className="hero-content">
                    <h2>Знаете ли вы?</h2>
                    <p>
                        Яблоки — одни из самых древних фруктов, которые люди начали
                        культивировать. Их история насчитывает более 4000 лет!
                    </p>
                    <button
                        className="fact-button"
                        onClick={() => setShowFact(!showFact)}
                    >
                        {showFact ? "Скрыть факт" : "Ещё интересный факт"}
                    </button>
                    {showFact && (
                        <div className="fact-display">
                            {facts[Math.floor(Math.random() * facts.length)]}
                        </div>
                    )}
                </div>
                <div className="hero-image">
                    <span className="giant-apple">🍎</span>
                </div>
            </section>

            <section className="apples-grid">
                <h2 className="section-title">Популярные сорта</h2>
                <div className="grid-container">
                    {apples.map((apple) => (
                        <div
                            key={apple.id}
                            className={`apple-card ${selectedApple?.id === apple.id ? 'selected' : ''}`}
                            onClick={() => setSelectedApple(apple)}
                        >
                            <div className="apple-emoji">{apple.image}</div>
                            <h3>{apple.variety}</h3>
                            <p className="apple-color">{apple.color}</p>
                            <div className="apple-tags">
                                <span className="tag">{apple.taste.split(',')[0]}</span>
                                <span className="tag">{apple.season}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {selectedApple && (
                <section className="apple-details">
                    <h2 className="section-title">Детальная информация</h2>
                    <div className="details-card">
                        <button
                            className="close-button"
                            onClick={() => setSelectedApple(null)}
                        >
                            ×
                        </button>
                        <div className="details-content">
                            <div className="details-emoji">{selectedApple.image}</div>
                            <div className="details-info">
                                <h3>{selectedApple.variety}</h3>
                                <dl>
                                    <dt>🎨 Цвет:</dt>
                                    <dd>{selectedApple.color}</dd>
                                    <dt>👅 Вкус:</dt>
                                    <dd>{selectedApple.taste}</dd>
                                    <dt>📅 Сезон:</dt>
                                    <dd>{selectedApple.season}</dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            <section className="apple-benefits">
                <h2 className="section-title">Польза яблок</h2>
                <div className="benefits-grid">
                    <div className="benefit-card">
                        <span className="benefit-icon">💪</span>
                        <h3>Витамины</h3>
                        <p>Богаты витаминами C, A, E и группы B</p>
                    </div>
                    <div className="benefit-card">
                        <span className="benefit-icon">❤️</span>
                        <h3>Сердце</h3>
                        <p>Снижают риск сердечно-сосудистых заболеваний</p>
                    </div>
                    <div className="benefit-card">
                        <span className="benefit-icon">🏃</span>
                        <h3>Энергия</h3>
                        <p>Натуральный источник энергии без кофеина</p>
                    </div>
                    <div className="benefit-card">
                        <span className="benefit-icon">🧠</span>
                        <h3>Мозг</h3>
                        <p>Улучшают память и когнитивные функции</p>
                    </div>
                </div>
            </section>

            <section className="apple-recipes">
                <h2 className="section-title">Популярные рецепты</h2>
                <div className="recipes-grid">
                    <div className="recipe-card">
                        <span className="recipe-icon">🥧</span>
                        <h3>Шарлотка</h3>
                        <p>Классический яблочный пирог</p>
                    </div>
                    <div className="recipe-card">
                        <span className="recipe-icon">🧃</span>
                        <h3>Свежий сок</h3>
                        <p>Витаминный напиток на завтрак</p>
                    </div>
                    <div className="recipe-card">
                        <span className="recipe-icon">🍎</span>
                        <h3>Печеные яблоки</h3>
                        <p>С медом и корицей в духовке</p>
                    </div>
                </div>
            </section>

            <footer className="apple-footer">
                <p>🍏 Приготовлено с любовью к яблокам 🍎</p>
                <p className="footer-small">© 2024 Яблочный Рай | Все права защищены</p>
            </footer>
        </div>
    );
}

export default App;