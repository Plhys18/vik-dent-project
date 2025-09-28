const About = () => {
  return (
    <div className="about-page">
      <div className="container">
        <div className="page-header">
          <h1>O nás</h1>
          <p>Stomatologická ordinace VIK-DENT v Šumperku</p>
        </div>

        <section className="about-intro">
          <div className="about-content">
            <div className="text-content">
              <h2>Vítejte v ordinaci VIK-DENT</h2>
              <p>
                Naše stomatologická ordinace se nachází v centru Šumperka
                a poskytuje komplexní zubní péči pro pacienty všech věkových kategorií.
                Disponujeme třemi moderními ordinacemi vybavených nejnovější technikou.
              </p>
              <p>
                Našim cílem je poskytovat kvalitní a šetrnou stomatologickou péči
                v příjemném a klidném prostředí. Dbáme na individuální přístup
                ke každému pacientovi a snažíme se o jejich maximální pohodlí
                během návštěvy.
              </p>
            </div>
            <div className="features-list">
              <h3>Co nabízíme</h3>
              <ul>
                <li>✓ Tři moderní ordinace</li>
                <li>✓ Zkušený a kvalifikovaný personál</li>
                <li>✓ Nejmodernější vybavení s LCD obrazovkami</li>
                <li>✓ Bezplatné parkování</li>
                <li>✓ Příjemné prostředí čekárny</li>
                <li>✓ Dětský koutek pro naše nejmenší pacienty</li>
                <li>✓ Možnost sledovat průběh léčby na obrazovce</li>
                <li>✓ Ortopantomogram pro kompletní diagnostiku</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="services-overview">
          <h2>Naše služby</h2>
          <div className="services-grid">
            <div className="service-item">
              <h3>Preventivní péče</h3>
              <p>Pravidelné kontroly, fluoridace, preventivní ošetření</p>
            </div>
            <div className="service-item">
              <h3>Konzervativní stomatologie</h3>
              <p>Léčba zubního kazu, výplně, inlay, onlay</p>
            </div>
            <div className="service-item">
              <h3>Endodoncie</h3>
              <p>Ošetření kořenových kanálků, devitalizace</p>
            </div>
            <div className="service-item">
              <h3>Chirurgická stomatologie</h3>
              <p>Extrakce zubů, drobné chirurgické výkony</p>
            </div>
            <div className="service-item">
              <h3>Dentální hygiena</h3>
              <p>Profesionální čištění, odstranění zubního kamene</p>
            </div>
            <div className="service-item">
              <h3>Dětská stomatologie</h3>
              <p>Specializovaná péče o dětské pacienty</p>
            </div>
          </div>
        </section>

        <section className="philosophy">
          <h2>Naše filosofie</h2>
          <div className="philosophy-content">
            <p>
              Věříme, že kvalitní stomatologická péče začíná důvěrou mezi lékařem
              a pacientem. Proto klademe důraz na otevřenou komunikaci, vysvětlení
              jednotlivých kroků léčby a respekt k přáním našich pacientů.
            </p>
            <p>
              Investujeme do nejmodernějšího vybavení a pravidelně se vzdělávíme
              v nejnovějších postupech, abychom vám mohli nabídnout péči
              na nejvyšší úrovni.
            </p>
          </div>
        </section>

        <section className="location-info">
          <h2>Naše ordinace</h2>
          <div className="location-details">
            <p>
              <strong>Adresa:</strong> Boženy Němcové 2771/3, 787 01 Šumperk
            </p>
            <p>
              <strong>Parkování:</strong> Bezplatné parkování přímo u ordinace
            </p>
            <p>
              <strong>Dostupnost:</strong> Ordinace se nachází v centru Šumperka
              s dobrou dostupností městskou hromadnou dopravou i autem
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default About