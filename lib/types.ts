export interface Ingredient {
    id: string;
    name: string;
    quantity?: string;
    unit?: string;
    category?: 'produce' | 'dairy' | 'meat' | 'pantry' | 'spices' | 'other';
    checked?: boolean;
}

export interface Recipe {
    id: string;
    title: string;
    description: string;
    image?: string;
    cookTime: number; // in minutes
    servings: number;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    cuisine?: string;
    ingredients: Ingredient[];
    instructions: string[];
    nutritionInfo?: {
        calories?: number;
        protein?: string;
        carbs?: string;
        fat?: string;
    };
    dietaryTags: string[]; // e.g., ['vegetarian', 'gluten-free', 'vegan']
    createdAt: Date;
    isFavorite?: boolean;
}

export interface MealPlan {
    id: string;
    name: string;
    startDate: Date;
    meals: {
        [date: string]: {
            breakfast?: Recipe;
            lunch?: Recipe;
            dinner?: Recipe;
            snacks?: Recipe[];
        };
    };
    sharedWith?: string[];
}

export interface DietaryPreferences {
    restrictions: string[]; // e.g., ['vegetarian', 'vegan', 'gluten-free', 'dairy-free']
    allergies: string[];
    cuisine: string[];
    dislikedIngredients: string[];
}

export interface UserPreferences {
    dietary: DietaryPreferences;
    savedRecipes: string[]; // recipe IDs
    mealPlans: MealPlan[];
}

export interface GroceryList {
    id: string;
    name: string;
    items: Ingredient[];
    recipes: string[]; // recipe IDs this list is based on
    createdAt: Date;
}
