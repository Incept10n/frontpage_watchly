import { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import './App.css';

function App() {
  const cardRef = useRef(null);

  // === РЕАЛЬНЫЕ ССЫЛКИ С ВАШЕГО САЙТА ===
  const avitoProfileUrl = "https://www.avito.ru/brands/5bf58521832075b8d79607300f84fb84";
  const guaranteePageUrl = "https://restoration.watchly.inceptech.ru/guarantee"; // страница гарантии, которая уже существует

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="print-container">
      <div className="card" ref={cardRef}>
        <div className="watch-icon">⌚</div>
        <h1>Благодарим за покупку!</h1>
        <p className="subtitle">Эти часы отсчитывали время до встречи с вами</p>

        <div className="restoration-note">
          ✨ Каждые часы прошли ручную реставрацию. Мы вложили душу в механизм.
        </div>

        <div className="warning-block">
          <p className="warning-title">📢 Важная просьба</p>
          <p>
            Если у вас возникла любая проблема с часами – пожалуйста, <strong>сначала свяжитесь с нами</strong>, 
            а не оставляйте негативный отзыв. Мы решим ваш вопрос <strong>быстрее и честнее</strong>, 
            чем вы ожидаете. Напишите нам в Авито или на почту.
          </p>
        </div>

        <div className="guarantee-badge">
          <span className="badge-icon">🛡️</span>
          <span className="badge-text">30 дней расширенной гарантии</span>
        </div>
        <p className="guarantee-note">
          От шестерни до ротора. Подробные условия — по QR-коду справа.
        </p>

        <div className="qr-row">
          <div className="qr-item">
            <QRCodeSVG value={avitoProfileUrl} size={120} includeMargin={true} />
            <p className="qr-label">Другие товары<br />в нашем профиле Avito</p>
          </div>
          <div className="qr-item">
            <QRCodeSVG value={guaranteePageUrl} size={120} includeMargin={true} />
            <p className="qr-label">Полные условия<br />гарантии и возврата</p>
          </div>
        </div>

        <div className="contact-footer">
          <p>📧 Почта для вопросов: <strong>Incept1on.hf@yandex.ru</strong></p>
          <p>💬 Авито: <strong>Часовая Реставрация</strong> (личные сообщения)</p>
        </div>

        <div className="print-button">
          <button onClick={handlePrint}>🖨️ Распечатать карточку</button>
        </div>
      </div>
    </div>
  );
}

export default App;
