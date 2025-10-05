import { getUpdatedData } from '@/lib/data';
import {NextResponse} from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const tokenAddress = searchParams.get('tokenAddress');

  if (!tokenAddress) {
    return NextResponse.json({ error: 'tokenAddress is required' }, { status: 400 });
  }

  try {
    const data = getUpdatedData(tokenAddress);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to get data' }, { status: 500 });
  }
}
