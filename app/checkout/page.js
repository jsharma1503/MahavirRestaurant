'use client';
import { useState } from 'react';
import { useCart } from '../../components/CartContext';
import styles from './page.module.css';

export default function Checkout() {
    const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
            clearCart();
        }, 1500);
    };

    if (success) {
        return (
            <div className="container" style={{ padding: '100px 20px', textAlign: 'center', minHeight: '60vh' }}>
                <h2 style={{ color: 'var(--color-primary)' }}>Order Placed Successfully!</h2>
                <p>Thank you. Your traditional sweets and food will be with you shortly.</p>
                <button onClick={() => window.location.href = '/'} className="btn-primary" style={{ marginTop: '30px' }}>Return Home</button>
            </div>
        );
    }

    return (
        <div className={`container ${styles.checkoutContainer}`}>
            <div className={styles.cartSection}>
                <h2 className={styles.heading}>Your Order</h2>
                {cart.length === 0 ? (
                    <p>Your cart is empty.</p>
                ) : (
                    <div className={styles.cartItems}>
                        {cart.map(item => (
                            <div key={item.id} className={styles.cartItem}>
                                <div className={styles.itemInfo}>
                                    <img src={item.image} alt={item.name} className={styles.cartImage} />
                                    <div>
                                        <h4>{item.name}</h4>
                                        <p>${item.price.toFixed(2)}</p>
                                    </div>
                                </div>
                                <div className={styles.itemActions}>
                                    <input
                                        type="number"
                                        min="1"
                                        value={item.quantity}
                                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                                        className={styles.quantityInput}
                                    />
                                    <button onClick={() => removeFromCart(item.id)} className={styles.removeBtn}>Remove</button>
                                </div>
                            </div>
                        ))}
                        <div className={styles.totalRow}>
                            <h3>Total:</h3>
                            <h3>${total.toFixed(2)}</h3>
                        </div>
                    </div>
                )}
            </div>

            <div className={styles.formSection}>
                <h2 className={styles.heading}>Checkout details</h2>
                <form onSubmit={handleSubmit} className={styles.checkoutForm}>
                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label>Full Name</label>
                            <input type="text" required placeholder="John Doe" disabled={cart.length === 0} />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Phone Number</label>
                            <input type="tel" required placeholder="+977" disabled={cart.length === 0} />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Delivery Address</label>
                        <input type="text" required placeholder="Street, City" disabled={cart.length === 0} />
                    </div>

                    <div className={styles.formGroup}>
                        <label>Special Instructions</label>
                        <textarea rows="3" placeholder="Less spicy, etc..." disabled={cart.length === 0}></textarea>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Payment Method</label>
                        <select disabled={cart.length === 0}>
                            <option value="cod">Cash on Delivery</option>
                            <option value="esewa">eSewa / Digital Wallet</option>
                            <option value="card">Credit Card via Gateway</option>
                        </select>
                    </div>

                    <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={cart.length === 0 || loading}>
                        {loading ? 'Processing...' : 'Confirm Order'}
                    </button>
                </form>
            </div>
        </div>
    );
}
