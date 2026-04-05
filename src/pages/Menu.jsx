import pizzas from '../utils/Pizzadata';
import PizzaCard from '../components/PizzaCard';

function menu(){
    return(
        <div style={{ padding: "2rem"}}>
            <h2>Our Pizzas</h2>
            <div style={{
                display: "flex",
                gap: "20px",
                flexWrap: "wrap",
                marginTop:"20px"
            }}>
                {pizzas.map((pizza) => (
                    <PizzaCard key={pizza.id} pizzas={pizza} />
                ))}
            </div>
        </div>
    )
}
export default menu;