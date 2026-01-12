'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
    ArrowLeft,
    Clock,
    ChefHat,
    AlertCircle,
    Globe
} from 'lucide-react';
import '../../recipe/[recipeId]/recipe-details.css';

interface MealDBRecipe {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;
    strCategory: string;
    strArea: string;
    strInstructions?: string;
    strYoutube?: string;
    originalName?: string;
    originalArea?: string;
    [key: string]: any;
}

export default function BrowseRecipeDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const recipeId = params.recipeId as string;

    const [recipe, setRecipe] = useState<MealDBRecipe | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (recipeId) {
            loadRecipe();
        }
    }, [recipeId]);

    const loadRecipe = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`/api/browse-recipes?id=${recipeId}`);
            const data = await response.json();

            if (data.meals && data.meals.length > 0) {
                setRecipe(data.meals[0]);
            } else {
                setError('Recipe not found');
            }
            setLoading(false);
        } catch (err) {
            setError('Failed to load recipe');
            setLoading(false);
        }
    };

    const getIngredients = (recipe: MealDBRecipe) => {
        const ingredients = [];
        for (let i = 1; i <= 20; i++) {
            const ingredient = recipe[`strIngredient${i}`];
            const measure = recipe[`strMeasure${i}`];
            if (ingredient && ingredient.trim()) {
                ingredients.push({ ingredient, measure });
            }
        }
        return ingredients;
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

    const ingredients = getIngredients(recipe);
    const instructions = recipe.strInstructions?.split('\n').filter(i => i.trim()) || [];

    return (
        <>
            <Navbar />
            <div className="recipe-details-page">
                <div className="recipe-details-container">
                    <button onClick={handleBack} className="back-button">
                        <ArrowLeft size={20} />
                        Back to Browse
                    </button>

                    <div className="recipe-header">
                        <h1 className="recipe-title">{recipe.strMeal}</h1>
                        {recipe.originalName && (
                            <p className="subtitle" style={{ fontSize: '1rem', color: 'var(--color-text-muted)', fontStyle: 'italic', marginTop: '0.5rem' }}>
                                Originally: {recipe.originalName}
                            </p>
                        )}

                        <div className="dietary-tags">
                            {recipe.strCategory && (
                                <span className="dietary-tag">{recipe.strCategory}</span>
                            )}
                            {recipe.strArea && (
                                <span className="dietary-tag">{recipe.strArea}</span>
                            )}
                        </div>
                    </div>

                    {recipe.strMealThumb && (
                        <div className="recipe-image-container">
                            <img
                                src={recipe.strMealThumb}
                                alt={recipe.strMeal}
                                className="recipe-image"
                            />
                        </div>
                    )}

                    <div className="recipe-meta-grid">
                        <div className="meta-card">
                            <div className="meta-icon">
                                <ChefHat size={32} />
                            </div>
                            <div className="meta-label">Category</div>
                            <div className="meta-value">{recipe.strCategory}</div>
                        </div>

                        <div className="meta-card">
                            <div className="meta-icon">
                                <Globe size={32} />
                            </div>
                            <div className="meta-label">Cuisine</div>
                            <div className="meta-value">{recipe.strArea}</div>
                        </div>
                    </div>

                    <div className="recipe-content-grid">
                        <div className="section-card">
                            <h2 className="section-title">
                                <span className="section-title-icon">🥘</span>
                                Ingredients
                            </h2>
                            <ul className="ingredients-list">
                                {ingredients.map((item, index) => (
                                    <li key={index} className="ingredient-item">
                                        <div className="ingredient-check"></div>
                                        <span className="ingredient-text">
                                            {item.measure && (
                                                <span className="ingredient-quantity">
                                                    {item.measure}
                                                </span>
                                            )}
                                            {item.ingredient}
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
                            <div className="instruction-text" style={{ padding: '1rem', lineHeight: '1.8' }}>
                                {recipe.strInstructions}
                            </div>
                        </div>
                    </div>

                    {recipe.strYoutube && (
                        <div className="section-card" style={{ textAlign: 'center' }}>
                            <h2 className="section-title" style={{ justifyContent: 'center' }}>
                                <span className="section-title-icon">🎥</span>
                                Video Tutorial
                            </h2>
                            <a
                                href={recipe.strYoutube}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                            >
                                Watch on YouTube
                            </a>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
}
