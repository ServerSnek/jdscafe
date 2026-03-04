'use client';

import { useState } from 'react';
import styles from './MenuSection.module.css';

interface MenuItem {
  name: string;
  description: string;
  price: string;
}

interface Category {
  id: string;
  label: string;
  items: MenuItem[];
}

const menuData: Category[] = [
  {
    id: 'nasta_chaat',
    label: 'Nasta & Chaat',
    items: [
      { name: 'Thepla (2 Pcs)*', description: 'Traditional Gujarati flatbread spiced with fenugreek', price: '₹60' },
      { name: 'Sukki bhaji', description: 'Dry potato curry, simple and flavorful', price: '₹60' },
      { name: 'Aloo Paratha with curd*', description: 'Stuffed potato paratha served with fresh curd', price: '₹130' },
      { name: 'Samosa', description: 'Crispy pastry filled with spiced potatoes', price: '₹60' },
      { name: 'Cheese Handvo', description: 'Savory baked lentil cake topped with cheese', price: '₹150' },
      { name: 'Stuffed Masala Khakra', description: 'Crispy wheat cracker stuffed with spicy masala', price: '₹100' },
      { name: 'Chna Daal Chaat', description: 'Tangy and spicy chana dal mixture', price: '₹90' },
      { name: 'Basket Chaat', description: 'Edible crispy basket filled with chaat goodness', price: '₹100' },
      { name: 'SEVPURI', description: 'Crispy puris topped with potatoes, chutneys and sev', price: '₹100' },
      { name: 'DAHIPURI', description: 'Puris filled with sweet yogurt and tangy chutneys', price: '₹100' },
    ],
  },
  {
    id: 'sandwiches_bun',
    label: 'Sandwiches & Bun',
    items: [
      { name: 'Cheese Sandwich*', description: 'Classic grilled cheese sandwich', price: '₹130' },
      { name: 'Vegetable Cheese Sandwich', description: 'Fresh veggies and melting cheese slice', price: '₹130' },
      { name: 'Chocolate Sandwich*', description: 'Sweet treat loaded with rich chocolate', price: '₹130' },
      { name: 'Cheese Chutney Sandwich*', description: 'Spicy green chutney paired with cheese', price: '₹110' },
      { name: 'Cheese Chutney Toast*', description: 'Toasted version of the signature chutney cheese sandwich', price: '₹110' },
      { name: 'Mexican Cheezy Sandwich', description: 'Spicy Mexican flavors with loads of cheese', price: '₹160' },
      { name: 'Club Sandwich', description: 'Three-layered classic veggie club sandwich', price: '₹170' },
      { name: 'Bun Bun (Mix Fruits/Pineapple)', description: 'Sweet bun filled with fruit jams', price: '₹70' },
      { name: 'Chocolate Bun', description: 'Soft bun filled with chocolate goodness', price: '₹80' },
    ],
  },
  {
    id: 'pizza_maggi',
    label: 'Pizza, Maggi & More',
    items: [
      { name: 'Margherita Pizza', description: 'Classic cheese and tomato pizza (7 inch)', price: '₹170' },
      { name: 'Italian Pizza', description: 'Loaded with Italian herbs and toppings (7 inch)', price: '₹190' },
      { name: 'Panner Cheese Pizza', description: 'Spiced paneer cubes with cheese (7 inch)', price: '₹200' },
      { name: 'Cheese Loaded Fries*', description: 'Crispy french fries drenched in cheese', price: '₹120' },
      { name: 'Butter Meggi', description: 'Maggi noodles cooked with rich butter', price: '₹130' },
      { name: 'Cheese Butter Tadka Maggi', description: 'Spicy tadka maggi loaded with cheese and butter', price: '₹130' },
      { name: 'Cheese Garlic Bread (4 Pcs)', description: 'Toasted garlic bread topped with melted cheese', price: '₹130' },
      { name: 'Cheese Vada Pav', description: 'Classic Mumbai street food with a cheese twist', price: '₹70' },
      { name: 'Veg. Cheese Burger', description: 'Vegetable patty burger with cheese slice', price: '₹120' },
    ],
  },
  {
    id: 'farali_beverages',
    label: 'Farali & Beverages',
    items: [
      { name: 'Sabudana Vada (4 Pcs)', description: 'Crispy tapioca pearl fritters (Seasonal)', price: '₹90' },
      { name: 'Dahi Chevdo', description: 'Sweet and savory yogurt mix (Seasonal)', price: '₹90' },
      { name: 'Farali Aloo Paratha (With Curd)', description: 'Fasting-friendly potato paratha (Seasonal)', price: '₹100' },
      { name: 'Farali Samosa (2 Pcs)', description: 'Fasting friendly samosa variants (Seasonal)', price: '₹70' },
      { name: 'Vanela Gathiya', description: 'Classic crunchy Gujarati snack', price: '₹70' },
      { name: 'Jalebi (Pure Ghee)', description: 'Sweet, syrupy spirals fried in pure ghee', price: '₹80' },
      { name: 'Butter Milk', description: 'Cooling, spiced traditional buttermilk', price: '₹40' },
      { name: 'Curd', description: 'Fresh, full-fat plain yogurt', price: '₹30' },
    ],
  },
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('nasta_chaat');
  const activeMenu = menuData.find((c) => c.id === activeCategory)!;

  return (
    <section id="menu" className={`section ${styles.menu}`}>
      <div className="container">
        <h2 className="section-title">Our Menu</h2>
        <p className="section-subtitle">
          Crafted with care, served with love. Every item made fresh daily.
        </p>

        {/* Category tabs */}
        <div className={styles.tabs}>
          {menuData.map((cat) => (
            <button
              key={cat.id}
              className={`${styles.tab} ${activeCategory === cat.id ? styles.tabActive : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className={styles.grid} key={activeCategory}>
          {activeMenu.items.map((item, i) => (
            <div
              className={styles.card}
              key={item.name}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className={styles.cardHeader}>
                <h3 className={styles.itemName}>{item.name}</h3>
                <span className={styles.price}>{item.price}</span>
              </div>
              <p className={styles.itemDesc}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
