import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock3,
  Menu,
  Monitor,
  Quote,
  Sparkles,
  X,
} from 'lucide-react';

const telegramUrl = 'https://t.me/puklya8';
const maxUrl = 'https://web.max.ru/411911203';

const services = [
  {
    number: '01',
    title: 'Разовое занятие',
    description: 'Разберём конкретную тему, домашнее задание или подготовим план перед контрольной.',
    price: '1 500 ₽',
    note: '60 минут',
  },
  {
    number: '02',
    title: 'Абонемент на месяц',
    description: 'Системная работа дважды в неделю: движемся по плану и закрепляем каждый результат.',
    price: '10 500 ₽',
    note: '8 занятий в месяц',
  },
];

const reviews = [
  {
    text: 'Раньше математика казалась мне сплошным набором формул. Теперь я понимаю, что именно делаю, и спокойно решаю варианты сама.',
    name: 'Маша, 9 класс',
  },
  {
    text: 'Очень нравится, что на занятиях нет давления. Даже сложные темы объясняются спокойно, понятно и с примерами из жизни.',
    name: 'Алина, 11 класс',
  },
  {
    text: 'За месяц подтянули русский с нуля перед важной работой. Появилась структура в голове и уверенность в своих ответах.',
    name: 'Илья, 8 класс',
  },
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" onClick={closeMenu} aria-label="На главную">
            <span className="brand-mark">А</span>
            <span className="brand-copy">
              <strong>АЛИНА</strong>
              <small>репетитор</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>

          <nav className={`main-nav ${isMenuOpen ? 'is-open' : ''}`} aria-label="Основная навигация">
            <a href="#about" onClick={closeMenu}>Обо мне</a>
            <a href="#services" onClick={closeMenu}>Услуги</a>
            <a href="#format" onClick={closeMenu}>Формат</a>
            <a href="#reviews" onClick={closeMenu}>Отзывы</a>
            <a className="header-cta" href={telegramUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>
              Записаться <ArrowUpRight size={16} strokeWidth={1.7} />
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow reveal-up"><span>01</span> индивидуальные занятия</div>
              <h1 className="reveal-up delay-one">Учиться —<br /><em>понимать.</em></h1>
              <p className="hero-lead reveal-up delay-two">Репетитор по математике и русскому языку для тех, кто хочет не зубрить, а действительно разобраться.</p>
              <div className="hero-actions reveal-up delay-three">
                <a className="button button-primary" href={telegramUrl} target="_blank" rel="noreferrer">
                  Записаться на занятие <ArrowUpRight size={18} strokeWidth={1.7} />
                </a>
                <a className="button button-max" href={maxUrl} target="_blank" rel="noreferrer">
                  Записаться в MAX <ArrowUpRight size={18} strokeWidth={1.7} />
                </a>
                <a className="text-link" href="#about">
                  Узнать обо мне <ArrowDownRight size={17} strokeWidth={1.5} />
                </a>
              </div>
              <div className="hero-note reveal-up delay-three"><span className="live-dot" /> Онлайн · Зум / Телеграм</div>
            </div>

            <div className="hero-visual reveal-scale">
              <div className="photo-frame">
                <img src="/photo_2025-12-07_21-01-46.jpg" alt="Алина — репетитор по математике и русскому языку" />
                <div className="photo-wash" />
              </div>
              <div className="photo-label">математика<br />и русский</div>
              <div className="hero-stamp"><Sparkles size={17} strokeWidth={1.5} /><span>сложное<br /><strong>становится</strong><br />понятным</span></div>
              <span className="visual-index">/ 2027</span>
            </div>
          </div>
          <div className="hero-scroll">листать <span /></div>
        </section>

        <section className="intro-band">
          <div className="container intro-inner">
            <p>Помогаю увидеть<br /><em>логику</em> за правилами</p>
            <div className="intro-detail"><span className="detail-line" />
              <span>Индивидуальный подход<br />к каждому ученику</span>
            </div>
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="container about-grid">
            <div className="section-heading">
              <div className="eyebrow"><span>02</span> обо мне</div>
              <h2>Знания<br /><em>без страха</em></h2>
            </div>
            <div className="about-content">
              <p className="lead-text">Я Алина — репетитор, который помогает школьникам подружиться с математикой и русским языком.</p>
              <p>На занятиях мы не просто «проходим тему», а разбираемся, как всё устроено. Я объясняю спокойно, ищу понятные именно вам примеры и собираю знания в цельную картину.</p>
              <div className="credentials">
                <div className="credential"><BookOpen size={21} strokeWidth={1.4} /><span><strong>Педагогическое образование</strong><small>люблю объяснять ясно</small></span></div>
                <div className="credential"><Sparkles size={21} strokeWidth={1.4} /><span><strong>Подготовка к ОГЭ и ЕГЭ</strong><small>движение к цели без перегруза</small></span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="container">
            <div className="section-topline">
              <div>
                <div className="eyebrow"><span>03</span> занятия</div>
                <h2>Выберите свой<br /><em>ритм</em></h2>
              </div>
              <p>Работаем в удобном темпе и строим программу вокруг вашей цели — от первой понятой темы до уверенного результата.</p>
            </div>
            <div className="service-list">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-number">{service.number}</div>
                  <div className="service-main"><h3>{service.title}</h3><p>{service.description}</p></div>
                  <div className="service-price"><strong>{service.price}</strong><span>{service.note}</span></div>
                  <a className="card-arrow" href={telegramUrl} target="_blank" rel="noreferrer" aria-label={`Записаться: ${service.title}`}><ArrowUpRight size={20} strokeWidth={1.5} /></a>
                </article>
              ))}
            </div>
            <p className="services-note">Подробности или дополнительные индивидуальные правки обговариваются отдельно в личном чате со мной</p>
          </div>
        </section>

        <section className="format section-pad" id="format">
          <div className="container format-grid">
            <div className="format-visual"><span className="format-big">online</span><span className="format-small">где бы вы ни были</span><div className="format-ring" /></div>
            <div className="format-content"><div className="eyebrow"><span>04</span> формат</div><h2>Только<br /><em>онлайн</em></h2><p>Занимаемся из дома, с чашкой чая и без дороги через весь город. Всё, что нужно — стабильный интернет и желание разобраться.</p><div className="platforms"><div><Monitor size={19} strokeWidth={1.5} /><span>Зум</span></div><div><ArrowRight size={18} strokeWidth={1.5} /><span>Телеграм</span></div><div><Clock3 size={19} strokeWidth={1.5} /><span>60 минут</span></div></div></div>
          </div>
        </section>

        <section className="reviews section-pad" id="reviews">
          <div className="container">
            <div className="section-topline reviews-topline"><div><div className="eyebrow"><span>05</span> отзывы</div><h2>Слова, которые<br /><em>остаются</em></h2></div><Quote className="quote-mark" size={70} strokeWidth={0.7} /></div>
            <div className="review-grid">
              {reviews.map((review) => <article className="review-card" key={review.name}><Quote size={24} strokeWidth={1.4} /><p>{review.text}</p><span>{review.name}</span></article>)}
            </div>
          </div>
        </section>

        <section className="final-cta section-pad">
          <div className="cta-glow" />
          <div className="container final-inner"><div className="eyebrow"><span>06</span> первый шаг</div><h2>Давайте сделаем<br /><em>сложное понятным</em></h2><a className="button button-light" href={telegramUrl} target="_blank" rel="noreferrer">Написать в Телеграм <ArrowUpRight size={18} strokeWidth={1.7} /></a><a className="button button-max" href={maxUrl} target="_blank" rel="noreferrer">Записаться в MAX <ArrowUpRight size={18} strokeWidth={1.7} /></a></div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><div className="footer-brand"><span className="brand-mark">А</span><div><strong>АЛИНА</strong><small>репетитор по математике<br />и русскому языку</small></div></div><div className="footer-contact"><span>связаться со мной</span><a href={telegramUrl} target="_blank" rel="noreferrer">@puklya8 <ArrowUpRight size={15} strokeWidth={1.5} /></a><a href={maxUrl} target="_blank" rel="noreferrer">MAX <ArrowUpRight size={15} strokeWidth={1.5} /></a></div><p>Дополнительные правки и детали<br className="desktop-break" /> обсуждаем в личных сообщениях</p></div><div className="container footer-bottom"><span>© 2025 Алина · репетитор</span><span>сделано с вниманием</span></div></footer>
    </div>
  );
}

export default App;
