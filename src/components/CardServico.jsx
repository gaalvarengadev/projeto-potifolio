function CardSevico({titulo,descricao,link}) {
    return (
        <a href={link} target="_blank" rel="noopener noreferrer" className="card-servico">
            <h3>{titulo}</h3>
            <p>{descricao}</p>
            <span className="card-link">Acessar →</span>
        </a>
        
    )
}

export default CardSevico


{/**Props de componente :Titulo,Descricao e Link */}