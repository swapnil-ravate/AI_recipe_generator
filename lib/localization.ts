/**
 * Recipe Localization System
 * Converts foreign recipe names and cuisines to Indian-friendly alternatives
 */

// ==========================================
// RECIPE NAME MAPPINGS
// ==========================================

const RECIPE_NAME_MAPPINGS: Record<string, string> = {
    // Italian Dishes
    "Spaghetti Aglio e Olio": "Garlic Olive Oil Spaghetti",
    "Spaghetti alla Carbonara": "Creamy Egg & Bacon Pasta",
    "Chicken Alfredo": "Creamy White Sauce Chicken Pasta",
    "Fettuccine Alfredo": "Creamy White Sauce Pasta",
    "Penne Arrabiata": "Spicy Tomato Penne Pasta",
    "Pasta Carbonara": "Creamy Egg & Bacon Pasta",
    "Spaghetti Bolognese": "Meat Sauce Spaghetti",
    "Lasagna": "Layered Pasta Bake",
    "Lasagne": "Layered Pasta Bake",
    "Risotto": "Creamy Italian Rice",
    "Risotto alla Milanese": "Saffron Creamy Rice",
    "Osso Buco": "Braised Veal Shanks",
    "Saltimbocca": "Veal with Prosciutto",
    "Minestrone": "Italian Vegetable Soup",
    "Bruschetta": "Garlic Bread with Tomato Topping",
    "Caprese Salad": "Tomato Mozzarella Salad",
    "Tiramisu": "Coffee Layered Dessert",
    "Panna Cotta": "Sweet Cream Pudding",
    "Margherita Pizza": "Classic Cheese & Tomato Pizza",

    // Mexican Dishes
    "Burrito": "Stuffed Tortilla Wrap",
    "Enchilada": "Baked Tortilla Roll with Sauce",
    "Quesadilla": "Cheese-Filled Grilled Tortilla",
    "Taco": "Crispy Tortilla Shell with Filling",
    "Fajita": "Sizzling Grilled Meat with Peppers",
    "Nachos": "Tortilla Chips with Cheese & Toppings",
    "Chimichanga": "Deep-Fried Burrito",
    "Tamale": "Steamed Corn Dough Wrap",
    "Guacamole": "Avocado Dip",
    "Salsa": "Spicy Tomato Sauce",
    "Chili Con Carne": "Spicy Meat & Bean Stew",
    "Tortilla Soup": "Mexican Tomato Soup with Tortilla Strips",

    // Continental/American Dishes
    "Shepherd's Pie": "Baked Meat & Mashed Potato Casserole",
    "Cottage Pie": "Baked Beef & Mashed Potato Casserole",
    "Beef Stroganoff": "Creamy Beef with Mushrooms",
    "Chicken Pot Pie": "Creamy Chicken Pie",
    "Meatloaf": "Baked Minced Meat Loaf",
    "Clam Chowder": "Creamy Seafood Soup",
    "Coq au Vin": "Chicken Braised in Wine",
    "Beef Bourguignon": "Slow-Cooked Beef Stew in Wine",
    "Ratatouille": "Mixed Vegetable Stew",
    "Quiche": "Savory Egg Tart",
    "French Onion Soup": "Caramelized Onion Soup with Cheese",
    "Pot Roast": "Slow-Cooked Beef with Vegetables",
    "Mac and Cheese": "Macaroni in Cheese Sauce",
    "BBQ Ribs": "Barbecue Grilled Ribs",
    "Buffalo Wings": "Spicy Chicken Wings",
    "Coleslaw": "Shredded Cabbage Salad",

    // Chinese Dishes
    "Kung Pao Chicken": "Spicy Stir-Fried Chicken with Peanuts",
    "Sweet and Sour Chicken": "Tangy Sweet Chicken",
    "General Tso's Chicken": "Crispy Sweet & Spicy Chicken",
    "Mapo Tofu": "Spicy Tofu with Minced Meat",
    "Chow Mein": "Stir-Fried Noodles",
    "Lo Mein": "Soft Noodles with Vegetables",
    "Fried Rice": "Stir-Fried Rice",
    "Dim Sum": "Steamed Dumplings",
    "Spring Rolls": "Crispy Vegetable Rolls",
    "Wonton Soup": "Dumpling Soup",
    "Hot and Sour Soup": "Spicy & Tangy Soup",
    "Peking Duck": "Crispy Roasted Duck",
    "Szechuan Beef": "Spicy Stir-Fried Beef",

    // Japanese Dishes
    "Teriyaki Chicken": "Glazed Soy Sauce Chicken",
    "Tempura": "Battered Deep-Fried Vegetables/Seafood",
    "Ramen": "Japanese Noodle Soup",
    "Udon": "Thick Noodle Soup",
    "Sushi": "Vinegared Rice with Fish/Vegetables",
    "Sashimi": "Fresh Raw Fish Slices",
    "Tonkatsu": "Breaded Fried Pork Cutlet",
    "Yakitori": "Grilled Chicken Skewers",
    "Gyoza": "Pan-Fried Dumplings",

    // Thai Dishes
    "Pad Thai": "Stir-Fried Rice Noodles",
    "Tom Yum": "Spicy & Sour Soup",
    "Green Curry": "Spicy Green Coconut Curry",
    "Red Curry": "Spicy Red Coconut Curry",
    "Massaman Curry": "Mild Peanut Curry",
    "Som Tam": "Spicy Raw Papaya Salad",

    // Middle Eastern Dishes
    "Shawarma": "Spiced Meat Wrap",
    "Falafel": "Deep-Fried Chickpea Balls",
    "Hummus": "Chickpea Dip",
    "Kebab": "Grilled Meat Skewers",
    "Tabbouleh": "Parsley & Bulgur Salad",
    "Baba Ganoush": "Smoky Eggplant Dip",

    // British Dishes
    "Fish and Chips": "Battered Fish with Fried Potatoes",
    "Bangers and Mash": "Sausages with Mashed Potatoes",
    "Toad in the Hole": "Sausages in Batter",
    "Beef Wellington": "Pastry-Wrapped Beef Fillet",
    "Yorkshire Pudding": "Savory Batter Pudding",
    "Scotch Egg": "Sausage-Wrapped Boiled Egg",

    // Others
    "Paella": "Spanish Saffron Rice with Seafood",
    "Goulash": "Hungarian Meat Stew",
    "Moussaka": "Layered Eggplant & Meat Bake",
    "Schnitzel": "Breaded Fried Cutlet",
    "Pierogi": "Polish Stuffed Dumplings",
};

