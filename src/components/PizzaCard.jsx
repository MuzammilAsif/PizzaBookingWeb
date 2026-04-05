function PizzaCard({pizzas}){
    return(
        <div
        style={{
            border:"1px solid #ccc",
            padding : "1rem",
            borderRadius: "10px",
            width: "200px",
        }}>
            <img src={pizzas.image} alt={pizzas.name} width="100%" height="100%"/>
            <h3>{pizzas.name}</h3>
            <p>${pizzas.price}</p>
            <button>Add To Cart</button>
        </div>
    )
}

export default PizzaCard; 