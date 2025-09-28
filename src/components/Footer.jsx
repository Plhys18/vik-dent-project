const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>VIK-DENT</h3>
            <p>Stomatologická ordinace v Šumperku</p>
            <p>Moderní zubní péče pro celou rodinu</p>
          </div>

          <div className="footer-section">
            <h4>Kontakt</h4>
            <p>📍 Boženy Němcové 2771/3</p>
            <p>787 01 Šumperk</p>
            <p>📞 +420 737 878 720</p>
          </div>

          <div className="footer-section">
            <h4>Služby</h4>
            <p>• Stomatologická péče</p>
            <p>• Dentální hygiena</p>
            <p>• Moderní vybavení</p>
            <p>• Bezplatné parkování</p>
          </div>

          <div className="footer-section">
            <h4>Ordinační hodiny</h4>
            <p>Dle objednání</p>
            <p>Volejte pro informace</p>
            <p>Přijímáme nové pacienty</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} VIK-DENT. Všechna práva vyhrazena.</p>
          <p>Webová stránka vytvořena s využitím moderních technologií</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer