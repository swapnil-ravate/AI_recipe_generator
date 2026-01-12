'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Recipe } from '@/lib/types';
import { storage } from '@/lib/storage';
import { format, addDays, startOfWeek } from 'date-fns';
import { Calendar, Plus, Share2 } from 'lucide-react';
import './planner.css';

export default function PlannerPage() {
    const [weekStart, setWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 0 }));
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedMeal, setSelectedMeal] = useState<'breakfast' | 'lunch' | 'dinner' | null>(null);
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [mealPlan, setMealPlan] = useState<{ [key: string]: any }>({});

    const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

    useEffect(() => {
        setRecipes(storage.getRecipes());
    }, []);

    const assignRecipe = (date: Date, mealType: string, recipe: Recipe) => {
        const dateKey = format(date, 'yyyy-MM-dd');
        const updatedPlan = {
            ...mealPlan,
            [dateKey]: {
                ...mealPlan[dateKey],
                [mealType]: recipe,
            },
        };
        setMealPlan(updatedPlan);
        setSelectedDate(null);
        setSelectedMeal(null);
    };

    const shareMealPlan = () => {
        alert('Meal plan sharing feature - coming soon!');
    };

    return (
        <>
            <Navbar />
            <main className="container page-content">
                <div className="planner-header">
                    <div>
                        <h1>Meal Planner</h1>
                        <p className="text-secondary">Plan your weekly meals</p>
                    </div>
                    <button className="btn btn-primary" onClick={shareMealPlan}>
                        <Share2 size={20} />
                        Share Plan
                    </button>
                </div>

                <div className="calendar-grid">
                    {weekDays.map((day) => {
                        const dateKey = format(day, 'yyyy-MM-dd');
                        const dayPlan = mealPlan[dateKey] || {};

                        return (
                            <div key={dateKey} className="day-card">
                                <div className="day-header">
                                    <div className="day-name">{format(day, 'EEE')}</div>
                                    <div className="day-date">{format(day, 'd')}</div>
                                </div>

                                {['breakfast', 'lunch', 'dinner'].map((mealType) => (
                                    <div key={mealType} className="meal-slot">
                                        <div className="meal-label">{mealType}</div>
                                        {dayPlan[mealType] ? (
                                            <div className="meal-content">
                                                <div className="meal-name">{dayPlan[mealType].title}</div>
                                            </div>
                                        ) : (
                                            <button
                                                className="add-meal-btn"
                                                onClick={() => {
                                                    setSelectedDate(day);
                                                    setSelectedMeal(mealType as any);
                                                }}
                                            >
                                                <Plus size={16} />
                                                Add
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        );
                    })}
                </div>

                {/* Recipe Selection Modal */}
                {selectedDate && selectedMeal && (
                    <div className="modal-overlay" onClick={() => { setSelectedDate(null); setSelectedMeal(null); }}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <h3>Select a recipe for {selectedMeal}</h3>
                            <div className="recipe-selection">
                                {recipes.length > 0 ? (
                                    recipes.map((recipe) => (
                                        <div
                                            key={recipe.id}
                                            className="recipe-option"
                                            onClick={() => assignRecipe(selectedDate, selectedMeal, recipe)}
                                        >
                                            {recipe.title}
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-muted">No recipes available. Generate some first!</p>
                                )}
                            </div>
                            <button
                                className="btn btn-secondary"
                                onClick={() => { setSelectedDate(null); setSelectedMeal(null); }}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
            </main>
            <Footer />
        </>
    );
}
