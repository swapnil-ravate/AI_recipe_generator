import { NextResponse } from 'next/server';

const API_BASE = 'https://www.themealdb.com/api/json/v1/1';

export async function GET() {
    try {
        const response = await fetch(`${API_BASE}/categories.php`);
        const data = await response.json();

        return NextResponse.json(data);
    } catch (error) {
        console.error('Categories API error:', error);
        return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
    }
}
