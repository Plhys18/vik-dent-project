const Home = () => {
  return (
    <div className="home">
      {/* Hero sekce */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>VIK-DENT</h1>
            <h2>Stomatologická ordinace v Šumperku</h2>
            <p>
              Moderní zubní péče pro celou rodinu. Tři ordinace,
              zkušený personál a nejmodernější vybavení pro vaše pohodlí.
            </p>
            <div className="hero-features">
              <div className="feature">
                <span className="icon">🦷</span>
                <h3>Komplexní péče</h3>
                <p>Stomatologie a dentální hygiena</p>
              </div>
              <div className="feature">
                <span className="icon">🚗</span>
                <h3>Bezplatné parkování</h3>
                <p>Pohodlný přístup k ordinaci</p>
              </div>
              <div className="feature">
                <span className="icon">👨‍⚕️</span>
                <h3>Zkušený tým</h3>
                <p>Kvalifikovaní lékaři a sestry</p>
              </div>
            </div>
            <div className="hero-buttons">
              <a href="tel:+420737878720" className="btn btn-primary">
                Objednat se: +420 737 878 720
              </a>
              <a href="#services" className="btn btn-secondary">
                Naše služby
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Služby */}
      <section id="services" className="services">
        <div className="container">
          <h2>Naše služby</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🦷</div>
              <h3>Stomatologická péče</h3>
              <p>
                Komplexní zubní péče včetně preventivních prohlídek,
                léčby zubního kazu, endodoncie a chirurgických zákroků.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">✨</div>
              <h3>Dentální hygiena</h3>
              <p>
                Profesionální čištění zubů, odstranění zubního kamene
                a plaku pro zdraví vašich dásní.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">📺</div>
              <h3>Moderní vybavení</h3>
              <p>
                LCD obrazovky pro sledování průběhu léčby,
                ortopantomogram a nejmodernější stomatologické nástroje.
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">👶</div>
              <h3>Péče o děti</h3>
              <p>
                Dětský koutek v čekárně a speciální přístup
                k nejmenším pacientům.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Proč si vybrat nás */}
      <section className="why-us">
        <div className="container">
          <h2>Proč si vybrat VIK-DENT?</h2>
          <div className="advantages">
            <div className="advantage">
              <h3>3 ordinace</h3>
              <p>Více možností pro objednání a kratší čekací doby</p>
            </div>
            <div className="advantage">
              <h3>Zkušený tým</h3>
              <p>MUDr. Libor Vik, MDDr. Veronika Vik a kvalifikované sestry</p>
            </div>
            <div className="advantage">
              <h3>Moderní technologie</h3>
              <p>LCD obrazovky, ortopantomogram a nejnovější vybavení</p>
            </div>
            <div className="advantage">
              <h3>Pohodlí pacientů</h3>
              <p>Bezplatné parkování a příjemné prostředí čekárny</p>
            </div>
          </div>
        </div>
      </section>

      {/* Kontakt rychlo */}
      <section className="quick-contact">
        <div className="container">
          <h2>Potřebujete se objednat?</h2>
          <p>Volejte nebo nás navštivte v Šumperku</p>
          <div className="contact-info">
            <div className="contact-item">
              <span className="icon">📞</span>
              <div>
                <strong>Telefon</strong>
                <p>+420 737 878 720</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="icon">📍</span>
              <div>
                <strong>Adresa</strong>
                <p>Boženy Němcové 2771/3<br />787 01 Šumperk</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="icon">🕐</span>
              <div>
                <strong>Ordinační hodiny</strong>
                <p>Dle objednání<br />Volejte pro informace</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home