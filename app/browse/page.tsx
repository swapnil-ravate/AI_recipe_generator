'use client';


import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import RecipeSkeleton from '@/components/RecipeSkeleton';
import { Search, Filter, ChefHat } from 'lucide-react';
import './browse.css';
import './indian-banner.css';

interface MealDBRecipe {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;
    strCategory: string;
    strArea: string;
    strInstructions?: string;
    strYoutube?: string;
    originalName?: string;  // Preserved when localized
    originalArea?: string;  // Preserved when localized
    [key: string]: any;
}

interface Category {
    idCategory: string;
    strCategory: string;
    strCategoryThumb: string;
    strCategoryDescription: string;
}

export default function BrowsePage() {
    const router = useRouter();
    const [recipes, setRecipes] = useState<MealDBRecipe[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>('');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadCategories();
        loadRecipes();
    }, []);

    const loadCategories = async () => {
        try {
            const response = await fetch('/api/categories');
            const data = await response.json();
            setCategories(data.categories || []);
        } catch (error) {
            console.error('Failed to load categories:', error);
        }
    };

    const loadRecipes = async (category?: string, search?: string, area?: string) => {
        setLoading(true);
        try {
            let url = '/api/browse-recipes';
            const params = new URLSearchParams();

            if (category) params.append('category', category);
            if (search) params.append('search', search);
            if (area) params.append('area', area);

            if (params.toString()) url += `?${params.toString()}`;

            const response = await fetch(url);
            const data = await response.json();
            setRecipes(data.meals || []);
        } catch (error) {
            console.error('Failed to load recipes:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryClick = (category: string) => {
        setSelectedCategory(category);
        setSearchQuery('');
        loadRecipes(category);
    };

    const handleIndianClick = () => {
        setSelectedCategory('Indian');
        setSearchQuery('');
        loadRecipes(undefined, undefined, 'Indian');
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setSelectedCategory('');
        if (searchQuery.trim()) {
            loadRecipes(undefined, searchQuery);
        }
    };


    const handleRecipeClick = (recipeId: string) => {
        router.push(`/browse/${recipeId}`);
    };

    return (
        <>
            <Navbar />
            <main className="container">
                {/* Search Bar */}
                <form className="search-form" onSubmit={handleSearch}>
                    <div className="search-container">
                        <Search className="search-icon" size={20} />
                        <input
                            type="text"
                            placeholder="Search for recipes..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                        />
                        <button type="submit" className="btn btn-primary">
                            Search
                        </button>
                    </div>
                </form>

                {/* Indian Food Quick Access */}
                <div className="indian-food-section">
                    <div className="indian-banner">
                        <h2>🇮🇳 Indian Cuisine</h2>
                        <p>Explore authentic Indian recipes - from biryani to tikka masala</p>
                        <button
                            className="btn btn-primary"
                            onClick={handleIndianClick}
                        >
                            View All Indian Recipes
                        </button>
                    </div>
                </div>

                {/* Categories */}
                <div className="categories-section">
                    <h3>
                        <Filter size={20} />
                        Categories
                    </h3>
                    <div className="categories-grid">
                        <button
                            className={`category-chip ${!selectedCategory ? 'active' : ''}`}
                            onClick={() => {
                                setSelectedCategory('');
                                loadRecipes();
                            }}
                        >
                            All
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat.idCategory}
                                className={`category-chip ${selectedCategory === cat.strCategory ? 'active' : ''}`}
                                onClick={() => handleCategoryClick(cat.strCategory)}
                            >
                                {cat.strCategory}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Recipes Grid */}
                {loading ? (
                    <div className="recipes-grid">
                        {Array.from({ length: 6 }).map((_, idx) => (
                            <RecipeSkeleton key={idx} />
                        ))}
                    </div>
                ) : recipes.length > 0 ? (
                    <div className="recipes-grid">
                        {recipes.map((recipe) => (
                            <div
                                key={recipe.idMeal}
                                className="recipe-card-browse"
                                onClick={() => handleRecipeClick(recipe.idMeal)}
                            >
                                <div className="recipe-image">
                                    <img src={recipe.strMealThumb} alt={recipe.strMeal} />
                                </div>
                                <div className="recipe-content">
                                    <h3 title={recipe.originalName ? `Original: ${recipe.originalName}` : recipe.strMeal}>
                                        {recipe.strMeal}
                                    </h3>
                                    {recipe.originalName && (
                                        <p className="original-name">Originally: {recipe.originalName}</p>
                                    )}
                                    <div className="recipe-meta">
                                        <span className="badge">{recipe.strCategory}</span>
                                        <span className="badge">{recipe.strArea}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <ChefHat size={48} />
                        <p>No recipes found. Try a different search or category.</p>
                    </div>
                )}
            </main>
            <Footer />
        </>
    );
}
