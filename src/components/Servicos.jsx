import CardServico from './CardServico'

function Servicos() {
  const servicos = [
    {
      id: 1,
      titulo: 'IPTU',
      descricao: '2ª via, parcelamento e dúvidas sobre o imposto.',
      link: 'https://www.mogidascruzes.sp.gov.br/pesquisa?tipo=&query=iptu'
    },
    {
      id: 2,
      titulo: 'Saúde',
      descricao: 'Agendamento de consultas, postos de saúde e informações.',
      link: 'https://www.mogidascruzes.sp.gov.br/pesquisa?tipo=servicos&query=saude'
    },
    {
      id: 3,
      titulo: 'Carteira de Trabalho',
      descricao: 'Emissão, vagas de emprego e orientações.',
      link: 'https://www.mogidascruzes.sp.gov.br/pesquisa?tipo=servicos&query=trabalho'
    },
    {
      id: 4,
      titulo: 'Alvará de Funcionamento',
      descricao: 'Solicitação, renovação e consulta de alvará.',
      link: 'https://www.mogidascruzes.sp.gov.br/pesquisa?tipo=servicos&query=alvara'
    },
    {
      id: 5,
      titulo: 'Concursos Públicos',
      descricao: 'Editais abertos, resultados e informações.',
      link: 'https://www.mogidascruzes.sp.gov.br/pesquisa?tipo=servicos&query=concurso'
    },
    {
      id: 6,
      titulo: 'Nota Fiscal Eletrônica',
      descricao: 'Emissão de NFS-e para prestadores de serviço.',
      link: 'https://www.mogidascruzes.sp.gov.br/pesquisa?tipo=servicos&query=nota+fiscal'
    }
  ]

  return (
    <section id="servicos" className="servicos">
      <h2>Serviços Mais Procurados</h2>
      <div className="cards-grid">
        {servicos.map((servico) => (
          <CardServico
            key={servico.id}
            titulo={servico.titulo}
            descricao={servico.descricao}
            link={servico.link}
          />
        ))}
      </div>
    </section>
  )
}

export default Servicos