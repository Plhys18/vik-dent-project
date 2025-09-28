const Equipment = () => {
  const equipment = [
    {
      name: 'LCD obrazovky',
      description: 'Každá ordinace je vybavena LCD obrazovkami, které umožňují pacientům sledovat průběh léčby a lékaři mohou snadno vysvětlit jednotlivé kroky ošetření.',
      benefits: ['Lepší komunikace s pacientem', 'Vizualizace průběhu léčby', 'Edukační účel']
    },
    {
      name: 'Ortopantomogram',
      description: 'Moderní rentgenový přístroj pro panoramatické snímkování čelistí. Umožňuje komplexní diagnostiku stavu zubů a čelistí.',
      benefits: ['Kompletní přehled o stavu chrupu', 'Přesná diagnostika', 'Nízká dávka záření']
    },
    {
      name: 'Stomatologické soupravy',
      description: 'Nejmodernější stomatologické jednotky s ergonomickým designem pro pohodlí pacienta i lékaře.',
      benefits: ['Komfort během ošetření', 'Ergonomické polohování', 'Tichý chod']
    },
    {
      name: 'Sterilizační zařízení',
      description: 'Profesionální autoklávy a sterilizační systémy zajišťující nejvyšší hygienické standardy.',
      benefits: ['100% sterilita nástrojů', 'Bezpečnost pacientů', 'Hygienické standardy EU']
    },
    {
      name: 'Ultrazvukové přístroje',
      description: 'Pro odstranování zubního kamene a čištění kořenových kanálků s minimálním diskomfortem.',
      benefits: ['Šetrné čištění', 'Minimální bolestivost', 'Efektivní odstranění kamene']
    },
    {
      name: 'Fotopolymerizační lampy',
      description: 'LED technologie pro rychlé a kvalitní polymerizaci světlem tuhnoucích výplní.',
      benefits: ['Rychlé tuhnutí výplní', 'Vysoká kvalita spojení', 'Dlouhá životnost výplní']
    }
  ]

  const facilities = [
    {
      name: 'Tři moderní ordinace',
      description: 'Každá ordinace je plně vybavena nejmodernější technikou a zařízena s důrazem na pohodlí pacientů.'
    },
    {
      name: 'Komfortní čekárna',
      description: 'Příjemně zařízená čekárna s dětským koutkem pro naše nejmenší pacienty.'
    },
    {
      name: 'Bezplatné parkování',
      description: 'Pohodlné parkování přímo u ordinace zdarma pro všechny naše pacienty.'
    },
    {
      name: 'Bezbariérový přístup',
      description: 'Ordinace je přístupná i pro pacienty s omezenou pohyblivostí.'
    }
  ]

  return (
    <div className="equipment-page">
      <div className="container">
        <div className="page-header">
          <h1>Vybavení ordinace</h1>
          <p>Moderní technologie pro kvalitní péči</p>
        </div>

        <section className="intro-section">
          <div className="intro-content">
            <h2>Investujeme do nejmodernější techniky</h2>
            <p>
              Věříme, že kvalitní stomatologická péče vyžaduje nejmodernější vybavení.
              Proto pravidelně investujeme do nových technologií, které nám umožňují
              poskytovat péči na nejvyšší úrovni s maximálním komfortem pro naše pacienty.
            </p>
          </div>
        </section>

        <section className="equipment-section">
          <h2>Naše vybavení</h2>
          <div className="equipment-grid">
            {equipment.map((item, index) => (
              <div key={index} className="equipment-card">
                <h3>{item.name}</h3>
                <p className="equipment-description">{item.description}</p>
                <div className="benefits">
                  <h4>Výhody:</h4>
                  <ul>
                    {item.benefits.map((benefit, idx) => (
                      <li key={idx}>{benefit}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="facilities-section">
          <h2>Vybavení ordinace</h2>
          <div className="facilities-grid">
            {facilities.map((facility, index) => (
              <div key={index} className="facility-card">
                <h3>{facility.name}</h3>
                <p>{facility.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="technology-benefits">
          <h2>Výhody moderního vybavení</h2>
          <div className="benefits-content">
            <div className="benefit-item">
              <div className="benefit-icon">🎯</div>
              <div className="benefit-text">
                <h3>Přesnější diagnostika</h3>
                <p>Moderní zobrazovací technika umožňuje přesnější diagnostiku a lepší plánování léčby.</p>
              </div>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">😊</div>
              <div className="benefit-text">
                <h3>Komfort pacientů</h3>
                <p>Ergonomické vybavení a šetrné technologie zajišťují pohodlí během celého ošetření.</p>
              </div>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">⏱️</div>
              <div className="benefit-text">
                <h3>Rychlejší léčba</h3>
                <p>Moderní technologie umožňují efektivnější průběh léčby a kratší dobu ošetření.</p>
              </div>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">🛡️</div>
              <div className="benefit-text">
                <h3>Bezpečnost a hygiena</h3>
                <p>Nejmodernější sterilizační a hygienické systémy zajišťují maximální bezpečnost.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="visit-invitation">
          <div className="invitation-box">
            <h3>Přijďte se podívat</h3>
            <p>
              Rádi vám ukážeme naše moderní vybavení a vysvětlíme,
              jak vám může pomoci při vaší léčbě. Objednejte se na prohlídku
              nebo na konzultaci s našimi odborníky.
            </p>
            <a href="tel:+420737878720" className="btn btn-primary">
              Objednat se: +420 737 878 720
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Equipment