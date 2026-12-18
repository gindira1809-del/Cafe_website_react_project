import { Link,Outlet } from 'react-router-dom'
function Products() {
  return (
    <div className="products">

    
      <ul>

        <li><Link to="Cake">Cake</Link></li>
        <li><Link to= "Coffee">Coffee</Link></li>
        <li><Link to="Pastery">Pastery</Link></li>
        <li><Link to="ColdDrinks">ColdDrinks</Link></li>
      </ul>
      <Outlet/>
    </div>
  )
}

export default Products
