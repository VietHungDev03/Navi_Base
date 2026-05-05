import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Mock user data
  const user = {
    id: '1',
    name: 'Nguyễn An',
    email: 'nguyen.an@navi.com',
    avatar: 'https://i.pravatar.cc/150?img=1',
  };

  return NextResponse.json(user, { status: 200 });
}
