'use client';

import { useState } from 'react';
import { useCart } from '../../components/CartContext';
import styles from './page.module.css';

const dummyMenu = [
    { id: 1, category: 'Main Course', name: 'Heritage Special Thali', description: 'Assortment of traditional curries, rice, bread, and condiments.', price: 12.50, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=736&q=80' },
    { id: 2, category: 'Main Course', name: 'Paneer Butter Masala', description: 'Cottage cheese cooked in a rich tomato gravy.', price: 8.00, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?auto=format&fit=crop&w=687&q=80' },
    { id: 3, category: 'Breads', name: 'Garlic Naan', description: 'Freshly baked flatbread topped with garlic and butter.', price: 2.50, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1470&q=80' },
    { id: 4, category: 'Sweets', name: 'Classic Rasgulla', description: 'Soft, spongy cheese spheres soaked in light sugar syrup.', price: 3.00, image: 'https://images.unsplash.com/photo-1605807646983-377bc5a76493?auto=format&fit=crop&w=1324&q=80' },
    { id: 5, category: 'Sweets', name: 'Kesar Peda', description: 'Traditional milk fudge flavored with premium saffron.', price: 4.50, image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1470&q=80' },
    { id: 6, category: 'Sweets', name: 'Motichoor ladoo', description: 'Fine pearl-like gram flour droplets fried and sweetened.', price: 5.00, image: 'https://plus.unsplash.com/premium_photo-1663045437877-1d5756cd41e9?auto=format&fit=crop&w=1470&q=80' },
    { id: 7, category: 'Starters', name: 'Samosa Chaat', description: 'Crispy pastry topped with chickpeas and tangy chutneys.', price: 4.00, image: 'https://images.unsplash.com/photo-1626804475297-41609ea264eb?auto=format&fit=crop&w=1470&q=80' },
    { id: 8, category: 'Beverages', name: 'Mango Lassi', description: 'Refreshing sweet yogurt drink blended with ripe mangoes.', price: 3.50, image: 'https://images.unsplash.com/photo-1543883011-e4071da57530?auto=format&fit=crop&w=1470&q=80' }
];

const categories = ['All', 'Starters', 'Main Course', 'Breads', 'Rice', 'Sweets', 'Beverages'];

export default function Menu() {
    const { addToCart } = useCart();
    const [activeTab, setActiveTab] = useState('All');
    const [animatingId, setAnimatingId] = useState(null);

    const filteredMenu = activeTab === 'All'
        ? dummyMenu
        : dummyMenu.filter(item => item.category === activeTab);

    const handleAdd = (item) => {
        addToCart(item);
        setAnimatingId(item.id);
        setTimeout(() => setAnimatingId(null), 500); // Remove animation class after 500ms
    };

    return (
        <div className={styles.menuPageContainer}>
            <div className={styles.header}>
                <div className="container">
                    <div className="section-subtitle">A Culinary Journey</div>
                    <h1 className="section-title">Our Menu</h1>
                    <div className="separator"><span className="separator-icon">⟡</span></div>
                    <p className={styles.subtitle}>Discover our exquisite selection of food and sweets prepared with love.</p>
                </div>
            </div>

            <div className="container" style={{ paddingBottom: '100px' }}>
                <div className={styles.tabsContainer}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`${styles.tabBtn} ${activeTab === cat ? styles.activeTab : ''}`}
                            onClick={() => setActiveTab(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className={styles.grid}>
                    {filteredMenu.map((item) => (
                        <div key={item.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <img src={item.image} alt={item.name} className={styles.image} />
                                <div className={styles.overlayDesc}>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                            <div className={styles.content}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span className={styles.category}>{item.category}</span>
                                    <span className={styles.price}>${item.price.toFixed(2)}</span>
                                </div>
                                <h3 className={styles.itemName}>{item.name}</h3>

                                <button
                                    onClick={() => handleAdd(item)}
                                    className={`${styles.addBtn} ${animatingId === item.id ? styles.addScale : ''}`}
                                >
                                    {animatingId === item.id ? 'Added! ✓' : 'Add to Cart +'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
