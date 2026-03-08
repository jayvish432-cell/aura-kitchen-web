import { useState } from 'react';
import './Menu.css';

const menuData = {
    appetizers: [
        {
            id: 1,
            name: "Tuna Tartare",
            description: "Avocado, yuzu ponzu, caviar, taro chips",
            price: "$24",
            image: "https://images.pexels.com/photos/1058280/pexels-photo-1058280.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 2,
            name: "Wagyu Beef Carpaccio",
            description: "Truffle aioli, parmesan crisps, micro arugula",
            price: "$28",
            image: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 3,
            name: "Roasted Bone Marrow",
            description: "Bacon jam, pickled shallots, grilled sourdough",
            price: "$26",
            image: "https://images.pexels.com/photos/1251198/pexels-photo-1251198.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 4,
            name: "Crispy Calamari",
            description: "Saffron aioli, charred lemon, squid ink dust",
            price: "$19",
            image: "https://images.pexels.com/photos/4181933/pexels-photo-4181933.jpeg?auto=compress&cs=tinysrgb&w=800"
        }
    ],
    mains: [
        {
            id: 5,
            name: "Miso Glazed Black Cod",
            description: "Bok choy, dashi broth, ginger infused bubbles",
            price: "$48",
            image: "https://images.pexels.com/photos/262897/pexels-photo-262897.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 6,
            name: "A5 Wagyu Ribeye",
            description: "Truffle potato purée, wild mushrooms, bordelaise",
            price: "$125",
            image: "https://images.pexels.com/photos/7627422/pexels-photo-7627422.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 7,
            name: "Duck Breast",
            description: "Cherry gastrique, parsnip purée, duck fat potatoes",
            price: "$42",
            image: "https://images.pexels.com/photos/1049626/pexels-photo-1049626.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 8,
            name: "Lobster Risotto",
            description: "Saffron, mascarpone, butter poached lobster tail",
            price: "$55",
            image: "https://images.pexels.com/photos/1484516/pexels-photo-1484516.jpeg?auto=compress&cs=tinysrgb&w=800"
        }
    ],
    cocktails: [
        {
            id: 9,
            name: "Smoked Old Fashioned",
            description: "Woodford Reserve, maple syrup, orange bitters, hickory smoke",
            price: "$20",
            image: "https://images.pexels.com/photos/338713/pexels-photo-338713.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 10,
            name: "Midnight Martini",
            description: "Grey Goose, espresso, Kahlua, vanilla bean",
            price: "$18",
            image: "https://images.pexels.com/photos/1183187/pexels-photo-1183187.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 11,
            name: "Golden Aura",
            description: "Empress Gin, elderflower, lemon, gold leaf",
            price: "$22",
            image: "https://images.pexels.com/photos/2480828/pexels-photo-2480828.jpeg?auto=compress&cs=tinysrgb&w=800"
        },
        {
            id: 12,
            name: "Spicy Margarita",
            description: "Casamigos Blanco, jalapeño, agave, lime, tajin rim",
            price: "$18",
            image: "https://images.pexels.com/photos/4021983/pexels-photo-4021983.jpeg?auto=compress&cs=tinysrgb&w=800"
        }
    ]
};

const Menu = () => {
    const [activeTab, setActiveTab] = useState('mains');

    return (
        <section id="menu" className="menu section">
            <div className="container">
                <div className="menu-header text-center">
                    <span className="subtitle">Culinary Artistry</span>
                    <h2>Our Menu</h2>
                    <div className="separator"></div>
                </div>

                <div className="menu-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'appetizers' ? 'active' : ''}`}
                        onClick={() => setActiveTab('appetizers')}
                    >
                        Appetizers
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'mains' ? 'active' : ''}`}
                        onClick={() => setActiveTab('mains')}
                    >
                        Mains
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'cocktails' ? 'active' : ''}`}
                        onClick={() => setActiveTab('cocktails')}
                    >
                        Cocktails
                    </button>
                </div>

                <div className="menu-grid animate-fade-in" key={activeTab}>
                    {menuData[activeTab].map((item) => (
                        <div key={item.id} className="menu-card">
                            <div className="menu-image-container">
                                <img src={item.image} alt={item.name} className="menu-image" />
                                <div className="menu-overlay">
                                    <span className="menu-price">{item.price}</span>
                                </div>
                            </div>
                            <div className="menu-details">
                                <h3 className="menu-name">{item.name}</h3>
                                <p className="menu-description">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Menu;
