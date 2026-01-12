import { Recipe, MealPlan, Ingredient, UserPreferences } from './types';

const STORAGE_KEYS = {
    RECIPES: 'recipe-generator-recipes',
    MEAL_PLANS: 'recipe-generator-meal-plans',
    PREFERENCES: 'recipe-generator-preferences',
    GROCERY_LISTS: 'recipe-generator-grocery-lists',
} as const;

// Helper to check if we're in browser
const isBrowser = typeof window !== 'undefined';

export const storage = {
    // Recipes
    getRecipes: (): Recipe[] => {
        if (!isBrowser) return [];
        const data = localStorage.getItem(STORAGE_KEYS.RECIPES);
        return data ? JSON.parse(data) : [];
    },

    getRecipeById: (recipeId: string): Recipe | null => {
        if (!isBrowser) return null;
        const recipes = storage.getRecipes();
        return recipes.find(r => r.id === recipeId) || null;
    },

    saveRecipe: (recipe: Recipe): void => {
        if (!isBrowser) return;
        const recipes = storage.getRecipes();
        const existingIndex = recipes.findIndex(r => r.id === recipe.id);

        if (existingIndex >= 0) {
            recipes[existingIndex] = recipe;
        } else {
            recipes.push(recipe);
        }

        localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(recipes));
    },

    deleteRecipe: (recipeId: string): void => {
        if (!isBrowser) return;
        const recipes = storage.getRecipes().filter(r => r.id !== recipeId);
        localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(recipes));
    },

    // Meal Plans
    getMealPlans: (): MealPlan[] => {
        if (!isBrowser) return [];
        const data = localStorage.getItem(STORAGE_KEYS.MEAL_PLANS);
        return data ? JSON.parse(data) : [];
    },

    saveMealPlan: (mealPlan: MealPlan): void => {
        if (!isBrowser) return;
        const plans = storage.getMealPlans();
        const existingIndex = plans.findIndex(p => p.id === mealPlan.id);

        if (existingIndex >= 0) {
            plans[existingIndex] = mealPlan;
        } else {
            plans.push(mealPlan);
        }

        localStorage.setItem(STORAGE_KEYS.MEAL_PLANS, JSON.stringify(plans));
    },

    deleteMealPlan: (planId: string): void => {
        if (!isBrowser) return;
        const plans = storage.getMealPlans().filter(p => p.id !== planId);
        localStorage.setItem(STORAGE_KEYS.MEAL_PLANS, JSON.stringify(plans));
    },

    // Preferences
    getPreferences: (): UserPreferences | null => {
        if (!isBrowser) return null;
        const data = localStorage.getItem(STORAGE_KEYS.PREFERENCES);
        return data ? JSON.parse(data) : null;
    },

    savePreferences: (preferences: UserPreferences): void => {
        if (!isBrowser) return;
        localStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify(preferences));
    },

    // Grocery Lists
    getGroceryLists: (): any[] => {
        if (!isBrowser) return [];
        const data = localStorage.getItem(STORAGE_KEYS.GROCERY_LISTS);
        return data ? JSON.parse(data) : [];
    },

    saveGroceryList: (list: any): void => {
        if (!isBrowser) return;
        const lists = storage.getGroceryLists();
        const existingIndex = lists.findIndex(l => l.id === list.id);

        if (existingIndex >= 0) {
            lists[existingIndex] = list;
        } else {
            lists.push(list);
        }

        localStorage.setItem(STORAGE_KEYS.GROCERY_LISTS, JSON.stringify(lists));
    },
};
