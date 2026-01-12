import { Recipe } from '@/lib/types';
import { Clock, Users, ChefHat, Heart, Share2 } from 'lucide-react';
import Link from 'next/link';
import './RecipeCard.css';

interface RecipeCardProps {
    recipe: Recipe;
    onSave?: (recipe: Recipe) => void;
    onShare?: (recipe: Recipe) => void;
    onClick?: (recipe: Recipe) => void;
}

export default function RecipeCard({ recipe, onSave, onShare, onClick }: RecipeCardProps) {
    const handleCardClick = () => {
        onClick?.(recipe);
    };

    return (
        <Link href={`/recipe/${recipe.id}`} className="recipe-card-link" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="recipe-card" onClick={handleCardClick}>
                {recipe.image && (
                    <div className="recipe-card-image">
                        <img src={recipe.image} alt={recipe.title} />
                    </div>
                )}

                <div className="recipe-card-content">
                    <h3 className="recipe-card-title">{recipe.title}</h3>
                    <p className="recipe-card-description">{recipe.description}</p>

                    <div className="recipe-card-meta">
                        <div className="recipe-meta-item">
                            <Clock size={16} />
                            <span>{recipe.cookTime} min</span>
                        </div>
                        <div className="recipe-meta-item">
                            <Users size={16} />
                            <span>{recipe.servings} servings</span>
                        </div>
                        <div className="recipe-meta-item">
                            <ChefHat size={16} />
                            <span>{recipe.difficulty}</span>
                        </div>
                    </div>

                    {recipe.dietaryTags && recipe.dietaryTags.length > 0 && (
                        <div className="recipe-card-tags">
                            {recipe.dietaryTags.slice(0, 3).map((tag, index) => (
                                <span key={index} className="recipe-tag">{tag}</span>
                            ))}
                        </div>
                    )}

                    <div className="recipe-card-actions">
                        <button
                            className="icon-btn"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                onSave?.(recipe);
                            }}
                            aria-label="Save recipe"
                        >
                            <Heart
                                size={20}
                                fill={recipe.isFavorite ? 'currentColor' : 'none'}
                                className={recipe.isFavorite ? 'favorited' : ''}
                            />
                        </button>
                        <button
                            className="icon-btn"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                onShare?.(recipe);
                            }}
                            aria-label="Share recipe"
                        >
                            <Share2 size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
}
