const Contact = () => {
  const contactInfo = {
    phone: '+420 737 878 720',
    address: {
      street: 'Boženy Němcové 2771/3',
      city: '787 01 Šumperk',
      country: 'Česká republika'
    },
    services: [
      'Stomatologická péče',
      'Dentální hygiena',
      'Preventivní prohlídky',
      'Urgentní ošetření'
    ]
  }

  const officeHours = [
    { day: 'Pondělí - Pátek', hours: 'Dle objednání' },
    { day: 'Sobota - Neděle', hours: 'Po domluvě' }
  ]

  const doctors = [
    { name: 'MUDr. Libor Vik', availability: 'Dle objednání' },
    { name: 'MDDr. Veronika Vik', availability: 'Dle objednání' },
    { name: 'MDDr. Anna Buryšková', availability: 'Momentálně na mateřské dovolené' }
  ]

  return (
    <div className="contact-page">
      <div className="container">
        <div className="page-header">
          <h1>Kontakt</h1>
          <p>Najdete nás v centru Šumperka</p>
        </div>

        <section className="contact-main">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Kontaktní údaje</h2>

              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div className="contact-details">
                  <h3>Telefon</h3>
                  <p><a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a></p>
                  <small>Pro objednání a urgentní případy</small>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div className="contact-details">
                  <h3>Adresa</h3>
                  <p>
                    {contactInfo.address.street}<br />
                    {contactInfo.address.city}<br />
                    {contactInfo.address.country}
                  </p>
                  <small>Centrum Šumperka, bezplatné parkování</small>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">🚗</div>
                <div className="contact-details">
                  <h3>Parkování</h3>
                  <p>Bezplatné parkování</p>
                  <small>Přímo u ordinace</small>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">♿</div>
                <div className="contact-details">
                  <h3>Přístupnost</h3>
                  <p>Bezbariérový přístup</p>
                  <small>Ordinace přístupná pro vozíčkáře</small>
                </div>
              </div>
            </div>

            <div className="map-section">
              <h2>Kde nás najdete</h2>
              <div className="map-placeholder">
                <div className="map-content">
                  <h3>Mapa lokace</h3>
                  <p>Boženy Němcové 2771/3<br />787 01 Šumperk</p>
                  <p><strong>Centrum města</strong></p>
                  <p>V blízkosti náměstí a obchodní zóny</p>
                </div>
              </div>
              <div className="directions">
                <h4>Jak se k nám dostanete:</h4>
                <ul>
                  <li><strong>Autem:</strong> Bezplatné parkování u ordinace</li>
                  <li><strong>MHD:</strong> Zastávka "Centrum" - 2 minuty pěšky</li>
                  <li><strong>Vlakem:</strong> Nádraží Šumperk - 10 minut pěšky</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="office-hours">
          <h2>Ordinační hodiny</h2>
          <div className="hours-grid">
            {officeHours.map((schedule, index) => (
              <div key={index} className="hours-item">
                <h3>{schedule.day}</h3>
                <p>{schedule.hours}</p>
              </div>
            ))}
          </div>
          <div className="hours-note">
            <p>
              <strong>Objednání:</strong> Volejte pro domluvení termínu.
              Snažíme se vyhovět i mimo standardní ordinační hodiny.
            </p>
            <p>
              <strong>Urgentní případy:</strong> V případě akutní bolesti
              volejte kdykoliv, domluvíme se na řešení.
            </p>
          </div>
        </section>

        <section className="doctors-availability">
          <h2>Dostupnost lékařů</h2>
          <div className="doctors-grid">
            {doctors.map((doctor, index) => (
              <div key={index} className="doctor-item">
                <h3>{doctor.name}</h3>
                <p>{doctor.availability}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="services-offered">
          <h2>Naše služby</h2>
          <div className="services-list">
            {contactInfo.services.map((service, index) => (
              <div key={index} className="service-item">
                <span className="service-icon">✓</span>
                <span>{service}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="contact-form-section">
          <h2>Napište nám</h2>
          <div className="contact-form">
            <p>
              Máte dotazy nebo chcete více informací? Volejte nás přímo
              na telefonní číslo nebo nás navštivte osobně v ordinaci.
              Těšíme se na vás!
            </p>

            <div className="contact-methods">
              <div className="contact-method">
                <h3>Telefonické objednání</h3>
                <p>Nejrychlejší způsob objednání</p>
                <a href={`tel:${contactInfo.phone}`} className="btn btn-primary">
                  Zavolat: {contactInfo.phone}
                </a>
              </div>

              <div className="contact-method">
                <h3>Osobní návštěva</h3>
                <p>Navštivte nás přímo v ordinaci</p>
                <p className="address-short">
                  {contactInfo.address.street}<br />
                  {contactInfo.address.city}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="emergency-info">
          <div className="emergency-box">
            <h3>⚠️ Urgentní případy</h3>
            <p>
              V případě akutní bolesti nebo úrazu zubů volejte
              na naše telefonní číslo. Pokusíme se vám pomoct
              co nejdříve, i mimo standardní ordinační hodiny.
            </p>
            <a href={`tel:${contactInfo.phone}`} className="btn btn-emergency">
              Urgentní volání: {contactInfo.phone}
            </a>
          </div>
        </section>

        <section className="additional-info">
          <h2>Další informace</h2>
          <div className="info-grid">
            <div className="info-item">
              <h3>Nové pacienty vítáme</h3>
              <p>Přijímáme nové pacienty pro všechny naše služby včetně dentální hygieny.</p>
            </div>
            <div className="info-item">
              <h3>Dárkové poukazy</h3>
              <p>Máte možnost zakoupit dárkové poukazy na dentální hygienu.</p>
            </div>
            <div className="info-item">
              <h3>Moderní vybavení</h3>
              <p>Tři ordinace s nejmodernějším vybavením včetně LCD obrazovek.</p>
            </div>
            <div className="info-item">
              <h3>Dětský koutek</h3>
              <p>Příjemné prostředí pro naše nejmenší pacienty v čekárně.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Contact