// ==========================================
// CUISINE MAPPINGS
// ==========================================

const CUISINE_MAPPINGS: Record<string, string> = {
    "Italian": "Italian Style",
    "Mexican": "Mexican Style",
    "Chinese": "Indo-Chinese Style",
    "American": "International Style",
    "British": "British Style",
    "French": "French Style",
    "Japanese": "Japanese Style",
    "Thai": "Thai Style",
    "Vietnamese": "Vietnamese Style",
    "Korean": "Korean Style",
    "Greek": "Mediterranean Style",
    "Spanish": "Spanish Style",
    "Turkish": "Turkish Style",
    "Lebanese": "Middle Eastern Style",
    "Moroccan": "Moroccan Style",
    "German": "European Style",
    "Irish": "European Style",
    "Polish": "European Style",
    "Russian": "European Style",
    "Canadian": "International Style",
    "Australian": "International Style",

    // Keep Indian cuisines unchanged
    "Indian": "Indian",
    "Bengali": "Bengali",
    "Punjabi": "Punjabi",
    "South Indian": "South Indian",
    "North Indian": "North Indian",
};

// ==========================================
// KEYWORD-BASED DESCRIPTIVE PATTERNS
// ==========================================

/**
 * Patterns to identify and describe dishes based on keywords
 */
const DESCRIPTIVE_PATTERNS: Array<{
    keywords: string[];
    transform: (name: string) => string;
}> = [
        {
            keywords: ["alfredo"],
            transform: (name) => name.replace(/alfredo/gi, "in Creamy White Sauce"),
        },
        {
            keywords: ["carbonara"],
            transform: (name) => name.replace(/carbonara/gi, "in Creamy Egg Sauce"),
        },
        {
            keywords: ["bolognese"],
            transform: (name) => name.replace(/bolognese/gi, "with Meat Sauce"),
        },
        {
            keywords: ["arrabiata", "arrabbiata"],
            transform: (name) => name.replace(/arrabbiata?/gi, "in Spicy Tomato Sauce"),
        },
        {
            keywords: ["pesto"],
            transform: (name) => name.replace(/pesto/gi, "with Basil Sauce"),
        },
        {
            keywords: ["marinara"],
            transform: (name) => name.replace(/marinara/gi, "in Tomato Sauce"),
        },
    ];

// ==========================================
// CORE LOCALIZATION FUNCTIONS
// ==========================================

/**
 * Check if a dish name should be localized
 * Indian dishes and already descriptive English names are skipped
 */
export function shouldLocalize(name: string, cuisine?: string): boolean {
    // Don't localize Indian cuisine
    if (cuisine && (
        cuisine.toLowerCase().includes("indian") ||
        cuisine.toLowerCase().includes("bengali") ||
        cuisine.toLowerCase().includes("punjabi")
    )) {
        return false;
    }

    // Check if name contains Indian dish keywords
    const indianKeywords = [
        "curry", "biryani", "tandoori", "tikka", "masala", "paneer",
        "dal", "naan", "roti", "samosa", "pakora", "chaat", "dosa",
        "idli", "vada", "korma", "vindaloo", "butter chicken"
    ];

    const lowerName = name.toLowerCase();
    if (indianKeywords.some(keyword => lowerName.includes(keyword))) {
        return false;
    }

    return true;
}

/**
 * Main function to localize recipe names
 */
export function localizeRecipeName(name: string, cuisine?: string): string {
    // Check if we should localize
    if (!shouldLocalize(name, cuisine)) {
        return name;
    }

    // 1. Check for exact match in mapping dictionary
    if (RECIPE_NAME_MAPPINGS[name]) {
        return RECIPE_NAME_MAPPINGS[name];
    }

    // 2. Check for case-insensitive match
    const lowerName = name.toLowerCase();
    const mappingKey = Object.keys(RECIPE_NAME_MAPPINGS).find(
        key => key.toLowerCase() === lowerName
    );
    if (mappingKey) {
        return RECIPE_NAME_MAPPINGS[mappingKey];
    }

    // 3. Try partial matching with descriptive patterns
    for (const pattern of DESCRIPTIVE_PATTERNS) {
        if (pattern.keywords.some(keyword => lowerName.includes(keyword))) {
            return pattern.transform(name);
        }
    }

    // 4. Fallback: return original name
    // (Could be enhanced with more intelligent transformations)
    return name;
}

/**
 * Localize cuisine/area names
 */
export function localizeCuisine(cuisine: string): string {
    return CUISINE_MAPPINGS[cuisine] || cuisine;
}

/**
 * Get descriptive name based on ingredients (future enhancement)
 * This can be used when we have access to ingredient lists
 */
export function getDescriptiveName(
    name: string,
    ingredients?: string[]
): string {
    // For now, just return localized name
    // Future: analyze ingredients to create better descriptions
    return localizeRecipeName(name);
}

/**
 * Batch localize multiple recipes
 */
export function localizeRecipes<T extends { strMeal: string; strArea?: string }>(
    recipes: T[]
): Array<T & { originalName?: string; originalArea?: string }> {
    return recipes.map(recipe => {
        const shouldLocalizeRecipe = shouldLocalize(recipe.strMeal, recipe.strArea);

        if (!shouldLocalizeRecipe) {
            return recipe;
        }

        const localizedName = localizeRecipeName(recipe.strMeal, recipe.strArea);
        const localizedArea = recipe.strArea ? localizeCuisine(recipe.strArea) : undefined;

        return {
            ...recipe,
            originalName: recipe.strMeal !== localizedName ? recipe.strMeal : undefined,
            strMeal: localizedName,
            originalArea: recipe.strArea !== localizedArea ? recipe.strArea : undefined,
            strArea: localizedArea,
        };
    });
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

/**
 * Check if a recipe has been localized
 */
export function isLocalized(recipe: { originalName?: string }): boolean {
    return !!recipe.originalName;
}

/**
 * Get display name with optional original name
 */
export function getDisplayName(
    localizedName: string,
    originalName?: string,
    showOriginal: boolean = false
): string {
    if (!originalName || !showOriginal) {
        return localizedName;
    }
    return `${localizedName} (${originalName})`;
}
