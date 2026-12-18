
import {Link, useNavigate} from 'react-router-dom'

import './Navbar.css'



function Navbar({cart}) {


    const navigate=useNavigate();

    let totalQuantity = cart.reduce((sum, x) => {
        return sum + x.quantity;
    }, 0);

    function handleSearch(){
       
        let search=document.getElementById('search').value;
        console.log("Navbar search:",search);
        navigate(`/products?search=${search}`);
    }

    return (
        <div>
            <nav className='one'>

                <h2 className='brand'>Crème & Crumb</h2>

                <ul className='ul'>
                    <li><Link to="/home" className='link'>Home</Link></li>
                    <li><Link to="/products" className='link'>Menu</Link></li>
                    <li><Link to="/about" className='link'>About Us</Link></li>
                    <li><Link to="/contact" className='link'>Contact</Link></li>
                    <li><Link to="/products/Cart" className='link'> 🛒Cart ({totalQuantity})</Link></li>
                </ul>

                <input
                    type="text"
                    className='Navinput'
                    placeholder='cakes,coffee....'
                    id='search'
                />

                <button className='navbtn' onClick={handleSearch}>
                    Search
                </button>

            </nav>
        </div>
    )
}

export default Navbar;
