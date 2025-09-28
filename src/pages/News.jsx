const News = () => {
  const news = [
    {
      id: 1,
      date: '15. prosince 2024',
      title: 'Přijímáme nové pacienty na dentální hygienu',
      content: 'Těšíme se, že můžeme přijímat nové pacienty na dentální hygienu. Volejte pro objednání na +420 737 878 720.',
      highlight: true
    },
    {
      id: 2,
      date: '1. prosince 2024',
      title: 'Dárkové poukazy na dentální hygienu',
      content: 'Máte možnost zakoupit dárkové poukazy na dentální hygienu. Ideální vánoční dárek pro vaše blízké.'
    },
    {
      id: 3,
      date: '20. listopadu 2024',
      title: 'Modernizace vybavení ordinace',
      content: 'Dokončili jsme modernizaci našeho vybavení. Nové LCD obrazovky umožňují pacientům sledovat průběh léčby.'
    }
  ]

  return (
    <div className="news-page">
      <div className="container">
        <div className="page-header">
          <h1>Novinky</h1>
          <p>Aktuální informace z naší ordinace</p>
        </div>

        <div className="news-list">
          {news.map(item => (
            <article key={item.id} className={`news-item ${item.highlight ? 'highlight' : ''}`}>
              <div className="news-meta">
                <span className="news-date">{item.date}</span>
                {item.highlight && <span className="news-badge">Aktuální</span>}
              </div>
              <h2>{item.title}</h2>
              <p>{item.content}</p>
            </article>
          ))}
        </div>

        <div className="news-info">
          <div className="info-box">
            <h3>Chcete být informováni?</h3>
            <p>
              Pro nejnovější informace nás sledujte nebo volejte přímo
              na naši ordinaci. Rádi vám poskytneme aktuální informace
              o našich službách a možnostech objednání.
            </p>
            <a href="tel:+420737878720" className="btn btn-primary">
              Zavolat: +420 737 878 720
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default News