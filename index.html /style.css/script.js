<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Дитячий шезлонг-гойдалка | Заспокоює за 2 хвилини | 999 грн</title>
    <meta name="description" content="Дитячий шезлонг-гойдалка для малюків до 15 кг. Плавне коливання, знімний чехол, регульована спинка. Ідеально для сну. Акція 999 грн!">
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Montserrat:wght@700&display=swap" rel="stylesheet">
    <!-- 👇 ТУТ ПОТРІБЕН ВАШ TikTok Pixel -->
    <!-- <script>!function(){var t=document.createElement("script");t.type="text/javascript",t.async=!0,t.src="https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=[ВАШ_ID]";var e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(t,e)}();</script> -->
</head>
<body>
    <!-- Верхня панель з таймером -->
    <div class="top-bar">
        <div class="container">
            <span class="sale-label"><i class="fas fa-gift"></i> Акція до 31.12</span>
            <span class="timer"><i class="fas fa-clock"></i> Знижка закінчується через: <span id="countdown">29:59</span></span>
            <span class="orders-today"><i class="fas fa-baby"></i> <span id="today-orders">47</span> купили сьогодні</span>
        </div>
    </div>

    <!-- Герой-секція -->
    <header class="hero">
        <div class="container">
            <div class="hero-content">
                <h1>Дитячий шезлонг-гойдалка <span class="highlight">"Мрія Мами"</span></h1>
                <p class="subtitle">Ваші руки вільні, а малюк у безпеці. Заспокоює за 2 хвилини!</p>
                
                <div class="visual-block">
                    <div class="image-gallery">
                        <!-- 👇 ЗАМІНИТИ ШЛЯХИ НА ВАШІ ФОТО -->
                        <img src="assets/photo1.jpg" alt="Шезлонг збоку" class="main-img">
                        <img src="assets/photo2.jpg" alt="Шезлонг спереду" class="thumb-img">
                        <img src="assets/photo3.jpg" alt="Дитина в шезлонгу" class="thumb-img">
                    </div>
                    
                    <div class="order-block">
                        <div class="price-box">
                            <div class="old-price">1 499 грн</div>
                            <div class="new-price">999 <small>грн</small></div>
                            <div class="discount">Економія 500 грн</div>
                        </div>
                        
                        <ul class="features-list">
                            <li><i class="fas fa-check-circle"></i> Для дітей <strong>до 15 кг</strong> (0-18 місяців)</li>
                            <li><i class="fas fa-check-circle"></i> Регульована спинка</li>
                            <li><i class="fas fa-check-circle"></i> Знімний чехол для прання</li>
                            <li><i class="fas fa-check-circle"></i> Ремені безпеки</li>
                            <li><i class="fas fa-check-circle"></i> Вага лише 4 кг</li>
                        </ul>
                        
                        <!-- 👇 ФОРМА НАЛАШТУВАННЯ ЗАМОВЛЕННЯ -->
                        <div class="order-form">
                            <div class="form-group">
                                <label>Колір:</label>
                                <select id="color-select">
                                    <option>Чорний (класичний)</option>
                                    <option>Сірий (сучасний)</option>
                                    <option>Бежевий (нейтральний)</option>
                                </select>
                            </div>
                            
                            <div class="quantity">
                                <button class="qty-btn minus">-</button>
<input type="number" value="1" min="1" max="10" id="quantity">
                                <button class="qty-btn plus">+</button>
                                <span class="stock">Залишилось 12 шт</span>
                            </div>
                            
                            <button class="cta-button" id="order-button">
                                <i class="fas fa-shopping-cart"></i> ЗАМОВИТИ ЗА 999 ГРН
                                <small>Безпечна оплата • Гарантія 12 місяців</small>
                            </button>
                            
                            <div class="payment-icons">
                                <i class="fab fa-cc-visa"></i>
                                <i class="fab fa-cc-mastercard"></i>
                                <i class="fab fa-cc-apple-pay"></i>
                                <span class="installment">Оплата частинами ✓</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>

    <!-- Секція переваг -->
    <section class="benefits">
        <div class="container">
            <h2>Чому <span class="highlight">мами обирають</span> цю гойдалку?</h2>
            <div class="benefits-grid">
                <div class="benefit-card">
                    <div class="icon">🛌</div>
                    <h3>Миттєве засинання</h3>
                    <p>Плавне коливання імітує мамині руки</p>
                </div>
                <div class="benefit-card">
                    <div class="icon">👕</div>
                    <h3>Чехол для прання</h3>
                    <p>Знімається за 2 секунди, швидко сохне</p>
                </div>
                <div class="benefit-card">
                    <div class="icon">🏠</div>
                    <h3>Для будь-якого місця</h3>
                    <p>Квартира, дача, кафе, відпочинок на природі</p>
                </div>
                <div class="benefit-card">
                    <div class="icon">⏱️</div>
                    <h3>5 хвилин на збірку</h3>
                    <p>Без інструментів, без нервів</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Секція "Для кого" -->
    <section class="for-whom">
        <div class="container">
            <h2>Ідеально підходить для...</h2>
            <div class="scenarios">
                <div class="scenario">
                    <i class="fas fa-home"></i>
                    <p>Молодих мам, які хочуть спокійно попити каву</p>
                </div>
                <div class="scenario">
                    <i class="fas fa-car"></i>
                    <p>Поїздок до лікарів/у гості зі спокійним малюком</p>
                </div>
                <div class="scenario">
                    <i class="fas fa-umbrella-beach"></i>
                    <p>Відпочинку на дачі або біля річки</p>
                </div>
                <div class="scenario">
                    <i class="fas fa-user-md"></i>
                    <p>Медичних установ, дитячих кімнат, кафе</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Секція характеристик -->
    <section class="specs">
        <div class="container">
            <h2>Технічні характеристики</h2>
            <div class="specs-grid">
                <div class="spec-item">
                    <span class="spec-label">Вага дитини:</span>
                    <span class="spec-value">до 15 кг</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">Розміри (ШхГхВ):</span>
                    <span class="spec-value">40×72×60 см</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">Вага шезлонга:</span>
                    <span class="spec-value">4 кг</span>
                </div>
                <div class="spec-item">
<span class="spec-label">Матеріал каркаса:</span>
                    <span class="spec-value">метал</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">Регульована спинка:</span>
                    <span class="spec-value">так</span>
                </div>
                <div class="spec-item">
                    <span class="spec-label">Колір:</span>
                    <span class="spec-value">чорний</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Секція відгуків (макет) -->
    <section class="reviews">
        <div class="container">
            <h2>Мами вже оцінили <span class="highlight">✓</span></h2>
            <div class="reviews-grid">
                <div class="review-card">
                    <div class="stars">★★★★★</div>
                    <p>"Купила після TikTok. Дитина засинає за 5 хвилин! Життя змінилося."</p>
                    <div class="author">- Анна, мама 4-місячного Матвія</div>
                </div>
                <div class="review-card">
                    <div class="stars">★★★★★</div>
                    <p>"Брала на дачу. Легка, моється. Внук любить коливатися після обіду."</p>
                    <div class="author">- Ольга, бабуся</div>
                </div>
                <!-- 👇 ТУТ МОЖНА ДОДАТИ РЕАЛЬНІ ВІДГУКИ -->
            </div>
        </div>
    </section>

    <!-- Секція доставки -->
    <section class="delivery">
        <div class="container">
            <h2>Доставка та оплата</h2>
            <div class="steps">
                <div class="step">
                    <div class="step-number">1</div>
                    <h3>Замовлення</h3>
                    <p>Натискаєте "Замовити" та заповнюєте форму</p>
                </div>
                <div class="step">
                    <div class="step-number">2</div>
                    <h3>Підтвердження</h3>
                    <p>Менеджер дзвонить вам протягом 30 хвилин</p>
                </div>
                <div class="step">
                    <div class="step-number">3</div>
                    <h3>Доставка</h3>
                    <!-- 👇 УКАЖІТЬ ТЕРМІНИ ДОСТАВКИ -->
                    <p>Нова Пошта: 1-3 дні. Кур'єр або відділення</p>
                </div>
                <div class="step">
                    <div class="step-number">4</div>
                    <h3>Оплата</h3>
                    <p>Післяплата, картою онлайн або частково</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Часті питання -->
    <section class="faq">
        <div class="container">
            <h2>Поширені запитання</h2>
            <div class="faq-item">
                <div class="faq-question">Чи безпечний шезлонг? <i class="fas fa-chevron-down"></i></div>
                <div class="faq-answer">Так! Міцний металевий каркас, ремені безпеки, стійка конструкція. Для дітей від народження до 15 кг.</div>
            </div>
            <div class="faq-item">
                <div class="faq-question">Як прати чехол? <i class="fas fa-chevron-down"></i></div>
                <div class="faq-answer">Чехол знімається за 2 секунди. Ручне або машинне прання при 30°C. Швидко сохне.</div>
            </div>
            <!-- 👇 ДОДАТИ БІЛЬШЕ ПИТАНЬ -->
        </div>
    </section>

    <!-- Нижній CTA -->
    <section class="bottom-cta">
        <div class="container">
            <h2>Встигніть зафіксувати ціну 999 грн!</h2>
            <p>Залишилось <span class="highlight">менше 15 штук</span> за акційною ціною</p>
            <button class="cta-button secondary">
                <i class="fas fa-bolt"></i> ЗАКРИТИ ЗНИЖКУ ЗАРАЗ
            </button>
        </div>
    </section>

    <!-- Футер -->
    <footer>
        <div class="container">
            <p>© 2023 Дитячий шезлонг-гойдалка "Мрія Мами". Всі права захищені.</p>
            <p class="disclaimer">*Зовнішній вигляд може відрізнятися від зображення. Технічні характеристики можуть змінюватися виробником.</p>
