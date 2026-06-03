function LinksUteis() {

    const links = [
        {
            id: 1,
            titulo: 'Portal de Transparência',
            descricao: 'Acompanhe gastos e licitações da prefeitura.',
            link: 'https://www.mogidascruzes.sp.gov.br/pesquisa?tipo=servicos&query=transparencia'
        },
            {
            id: 2,
            titulo: 'Diário Oficial',
            descricao: 'Publicações oficiais do município.',
            link: 'https://www.mogidascruzes.sp.gov.br/pesquisa?tipo=servicos&query=noticia'
        },
        {
            id: 3,
            titulo: 'Ouvidoria',
            descricao: 'Registre reclamações, sugestões e elogios.',
            link: 'https://www.mogidascruzes.sp.gov.br/pesquisa?tipo=noticias&query=ouvidoria'
        },
        {
            id: 4,
            titulo: 'Câmara Municipal',
            descricao: 'Acompanhe o trabalho dos vereadores.',
            link: 'http://www.cmmc.com.br/'
        },
        {
            id: 5,
            titulo: 'Turismo em Mogi',
            descricao: 'Teleférico, Parque Centenário e pontos turísticos.',
            link: 'https://www.mogidascruzes.sp.gov.br/pesquisa?tipo=servicos&query=turismo'
        },
    ]
        
    

    return (
        <section id="links-uteis" className="links-uteis">
            <h2>Links Úteis</h2>
            <div className=" cards-grid">

            </div>
        </section>
    )
}

export default LinksUteis