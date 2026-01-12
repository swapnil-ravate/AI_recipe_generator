'use client';


import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useState, useEffect } from 'react';
import RecipeCard from '@/components/RecipeCard';
import { Recipe } from '@/lib/types';
import { storage } from '@/lib/storage';
import { ChefHat } from 'lucide-react';
import './recipes.css';

export default function RecipesPage() {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [filter, setFilter] = useState<'all' | 'favorites'>('all');

    useEffect(() => {
        loadRecipes();
    }, []);

    const loadRecipes = () => {
        const savedRecipes = storage.getRecipes();
        setRecipes(savedRecipes);
    };

    const handleSaveRecipe = (recipe: Recipe) => {
        const updatedRecipe = { ...recipe, isFavorite: !recipe.isFavorite };
        storage.saveRecipe(updatedRecipe);
        loadRecipes();
    };

    const handleShareRecipe = (recipe: Recipe) => {
        if (navigator.share) {
            navigator.share({
                title: recipe.title,
                text: recipe.description,
                url: window.location.href,
            });
        } else {
            alert('Sharing not supported on this browser');
        }
    };

    const filteredRecipes = filter === 'favorites'
        ? recipes.filter(r => r.isFavorite)
        : recipes;

    return (
        <>
            <Navbar />
            <main className="container page-content">
                <div className="recipes-header">
                    <h1>My Recipes</h1>
                    <p className="text-secondary">All your saved and generated recipes</p>
                </div>

                <div className="recipes-filters">
                    <button
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        All Recipes ({recipes.length})
                    </button>
                    <button
                        className={`filter-btn ${filter === 'favorites' ? 'active' : ''}`}
                        onClick={() => setFilter('favorites')}
                    >
                        Favorites ({recipes.filter(r => r.isFavorite).length})
                    </button>
                </div>

                {filteredRecipes.length > 0 ? (
                    <div className="recipes-grid">
                        {filteredRecipes.map((recipe) => (
                            <RecipeCard
                                key={recipe.id}
                                recipe={recipe}
                                onSave={handleSaveRecipe}
                                onShare={handleShareRecipe}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <ChefHat size={64} className="empty-state-icon" />
                        <h3>No recipes yet</h3>
                        <p>Start by generating your first recipe!</p>
                    </div>
                )}
            </main>
            <Footer />
        </>
    );
}
