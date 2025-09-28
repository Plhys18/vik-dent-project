const Staff = () => {
  const doctors = [
    {
      name: 'MUDr. Libor Vik',
      position: 'Zubní lékař',
      specialization: 'Obecná stomatologie, chirurgická stomatologie',
      description: 'Zkušený stomatolog s dlouholetou praxí. Specializuje se na komplexní stomatologickou péči a chirurgické výkony.',
      available: true
    },
    {
      name: 'MDDr. Veronika Vik',
      position: 'Zubní lékařka',
      specialization: 'Konzervativní stomatologie, endodoncie',
      description: 'Odbornice na konzervativní stomatologii a ošetření kořenových kanálků. Věnuje se také preventivní péči.',
      available: true
    },
    {
      name: 'MDDr. Anna Buryšková',
      position: 'Zubní lékařka',
      specialization: 'Dětská stomatologie',
      description: 'Specialistka na péči o dětské pacienty. V současnosti na mateřské dovolené.',
      available: false,
      note: 'Momentálně na mateřské dovolené'
    }
  ]

  const hygienists = [
    {
      name: 'Dentální hygienistka',
      specialization: 'Dentální hygiena, prevence',
      description: 'Profesionální čištění zubů, odstranění zubního kamene a plaku, instruktáž správné ústní hygieny.'
    }
  ]

  const nurses = [
    {
      name: 'Zdravotnické sestry',
      description: 'Kvalifikované zdravotnické sestry zajišťující podporu při všech stomatologických výkonech a péči o pacienty.'
    }
  ]

  return (
    <div className="staff-page">
      <div className="container">
        <div className="page-header">
          <h1>Náš tým</h1>
          <p>Zkušení odborníci pro vaši péči</p>
        </div>

        <section className="doctors-section">
          <h2>Zubní lékaři</h2>
          <div className="staff-grid">
            {doctors.map((doctor, index) => (
              <div key={index} className={`staff-card ${!doctor.available ? 'unavailable' : ''}`}>
                <div className="staff-info">
                  <h3>{doctor.name}</h3>
                  <p className="position">{doctor.position}</p>
                  <p className="specialization">{doctor.specialization}</p>
                  <p className="description">{doctor.description}</p>
                  {!doctor.available && (
                    <div className="availability-note">
                      <span className="status-badge">Nedostupný</span>
                      <p>{doctor.note}</p>
                    </div>
                  )}
                  {doctor.available && (
                    <div className="availability-note">
                      <span className="status-badge available">Dostupný</span>
                      <p>Objednání po telefonu</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="hygienists-section">
          <h2>Dentální hygienistky</h2>
          <div className="staff-grid">
            {hygienists.map((hygienist, index) => (
              <div key={index} className="staff-card">
                <div className="staff-info">
                  <h3>{hygienist.name}</h3>
                  <p className="specialization">{hygienist.specialization}</p>
                  <p className="description">{hygienist.description}</p>
                  <div className="services-list">
                    <h4>Služby dentální hygieny:</h4>
                    <ul>
                      <li>Profesionální čištění zubů</li>
                      <li>Odstranění zubního kamene</li>
                      <li>Odstranění zubního plaku</li>
                      <li>Instruktáž správné ústní hygieny</li>
                      <li>Aplikace fluoridových preparátů</li>
                      <li>Poradenství v prevenci</li>
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="nurses-section">
          <h2>Zdravotnické sestry</h2>
          <div className="staff-grid">
            {nurses.map((nurse, index) => (
              <div key={index} className="staff-card">
                <div className="staff-info">
                  <h3>{nurse.name}</h3>
                  <p className="description">{nurse.description}</p>
                  <div className="services-list">
                    <h4>Péče a podpora:</h4>
                    <ul>
                      <li>Asistence při stomatologických výkonech</li>
                      <li>Příprava nástrojů a materiálů</li>
                      <li>Péče o pacienty během ošetření</li>
                      <li>Administrativa a objednávání</li>
                      <li>Poradenství a informace pro pacienty</li>
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="team-philosophy">
          <h2>Náš přístup k péči</h2>
          <div className="philosophy-content">
            <p>
              Náš tým se skládá ze zkušených a kvalifikovaných odborníků,
              kteří jsou připraveni poskytnout vám komplexní stomatologickou péči
              na nejvyšší úrovni. Každý člen našeho týmu přispívá svými znalostmi
              a zkušenostmi k tomu, aby vaše návštěva u nás byla co nejpříjemnější.
            </p>
            <p>
              Pravidelně se vzdělávíme v nejnovějších postupech a technikách,
              abychom vám mohli nabídnout moderní a efektivní léčbu.
              Věříme v individuální přístup ke každému pacientovi a snažíme se
              vytvořit prostředí důvěry a porozumění.
            </p>
          </div>
        </section>

        <section className="contact-team">
          <div className="contact-box">
            <h3>Chcete se objednat?</h3>
            <p>
              Kontaktujte nás telefonicky pro objednání k jakémukoli
              z našich odborníků. Rádi vám najdeme nejbližší možný termín.
            </p>
            <a href="tel:+420737878720" className="btn btn-primary">
              Zavolat: +420 737 878 720
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Staff