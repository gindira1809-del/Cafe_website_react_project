
import { useParams, useSearchParams } from 'react-router-dom';
import Cake from './Data/Cake.js'
import Coffee from './Data/Coffee.js'
import Pastery from './Data/Pastery.js'
import ColdDrinks from './Data/ColdDrinks.js'
import './Navbar.css'

function DisplayProduct({cart,setCart}) {
  const [searchparam]=useSearchParams();
  const a=searchparam.get('search');
  console.log("DisplayProduct search:",a);
  const{categoryname}=useParams();
 let data=[];

 if(categoryname=="Cake"){
  data=Cake;
 }
 else if(categoryname=="Coffee")
 {
     data=Coffee;
 }
 else if(categoryname=="Pastery"){
  data=Pastery;
 }
 else if(categoryname=="ColdDrinks"){
  data=ColdDrinks;
 }
 else{
  data=[...Cake,...Coffee,...Pastery,...ColdDrinks]
 }

 if(a){
  data=data.filter((x)=>x.name.toLowerCase().includes(a.toLowerCase()));
 }



function cartitems(i){


  let obj=data.find((n)=>n.id===(Number)(i))

 
  let exist=cart.some((o)=>o.id==obj.id)

  if(exist){
    alert("proudct already added in the cart");
  }
  else{
    alert("product added successfully");

    

    let newObj={
      ...obj,
      quantity:1
    };

    setCart([...cart,newObj]);
  }

}

 if(data.length==0){
  return <div className='product-div'><h2>product not found</h2> </div>
 }
 else{
return (
  <div className="product-grid">
    {
      data.map((x) => (
        <div className="product-card" key={x.id}>
          <img src={x.image} alt={x.name} />
          <h2>{x.name}</h2>
          <p>Price: ₹{x.price}</p>
          <p>Weight: {x.weight}</p>
          <button onClick={()=>{cartitems(x.id)}}>Add to cart</button>
        </div>
      ))
    
    }
  </div>
)
 }

}
export default DisplayProduct;
