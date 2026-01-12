'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { storage } from '@/lib/storage';
import { Recipe } from '@/lib/types';
import {
    ArrowLeft,
    Clock,
    Users,
    ChefHat,
    List,
    AlertCircle
} from 'lucide-react';
import './recipe-details.css';

export default function RecipeDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const recipeId = params.recipeId as string;

    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (recipeId) {
            loadRecipe();
        }
    }, [recipeId]);

    const loadRecipe = () => {
        setLoading(true);
        setError(null);

        try {
            // Simulate async loading for better UX
            setTimeout(() => {
                const foundRecipe = storage.getRecipeById(recipeId);

                if (foundRecipe) {
                    setRecipe(foundRecipe);
                } else {
                    setError('Recipe not found');
                }
                setLoading(false);
            }, 300);
        } catch (err) {
            setError('Failed to load recipe');
            setLoading(false);
        }
    };

    const handleBack = () => {
        router.back();
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="recipe-details-page">
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <p className="loading-text">Loading recipe...</p>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    if (error || !recipe) {
        return (
            <>
                <Navbar />
                <div className="recipe-details-page">
                    <div className="error-container">
                        <AlertCircle size={64} className="error-icon" />
                        <h2 className="error-title">Recipe Not Found</h2>
                        <p className="error-text">
                            {error || 'The recipe you\'re looking for doesn\'t exist.'}
                        </p>
                        <button onClick={handleBack} className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
                            <ArrowLeft size={20} />
                            Go Back
                        </button>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="recipe-details-page">
                <div className="recipe-details-container">
                    <button onClick={handleBack} className="back-button">
                        <ArrowLeft size={20} />
                        Back to Recipes
                    </button>

                    <div className="recipe-header">
                        <h1 className="recipe-title">{recipe.title}</h1>
                        <p className="recipe-description">{recipe.description}</p>

                        {recipe.dietaryTags && recipe.dietaryTags.length > 0 && (
                            <div className="dietary-tags">
                                {recipe.dietaryTags.map((tag, index) => (
                                    <span key={index} className="dietary-tag">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {recipe.image && (
                        <div className="recipe-image-container">
                            <img
                                src={recipe.image}
                                alt={recipe.title}
                                className="recipe-image"
                            />
                        </div>
                    )}

                    <div className="recipe-meta-grid">
                        <div className="meta-card">
                            <div className="meta-icon">
                                <Clock size={32} />
                            </div>
                            <div className="meta-label">Cook Time</div>
                            <div className="meta-value">{recipe.cookTime} min</div>
                        </div>

                        <div className="meta-card">
                            <div className="meta-icon">
                                <Users size={32} />
                            </div>
                            <div className="meta-label">Servings</div>
                            <div className="meta-value">{recipe.servings}</div>
                        </div>

                        <div className="meta-card">
                            <div className="meta-icon">
                                <ChefHat size={32} />
                            </div>
                            <div className="meta-label">Difficulty</div>
                            <div className="meta-value">{recipe.difficulty}</div>
                        </div>

                        {recipe.cuisine && (
                            <div className="meta-card">
                                <div className="meta-icon">
                                    <List size={32} />
                                </div>
                                <div className="meta-label">Cuisine</div>
                                <div className="meta-value">{recipe.cuisine}</div>
                            </div>
                        )}
                    </div>

                    <div className="recipe-content-grid">
                        <div className="section-card">
                            <h2 className="section-title">
                                <span className="section-title-icon">🥘</span>
                                Ingredients
                            </h2>
                            <ul className="ingredients-list">
                                {recipe.ingredients.map((ingredient) => (
                                    <li key={ingredient.id} className="ingredient-item">
                                        <div className="ingredient-check"></div>
                                        <span className="ingredient-text">
                                            {ingredient.quantity && ingredient.unit && (
                                                <span className="ingredient-quantity">
                                                    {ingredient.quantity} {ingredient.unit}
                                                </span>
                                            )}
                                            {ingredient.name}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="section-card">
                            <h2 className="section-title">
                                <span className="section-title-icon">📝</span>
                                Instructions
                            </h2>
                            <ol className="instructions-list">
                                {recipe.instructions.map((instruction, index) => (
                                    <li key={index} className="instruction-step">
                                        <p className="instruction-text">{instruction}</p>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>

                    {recipe.nutritionInfo && (
                        <div className="nutrition-section">
                            <h2 className="section-title">
                                <span className="section-title-icon">💪</span>
                                Nutrition Information
                            </h2>
                            <div className="nutrition-grid">
                                {recipe.nutritionInfo.calories && (
                                    <div className="nutrition-item">
                                        <div className="nutrition-label">Calories</div>
                                        <div className="nutrition-value">{recipe.nutritionInfo.calories}</div>
                                    </div>
                                )}
                                {recipe.nutritionInfo.protein && (
                                    <div className="nutrition-item">
                                        <div className="nutrition-label">Protein</div>
                                        <div className="nutrition-value">{recipe.nutritionInfo.protein}</div>
                                    </div>
                                )}
                                {recipe.nutritionInfo.carbs && (
                                    <div className="nutrition-item">
                                        <div className="nutrition-label">Carbs</div>
                                        <div className="nutrition-value">{recipe.nutritionInfo.carbs}</div>
                                    </div>
                                )}
                                {recipe.nutritionInfo.fat && (
                                    <div className="nutrition-item">
                                        <div className="nutrition-label">Fat</div>
                                        <div className="nutrition-value">{recipe.nutritionInfo.fat}</div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
}
