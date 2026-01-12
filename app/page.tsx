import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Sparkles, ChefHat, Calendar, ShoppingCart } from 'lucide-react';
import './page.css';

export default function Home() {
    const features = [
        {
            icon: Sparkles,
            title: 'AI Recipe Generation',
            description: 'Get personalized recipes based on your ingredients and preferences'
        },
        {
            icon: ChefHat,
            title: 'Indian & Global Recipes',
            description: 'Browse thousands of recipes with special focus on authentic Indian cuisine'
        },
        {
            icon: Calendar,
            title: 'Recipe Discovery',
            description: 'Browse thousands of recipes with smart search and filtering'
        },
        {
            icon: ShoppingCart,
            title: 'Grocery Lists',
            description: 'Auto-generate shopping lists from your meal plans'
        }
    ];

    return (
        <>
            <Navbar />
            <main className="container">
                {/* Hero Section */}
                <section className="hero">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            Your AI-Powered
                            <span className="gradient-text"> Recipe Assistant</span>
                        </h1>
                        <p className="hero-description">
                            Discover thousands of recipes including authentic Indian cuisine.
                            Transform your cooking with AI-generated recipes, smart meal planning,
                            and effortless grocery list management.
                        </p>
                        <div className="hero-actions">
                            <Link href="/browse" className="btn btn-primary btn-lg">
                                <ChefHat size={20} />
                                Browse Recipes
                            </Link>
                            <Link href="/generate" className="btn btn-secondary btn-lg">
                                <Sparkles size={20} />
                                Generate Recipe
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="features-section">
                    <h2 className="section-title">Everything you need to cook smarter</h2>
                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                                <div className="feature-icon">
                                    <feature.icon size={28} />
                                </div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA Section */}
                <section className="cta-section">
                    <div className="cta-content">
                        <h2>Ready to revolutionize your cooking?</h2>
                        <p>Start generating personalized recipes in seconds</p>
                        <Link href="/generate" className="btn btn-primary btn-lg">
                            Get Started
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
