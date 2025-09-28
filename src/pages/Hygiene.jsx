const Hygiene = () => {
  const services = [
    {
      name: 'Profesionální čištění zubů',
      description: 'Kompletní odstranění zubního plaku a zabarvení pomocí ultrazvukových přístrojů a pískování.',
      duration: '45-60 minut',
      frequency: 'Každých 6 měsíců'
    },
    {
      name: 'Odstranění zubního kamene',
      description: 'Šetrné odstranění zubního kamene ultrazvukem s minimálním diskomfortem.',
      duration: '30-45 minut',
      frequency: 'Dle potřeby'
    },
    {
      name: 'Aplikace fluoridů',
      description: 'Ochranná aplikace fluoridových preparátů pro posílení zubní skloviny.',
      duration: '15-20 minut',
      frequency: 'Po každém čištění'
    },
    {
      name: 'Instruktáž ústní hygieny',
      description: 'Individuální poradenství a ukázka správných technik čištění zubů.',
      duration: '20-30 minut',
      frequency: 'Při každé návštěvě'
    }
  ]

  const benefits = [
    'Prevence zubního kazu a onemocnění dásní',
    'Odstranění zápahu z úst',
    'Bělší a zdravější zuby',
    'Zachování přirozené barvy zubů',
    'Předcházení vzniku zubního kamene',
    'Zdravější dásně',
    'Celkové zlepšení ústní hygieny'
  ]

  const process = [
    {
      step: 1,
      title: 'Vyšetření a konzultace',
      description: 'Posouzení stavu ústní dutiny a dásní, diskuse o vašich potřebách.'
    },
    {
      step: 2,
      title: 'Odstranění zubního kamene',
      description: 'Šetrné odstranění zubního kamene pomocí ultrazvukových přístrojů.'
    },
    {
      step: 3,
      title: 'Profesionální čištění',
      description: 'Hloubkové čištění zubů pomocí pískování a speciálních past.'
    },
    {
      step: 4,
      title: 'Fluoridace',
      description: 'Aplikace fluoridových preparátů pro posílení zubní skloviny.'
    },
    {
      step: 5,
      title: 'Instruktáž a doporučení',
      description: 'Ukázka správných technik čištění a doporučení vhodných pomůcek.'
    }
  ]

  return (
    <div className="hygiene-page">
      <div className="container">
        <div className="page-header">
          <h1>Dentální hygiena</h1>
          <p>Profesionální péče o zdraví vašich zubů a dásní</p>
        </div>

        <section className="intro-section">
          <div className="intro-content">
            <h2>Proč je dentální hygiena důležitá?</h2>
            <p>
              Dentální hygiena je klíčovou součástí preventivní péče o zuby a dásně.
              Pravidelné profesionální čištění zubů pomáhá předcházet vzniku zubního kazu,
              onemocnění dásní a dalších problémů ústní dutiny. I při pečlivé domácí hygieně
              se v nedostupných místech usazuje zubní kámen, který lze odstranit pouze
              profesionálně.
            </p>
          </div>
        </section>

        <section className="services-section">
          <h2>Naše služby</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <h3>{service.name}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-details">
                  <div className="detail">
                    <strong>Doba trvání:</strong> {service.duration}
                  </div>
                  <div className="detail">
                    <strong>Doporučená frekvence:</strong> {service.frequency}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="process-section">
          <h2>Jak probíhá dentální hygiena?</h2>
          <div className="process-steps">
            {process.map((item, index) => (
              <div key={index} className="process-step">
                <div className="step-number">{item.step}</div>
                <div className="step-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="benefits-section">
          <h2>Výhody pravidelné dentální hygieny</h2>
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-item">
                <div className="benefit-icon">✓</div>
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="frequency-section">
          <h2>Jak často na dentální hygienu?</h2>
          <div className="frequency-content">
            <p>
              <strong>Doporučená frekvence:</strong> Každých 6 měsíců pro běžné pacienty
            </p>
            <p>
              <strong>Častěji (každé 3-4 měsíce) doporučujeme:</strong>
            </p>
            <ul>
              <li>Pacientům s onemocněním dásní</li>
              <li>Kuřákům</li>
              <li>Diabetikům</li>
              <li>Pacientům s ortodontickými aparáty</li>
              <li>Při zvýšeném riziku zubního kazu</li>
            </ul>
          </div>
        </section>

        <section className="gift-vouchers">
          <h2>Dárkové poukazy</h2>
          <div className="voucher-content">
            <p>
              Máte možnost zakoupit dárkové poukazy na dentální hygienu.
              Ideální dárek pro vaše blízké, který investuje do jejich zdraví
              a krásy úsměvu.
            </p>
            <div className="voucher-benefits">
              <h3>Výhody dárkových poukazů:</h3>
              <ul>
                <li>Platnost 12 měsíců od zakoupení</li>
                <li>Možnost použití kdykoliv během platnosti</li>
                <li>Originální dárek pro zdraví</li>
                <li>Možnost zakoupení i pro více ošetření</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="booking-section">
          <div className="booking-box">
            <h3>Objednejte se na dentální hygienu</h3>
            <p>
              <strong>Přijímáme nové pacienty!</strong><br />
              Volejte pro objednání na dentální hygienu. Rádi vám najdeme
              vhodný termín a odpovíme na všechny vaše dotazy.
            </p>
            <a href="tel:+420737878720" className="btn btn-primary">
              Objednat se: +420 737 878 720
            </a>
            <div className="booking-info">
              <p><strong>Tip:</strong> Objednávejte se s předstihem, zejména na termíny v odpoledních hodinách a o víkendech.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Hygiene