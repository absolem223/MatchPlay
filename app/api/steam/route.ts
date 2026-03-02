import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const steamid = searchParams.get('steamid');
    const apiKey = process.env.STEAM_API_KEY;

    if (!steamid || !apiKey) {
        return NextResponse.json({ error: 'Missing steamid or API Key' }, { status: 400 });
    }

    try {
        const response = await fetch(
            `http://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/?key=${apiKey}&steamid=${steamid}&format=json&include_appinfo=1`
        );
        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch from Steam' }, { status: 500 });
    }
}