</div>
    </footer>

    <!-- Попап форма (прихована) -->
    <div class="popup-overlay" id="order-popup">
        <div class="popup">
            <h3>Оформлення замовлення <button class="close-popup">&times;</button></h3>
            <form id="order-form">
                <input type="text" placeholder="Ваше ім'я" required>
                <input type="tel" placeholder="Номер телефону" required>
                <input type="email" placeholder="E-mail (необов'язково)">
                <textarea placeholder="Коментар до замовлення"></textarea>
                <button type="submit">ЗАМОВИТИ ЗА 999 ГРН</button>
                <p class="form-note">Ми зателефонуємо вам протягом 30 хвилин для підтвердження</p>
            </form>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
// Таймер зворотного відліку
function updateCountdown() {
    const countdownElement = document.getElementById('countdown');
    if (!countdownElement) return;
    
    let time = 30 * 60; // 30 хвилин у секундах
    const interval = setInterval(() => {
        const minutes = Math.floor(time / 60);
        const seconds = time % 60;
        countdownElement.textContent = ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')};
        
        if (time <= 0) {
            clearInterval(interval);
            countdownElement.textContent = "Акція закінчилась!";
            countdownElement.style.color = "#ff0000";
        }
        time--;
    }, 1000);
}

// Лічильник замовлень (рандомний приріст)
function updateOrderCounter() {
    const counterElement = document.getElementById('today-orders');
    if (!counterElement) return;
    
    let count = 47;
    setInterval(() => {
        if (Math.random() > 0.7) {
            count += Math.floor(Math.random() * 3) + 1;
            counterElement.textContent = count;
        }
    }, 15000); // Оновлення кожні 15 секунд
}

// Керування кількістю товару
document.addEventListener('DOMContentLoaded', function() {
    const minusBtn = document.querySelector('.qty-btn.minus');
    const plusBtn = document.querySelector('.qty-btn.plus');
    const quantityInput = document.getElementById('quantity');
    
    if (minusBtn && plusBtn && quantityInput) {
        minusBtn.addEventListener('click', () => {
            let value = parseInt(quantityInput.value);
            if (value > 1) quantityInput.value = value - 1;
        });
        
        plusBtn.addEventListener('click', () => {
            let value = parseInt(quantityInput.value);
            if (value < 10) quantityInput.value = value + 1;
        });
    }
    
    // Попап замовлення
    const orderButton = document.getElementById('order-button');
    const popup = document.getElementById('order-popup');
    const closePopup = document.querySelector('.close-popup');
    
    if (orderButton && popup) {
        orderButton.addEventListener('click', () => {
            popup.style.display = 'flex';
        });
    }
    
    if (closePopup && popup) {
        closePopup.addEventListener('click', () => {
            popup.style.display = 'none';
        });
    }
    
    // Закриття попапу по кліку на оверлей
    if (popup) {
        popup.addEventListener('click', (e) => {
            if (e.target === popup) {
                popup.style.display = 'none';
            }
        });
    }
    
    // Відправка форми (імітація)
    const orderForm = document.getElementById('order-form');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Дякуємо! Ваше замовлення прийнято. Ми зателефонуємо вам протягом 30 хвилин.');
            if (popup) popup.style.display = 'none';
            // 👇 ТУТ ПОВИННА БУТИ РЕАЛЬНА ВІДПРАВКА ДАНИХ (на email/Telegram)
        });
    }
    
    // FAQ акордеон
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const icon = question.querySelector('i');
            
            answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
            icon.style.transform = answer.style.display === 'block' ? 'rotate(180deg)' : 'rotate(0deg)';
        });
    });
    
    // Запуск таймерів
    updateCountdown();
    updateOrderCounter();
});
/* Скидання та базові стилі */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', sans-serif;
    line-height: 1.6;
    color: #333;
    background: #fefefe;
    overflow-x: hidden;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

/* Верхня панель */
.top-bar {
    background: linear-gradient(90deg, #ff6b6b, #ff8e53);
    color: white;
    padding: 10px 0;
    font-size: 14px;
    text-align: center;
}

.top-bar .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
}

.sale-label, .timer, .orders-today {
    margin: 0 10px;
}

#countdown {
    font-weight: 700;
    background: rgba(0,0,0,0.2);
    padding: 2px 8px;
    border-radius: 4px;
    display: inline-block;
    min-width: 70px;
}

