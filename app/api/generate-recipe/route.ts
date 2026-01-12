import OpenAI from 'openai';
import { NextResponse } from 'next/server';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || '',
});

export async function POST(request: Request) {
    try {
        const { ingredients, dietaryRestrictions, cuisine, servings } = await request.json();

        // Check if API key is configured
        if (!process.env.OPENAI_API_KEY) {
            // Return mock recipe if no API key
            return NextResponse.json({
                recipe: generateMockRecipe(ingredients, dietaryRestrictions, cuisine),
            });
        }

        const prompt = buildRecipePrompt(ingredients, dietaryRestrictions, cuisine, servings);

        const completion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                {
                    role: 'system',
                    content: 'You are a professional chef and recipe developer. Create detailed, delicious recipes in JSON format.',
                },
                {
                    role: 'user',
                    content: prompt,
                },
            ],
            temperature: 0.8,
        });

        const recipeText = completion.choices[0].message.content || '';
        const recipe = parseRecipeResponse(recipeText, ingredients);

        return NextResponse.json({ recipe });
    } catch (error: any) {
        console.error('Recipe generation error:', error);

        // Fallback to mock recipe on error
        const { ingredients, dietaryRestrictions, cuisine } = await request.json();
        return NextResponse.json({
            recipe: generateMockRecipe(ingredients, dietaryRestrictions, cuisine),
        });
    }
}

function buildRecipePrompt(
    ingredients: string[],
    dietaryRestrictions: string[],
    cuisine: string,
    servings: number
): string {
    return `Create a detailed recipe using these ingredients: ${ingredients.join(', ')}.

Requirements:
- Servings: ${servings}
${dietaryRestrictions.length > 0 ? `- Dietary restrictions: ${dietaryRestrictions.join(', ')}` : ''}
${cuisine ? `- Cuisine type: ${cuisine}` : ''}

Please respond with a JSON object in this exact format:
{
  "title": "Recipe Name",
  "description": "Brief description",
  "cookTime": 30,
  "difficulty": "Easy|Medium|Hard",
  "ingredients": [
    {"name": "ingredient", "quantity": "1", "unit": "cup"}
  ],
  "instructions": ["Step 1", "Step 2"],
  "dietaryTags": ["vegetarian", "gluten-free"],
  "cuisine": "Italian"
}`;
}

function parseRecipeResponse(response: string, originalIngredients: string[]): any {
    try {
        // Try to extract JSON from the response
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const recipe = JSON.parse(jsonMatch[0]);
            return {
                id: Date.now().toString(),
                ...recipe,
                createdAt: new Date(),
                isFavorite: false,
            };
        }
    } catch (error) {
        console.error('Failed to parse recipe:', error);
    }

    // Fallback
    return generateMockRecipe(originalIngredients, [], '');
}

function generateMockRecipe(
    ingredients: string[],
    dietaryRestrictions: string[],
    cuisine: string
): any {
    const mainIngredient = ingredients[0] || 'chicken';

    return {
        id: Date.now().toString(),
        title: `Delicious ${mainIngredient.charAt(0).toUpperCase() + mainIngredient.slice(1)} ${cuisine || 'Dish'}`,
        description: `A wonderful recipe featuring ${ingredients.slice(0, 3).join(', ')}. Perfect for any occasion!`,
        cookTime: 30,
        servings: 4,
        difficulty: 'Medium' as const,
        cuisine: cuisine || 'International',
        ingredients: ingredients.map((ing, idx) => ({
            id: `ing-${idx}`,
            name: ing,
            quantity: '1',
            unit: 'cup',
        })),
        instructions: [
            'Prepare all ingredients and gather your cooking tools.',
            `Start by preparing the ${ingredients[0] || 'main ingredient'}.`,
            'Cook according to your preferred method until done.',
            'Season to taste and serve hot.',
            'Enjoy your delicious meal!'
        ],
        dietaryTags: dietaryRestrictions,
        nutritionInfo: {
            calories: 350,
            protein: '25g',
            carbs: '40g',
            fat: '12g',
        },
        createdAt: new Date(),
        isFavorite: false,
    };
}
