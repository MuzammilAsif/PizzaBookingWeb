import { Link } from "react-router-dom";
import { motion } from 'framer-motion'

function Navbar(){
    return(
        <motion.nav
        initial={{y: -50, opacity: 0}}
        animate={{y: 0, opacity: 1}}
        transition={{duration: 0.5}}
        style={{
            display: "flex",
            justifyContent: "space between",
            padding: "1rem 2rem",
            background: "#111",
            color:'#fff'
        }}
        >
            <h2>Pizza</h2>
            <div
            style={{display: "flex", gap:"20px"}}
            >
                <Link to="/" style={{color:"#fff"}}>Home</Link>
                <Link to="/menu" style={{color:"#fff"}}>Menu</Link>
                <Link to="/cart" style={{color:"#fff"}}>Cart</Link>
            </div>
        </motion.nav>
    )
}

export default Navbar;