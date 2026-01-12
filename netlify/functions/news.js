// netlify/functions/news.js
import fetch from 'node-fetch';

export async function handler(event, context) {
    const category = event.queryStringParameters?.category || 'general';
    const API_KEY = '7b03b7a6d87a4bce9df611b06a2b392e';

    try {
        const response = await fetch(
            `https://newsapi.org/v2/top-headlines?country=us&category=${category}&pageSize=5&apiKey=${API_KEY}`
        );
        const data = await response.json();

        return {
            statusCode: 200,
            body: JSON.stringify(data)
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Failed to fetch news' })
        };
    }
}
