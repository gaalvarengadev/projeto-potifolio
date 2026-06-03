function Emergencia () {
    
        const contatos = [
            {id:1,nome :'SAMU',telefone: '192',descricao:'Emergencias médicas'},
            {id:2,nome :'Bombeiros',telefone: '193',descricao:'Incêndios e salvamentos'},
            {id:3,nome :'Polícia Militar',telefone: '190',descricao:'Segurança pública'},
            {id:4,nome :'Defesa Civil',telefone: '199',descricao:'Desastres naturais e alagamento'},
            {id:5,nome :'Guarda Municipal',telefone: '153',descricao:'Patrulhamento e apoio'},
        ]
return (
    <section id="emergencia" className="emergencia">
        <h2>Contatos de Emergência</h2>
        <div className="emergencia-grid">
            {contatos.map((contato) => (
                <div key={contato.id} className="emergencia-card">
                    <h3>{contato.nome}</h3>
                    <p className="telefone">{contato.telefone}</p>
                    <p>{contato.descricao}</p>
                </div>
            ))}
        </div>    
    </section>
)    
}

export default Emergencia