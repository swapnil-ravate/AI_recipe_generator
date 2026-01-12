import { NextResponse } from 'next/server';
import { localizeRecipes } from '@/lib/localization';

// TheMealDB API - Free, no API key required
const API_BASE = 'https://www.themealdb.com/api/json/v1/1';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');
        const area = searchParams.get('area');
        const search = searchParams.get('search');
        const id = searchParams.get('id');

        let url = '';

        if (id) {
            // Get recipe by ID
            url = `${API_BASE}/lookup.php?i=${id}`;
        } else if (search) {
            // Search recipes
            url = `${API_BASE}/search.php?s=${search}`;
        } else if (area) {
            // Get recipes by area/cuisine (for Indian, Chinese, etc.)
            url = `${API_BASE}/filter.php?a=${area}`;
        } else if (category) {
            // Get recipes by category
            url = `${API_BASE}/filter.php?c=${category}`;
        } else {
            // Get random recipes
            const randomRecipes = await Promise.all(
                Array.from({ length: 12 }, () =>
                    fetch(`${API_BASE}/random.php`).then(res => res.json())
                )
            );

            const recipes = randomRecipes.map(r => r.meals[0]);
            const localizedRecipes = localizeRecipes(recipes);

            return NextResponse.json({
                meals: localizedRecipes
            });
        }

        const response = await fetch(url);
        const data = await response.json();

        // Apply localization to recipes
        if (data.meals && Array.isArray(data.meals)) {
            const localizedRecipes = localizeRecipes(data.meals);
            return NextResponse.json({ ...data, meals: localizedRecipes });
        }

        return NextResponse.json(data);
    } catch (error) {
        console.error('Recipe API error:', error);
        return NextResponse.json({ error: 'Failed to fetch recipes' }, { status: 500 });
    }
}
