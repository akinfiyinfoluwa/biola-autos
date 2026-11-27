import { connectToDatabase } from '@/utils/database';
import { NextResponse } from 'next/server';
import Car from '@/models/Car';
import { NextRequest } from 'next/server';


// get all cars
export const GET = async (req: NextRequest) => {
    const { searchParams } = new URL(req.url);
    const limit = Number.parseInt(searchParams.get('limit') || '100', 10);
    try {
        await connectToDatabase();
        const allCars = await Car.find({}).limit(limit);

        return NextResponse.json(allCars, { status: 200 });
    } catch (error) {
        console.error({ error });
        return NextResponse.json('Failed to fetch all cars', { status: 500 });
    }

}