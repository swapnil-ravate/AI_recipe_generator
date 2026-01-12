'use client';


import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useState } from 'react';
import RecipeCard from '@/components/RecipeCard';
import { Recipe } from '@/lib/types';
import { storage } from '@/lib/storage';
import { Sparkles, Plus, X, Loader2 } from 'lucide-react';
import './generate.css';

export default function GeneratePage() {
    const [ingredients, setIngredients] = useState<string[]>([]);
    const [currentIngredient, setCurrentIngredient] = useState('');
    const [dietaryRestrictions, setDietaryRestrictions] = useState<string[]>([]);
    const [cuisine, setCuisine] = useState('');
    const [servings, setServings] = useState(4);
    const [loading, setLoading] = useState(false);
    const [generatedRecipe, setGeneratedRecipe] = useState<Recipe | null>(null);

    const dietaryOptions = [
        'vegetarian',
        'vegan',
        'gluten-free',
        'dairy-free',
        'keto',
        'paleo',
    ];

    const addIngredient = () => {
        if (currentIngredient.trim() && !ingredients.includes(currentIngredient.trim())) {
            setIngredients([...ingredients, currentIngredient.trim()]);
            setCurrentIngredient('');
        }
    };

    const removeIngredient = (index: number) => {
        setIngredients(ingredients.filter((_, i) => i !== index));
    };

    const toggleDietary = (option: string) => {
        if (dietaryRestrictions.includes(option)) {
            setDietaryRestrictions(dietaryRestrictions.filter(d => d !== option));
        } else {
            setDietaryRestrictions([...dietaryRestrictions, option]);
        }
    };

    const generateRecipe = async () => {
        if (ingredients.length === 0) {
            alert('Please add at least one ingredient');
            return;
        }

        setLoading(true);
        try {
            const response = await fetch('/api/generate-recipe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ingredients,
                    dietaryRestrictions,
                    cuisine,
                    servings,
                }),
            });

            const data = await response.json();
            setGeneratedRecipe(data.recipe);
        } catch (error) {
            console.error('Failed to generate recipe:', error);
            alert('Failed to generate recipe. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const saveRecipe = (recipe: Recipe) => {
        const updatedRecipe = { ...recipe, isFavorite: !recipe.isFavorite };
        storage.saveRecipe(updatedRecipe);
        setGeneratedRecipe(updatedRecipe);
    };

    return (
        <>
            <Navbar />
            <main className="container page-content">
                <div className="generate-header">
                    <h1>Generate Recipe</h1>
                    <p className="text-secondary">
                        Tell us what ingredients you have and we'll create a custom recipe for you
                    </p>
                </div>

                <div className="generate-layout">
                    {/* Input Section */}
                    <div className="generate-form">
                        {/* Ingredients */}
                        <div className="form-section">
                            <label className="form-label">Ingredients</label>
                            <div className="ingredient-input">
                                <input
                                    type="text"
                                    placeholder="Add an ingredient..."
                                    value={currentIngredient}
                                    onChange={(e) => setCurrentIngredient(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && addIngredient()}
                                />
                                <button className="btn btn-primary" onClick={addIngredient}>
                                    <Plus size={20} />
                                </button>
                            </div>
                            <div className="ingredient-tags">
                                {ingredients.map((ing, idx) => (
                                    <div key={idx} className="ingredient-tag">
                                        {ing}
                                        <button onClick={() => removeIngredient(idx)}>
                                            <X size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Dietary Restrictions */}
                        <div className="form-section">
                            <label className="form-label">Dietary Restrictions</label>
                            <div className="dietary-options">
                                {dietaryOptions.map((option) => (
                                    <button
                                        key={option}
                                        className={`dietary-btn ${dietaryRestrictions.includes(option) ? 'active' : ''
                                            }`}
                                        onClick={() => toggleDietary(option)}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Cuisine & Servings */}
                        <div className="form-row">
                            <div className="form-section">
                                <label className="form-label">Cuisine (Optional)</label>
                                <input
                                    type="text"
                                    placeholder="Italian, Mexican, Indian..."
                                    value={cuisine}
                                    onChange={(e) => setCuisine(e.target.value)}
                                />
                            </div>

                            <div className="form-section">
                                <label className="form-label">Servings</label>
                                <input
                                    type="number"
                                    min="1"
                                    max="12"
                                    value={servings}
                                    onChange={(e) => setServings(parseInt(e.target.value))}
                                />
                            </div>
                        </div>

                        {/* Generate Button */}
                        <button
                            className="btn btn-primary btn-lg generate-btn"
                            onClick={generateRecipe}
                            disabled={loading || ingredients.length === 0}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="loading-spinner" size={20} />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={20} />
                                    Generate Recipe
                                </>
                            )}
                        </button>
                    </div>

                    {/* Result Section */}
                    <div className="generate-result">
                        {generatedRecipe ? (
                            <div className="result-card">
                                <RecipeCard
                                    recipe={generatedRecipe}
                                    onSave={saveRecipe}
                                    onClick={() => { }}
                                />

                                {/* Recipe Details */}
                                <div className="recipe-details">
                                    <h3>Ingredients</h3>
                                    <ul className="ingredients-list">
                                        {generatedRecipe.ingredients.map((ing, idx) => (
                                            <li key={idx}>
                                                {ing.quantity} {ing.unit} {ing.name}
                                            </li>
                                        ))}
                                    </ul>

                                    <h3>Instructions</h3>
                                    <ol className="instructions-list">
                                        {generatedRecipe.instructions.map((step, idx) => (
                                            <li key={idx}>{step}</li>
                                        ))}
                                    </ol>
                                </div>
                            </div>
                        ) : (
                            <div className="empty-state">
                                <Sparkles size={48} className="empty-state-icon" />
                                <p>Your generated recipe will appear here</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