/* Герой-секція */
.hero {
    padding: 40px 0;
    background: linear-gradient(135deg, #f5f7fa 0%, #e4edf5 100%);
}

.hero h1 {
    font-family: 'Montserrat', sans-serif;
    font-size: 2.8rem;
    margin-bottom: 15px;
    color: #2d3436;
    text-align: center;
}

.highlight {
    color: #ff6b6b;
    font-weight: 800;
}

.subtitle {
    font-size: 1.2rem;
    color: #636e72;
    text-align: center;
    margin-bottom: 40px;
    max-width: 700px;
    margin-left: auto;
    margin-right: auto;
}

.visual-block {
    display: flex;
    flex-wrap: wrap;
    gap: 40px;
    margin-top: 40px;
    align-items: center;
}

.image-gallery {
    flex: 1;
    min-width: 300px;
}

.main-img {
    width: 100%;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    margin-bottom: 15px;
}

.thumb-img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 10px;
    margin-right: 10px;
    cursor: pointer;
    border: 3px solid transparent;
    transition: all 0.3s;
}

.thumb-img:hover {
    border-color: #ff6b6b;
}

.order-block {
    flex: 1;
    min-width: 300px;
    background: white;
    padding: 30px;
    border-radius: 15px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.08);
}

.price-box {
    background: linear-gradient(135deg, #4b6cb7, #182848);
    color: white;
    padding: 25px;
    border-radius: 12px;
    text-align: center;
    margin-bottom: 25px;
}

.old-price {
    font-size: 1.3rem;
    text-decoration: line-through;
    opacity: 0.8;
}

.new-price {
    font-size: 3.5rem;
    font-weight: 900;
    line-height: 1;
    margin: 10px 0;
}

.new-price small {
    font-size: 1.5rem;
}

.discount {
    background: #ff6b6b;
    display: inline-block;
    padding: 5px 15px;
    border-radius: 20px;
    font-weight: 700;
}

.features-list {
    list-style: none;
    margin-bottom: 25px;
}

.features-list li {
    padding: 10px 0;
    border-bottom: 1px dashed #eee;
    display: flex;
    align-items: center;
}

.features-list i {
    color: #4CAF50;
    margin-right: 12px;
    font-size: 1.2rem;
}

/* Форма замовлення */
.order-form {
    margin-top: 25px;
}

.form-group {
    margin-bottom: 20px;
}

.form-group label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
}

select {
    width: 100%;
    padding: 12px 15px;
    border: 2px solid #ddd;
    border-radius: 8px;
    font-size: 1rem;
    background: white;
}

.quantity {
    display: flex;
    align-items: center;
    margin-bottom: 25px;
}

.qty-btn {
    width: 40px;
    height: 40px;
    background: #f1f1f1;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    border-radius: 5px;
}

#quantity {
    width: 60px;
    height: 40px;
    text-align: center;
    border: 2px solid #ddd;
    border-left: none;
    border-right: none;
    font-size: 1.2rem;
    font-weight: 700;
}

.stock {
    margin-left: 15px;
    color: #ff6b6b;
    font-weight: 600;
}

/* CTA кнопка */
.cta-button {
    background: linear-gradient(135deg, #ff6b6b, #ff8e53);
    color: white;
    border: none;
    padding: 20px;
    font-size: 1.4rem;
    font-weight: 800;
    width: 100%;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    flex-direction: column;
align-items: center;
    margin-bottom: 20px;
}

.cta-button:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(255,107,107,0.3);
}

.cta-button small {
    font-size: 0.9rem;
    font-weight: 400;
    margin-top: 5px;
    opacity: 0.9;
}

.payment-icons {
    text-align: center;
    color: #636e72;
    font-size: 1.8rem;
}

.payment-icons i {
    margin: 0 5px;
}

.installment {
    display: block;
    margin-top: 10px;
    font-size: 0.9rem;
    color: #4CAF50;
}

/* Секції */
section {
    padding: 60px 0;
}

h2 {
    font-family: 'Montserrat', sans-serif;
    font-size: 2.2rem;
    text-align: center;
    margin-bottom: 40px;
    color: #2d3436;
}

/* Сітка переваг */
.benefits-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 25px;
    margin-top: 40px;
}

.benefit-card {
    background: white;
    padding: 30px 20px;
    border-radius: 12px;
    text-align: center;
    box-shadow: 0 5px 20px rgba(0,0,0,0.05);
    transition: transform 0.3s;
}

.benefit-card:hover {
    transform: translateY(-10px);
}

.benefit-card .icon {
    font-size: 3rem;
    margin-bottom: 15px;
}

/* Адаптивність */
@media (max-width: 768px) {
    .top-bar .container {
        flex-direction: column;
        gap: 10px;
    }
    
    .hero h1 {
        font-size: 2rem;
    }
    
    .visual-block {
        flex-direction: column;
    }
    
    .new-price {
        font-size: 2.8rem;
    }
    
    h2 {
        font-size: 1.8rem;
    }
}
