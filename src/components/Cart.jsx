
import { useState } from 'react';


function Cart({ cart, setCart }) {

    const [paymentSuccess, setPaymentSuccess] = useState(false);

    function increaseQuantity(id) {
        let updatedCart = cart.map((x) => {
            if (x.id === id) {
                return { ...x, quantity: x.quantity + 1 };
            }
            else {
                return x;
            }
        });

        setCart(updatedCart);
    }

    function decreaseQuantity(id) {
        let updatedCart = cart.map((x) => {
            if (x.id === id) {
                return { ...x, quantity: x.quantity - 1 };
            }
            else {
                return x;
            }
        });

        updatedCart = updatedCart.filter((x) => x.quantity > 0);

        setCart(updatedCart);
    }

    let grandTotal = cart.reduce((sum, x) => {
        return sum + (x.price * x.quantity);
    }, 0);

    function removeProduct(id) {
        let updatedCart = cart.filter((x) => x.id !== id);
        setCart(updatedCart);
    }

    let totalQuantity = cart.reduce((sum, x) => {
        return sum + x.quantity;
    }, 0);

    return (
        <div className="cart-container">

            <h1 className="cart-title">Your Shopping Cart ☕</h1>

            <div className="cart-layout">

               
                <div className="cart-products">

                    {cart.length === 0 ? (
                        <h2>Your cart is empty!</h2>
                    ) : (

                        cart.map((x) => (

                            <div className="cart-card" key={x.id}>

                                <img src={x.image} alt={x.name} />

                                <div className="cart-info">

                                    <h3>{x.name}</h3>

                                    <h4>Price: ₹{x.price}</h4>

                                    <p>Total: ₹{x.price * x.quantity}</p>

                                    <p>Weight: {x.weight}</p>

                                    <div>
                                        <button onClick={() => decreaseQuantity(x.id)}>
                                            -
                                        </button>

                                        <span>{x.quantity}</span>

                                        <button onClick={() => increaseQuantity(x.id)}>
                                            +
                                        </button>
                                    </div>

                                    <button onClick={() => removeProduct(x.id)}>
                                        Remove
                                    </button>

                                </div>

                            </div>

                        ))

                    )}

                </div>

                <div className="grand-total">

                    <h2>Order Summary</h2>

                    <p>Total Items: {totalQuantity}</p>

                    <p>Subtotal: ₹{grandTotal}</p>

                    <hr />

                    <h2>Grand Total: ₹{grandTotal}</h2>

                    <button
                        onClick={() => setPaymentSuccess(true)}
                        disabled={cart.length === 0}
                    >
                        Proceed to Payment →
                    </button>

                    {paymentSuccess && cart.length > 0 && (
                        <h2>Payment Successful! 🎉</h2>
                    )}

                </div>

            </div>

        </div>
    );
}

export default Cart;
