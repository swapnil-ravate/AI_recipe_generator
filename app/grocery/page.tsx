'use client';


import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useState, useEffect } from 'react';
import { Ingredient } from '@/lib/types';
import { storage } from '@/lib/storage';
import { ShoppingCart, Check, Trash2, Plus } from 'lucide-react';
import './grocery.css';

export default function GroceryPage() {
    const [groceryItems, setGroceryItems] = useState<Ingredient[]>([]);
    const [newItem, setNewItem] = useState('');

    useEffect(() => {
        loadGroceryList();
    }, []);

    const loadGroceryList = () => {
        const recipes = storage.getRecipes();
        const allIngredients: Ingredient[] = [];

        recipes.forEach((recipe) => {
            recipe.ingredients.forEach((ing) => {
                const existing = allIngredients.find(
                    (item) => item.name.toLowerCase() === ing.name.toLowerCase()
                );

                if (!existing) {
                    allIngredients.push({ ...ing, checked: false });
                }
            });
        });

        setGroceryItems(allIngredients);
    };

    const toggleItem = (id: string) => {
        setGroceryItems(
            groceryItems.map((item) =>
                item.id === id ? { ...item, checked: !item.checked } : item
            )
        );
    };

    const removeItem = (id: string) => {
        setGroceryItems(groceryItems.filter((item) => item.id !== id));
    };

    const addItem = () => {
        if (newItem.trim()) {
            const item: Ingredient = {
                id: Date.now().toString(),
                name: newItem.trim(),
                checked: false,
            };
            setGroceryItems([...groceryItems, item]);
            setNewItem('');
        }
    };

    const categorizedItems = groceryItems.reduce((acc, item) => {
        const category = item.category || 'other';
        if (!acc[category]) acc[category] = [];
        acc[category].push(item);
        return acc;
    }, {} as Record<string, Ingredient[]>);

    const categoryLabels: Record<string, string> = {
        produce: '🥬 Produce',
        dairy: '🥛 Dairy',
        meat: '🥩 Meat & Protein',
        pantry: '🥫 Pantry',
        spices: '🌶️ Spices',
        other: '🛒 Other',
    };

    return (
        <>
            <Navbar />
            <main className="container page-content">
                <div className="grocery-header">
                    <div>
                        <h1>Grocery List</h1>
                        <p className="text-secondary">
                            {groceryItems.filter((i) => i.checked).length} / {groceryItems.length} items checked
                        </p>
                    </div>
                    <button className="btn btn-primary" onClick={loadGroceryList}>
                        Generate from Recipes
                    </button>
                </div>

                <div className="add-item-section">
                    <input
                        type="text"
                        placeholder="Add a new item..."
                        value={newItem}
                        onChange={(e) => setNewItem(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addItem()}
                    />
                    <button className="btn btn-primary" onClick={addItem}>
                        <Plus size={20} />
                        Add
                    </button>
                </div>

                {groceryItems.length > 0 ? (
                    <div className="grocery-categories">
                        {Object.entries(categorizedItems).map(([category, items]) => (
                            <div key={category} className="category-section">
                                <h3 className="category-title">{categoryLabels[category] || category}</h3>
                                <div className="grocery-items">
                                    {items.map((item) => (
                                        <div
                                            key={item.id}
                                            className={`grocery-item ${item.checked ? 'checked' : ''}`}
                                        >
                                            <button
                                                className="check-btn"
                                                onClick={() => toggleItem(item.id)}
                                            >
                                                <Check size={18} />
                                            </button>
                                            <div className="item-info">
                                                <span className="item-name">{item.name}</span>
                                                {item.quantity && (
                                                    <span className="item-quantity">
                                                        {item.quantity} {item.unit}
                                                    </span>
                                                )}
                                            </div>
                                            <button
                                                className="delete-btn"
                                                onClick={() => removeItem(item.id)}
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <ShoppingCart size={64} className="empty-state-icon" />
                        <h3>No items in your grocery list</h3>
                        <p>Generate from your saved recipes or add items manually</p>
                    </div>
                )}
            </main>
            <Footer />
        </>
    );
}
