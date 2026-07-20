import { NextRequest, NextResponse } from 'next/server';
import { BrandModel } from '@/models/Brand';

export async function GET() {
  try {
    const brands = await BrandModel.getAllWithCounts();
    return NextResponse.json({ success: true, data: brands });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch brands' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, logo_url } = await request.json();
    if (!name || name.trim() === '') {
      return NextResponse.json({ success: false, error: 'Brand name is required' }, { status: 400 });
    }
    const brandId = await BrandModel.create(name, logo_url);
    return NextResponse.json({ success: true, data: { id: brandId } });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create brand' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { id, name, logo_url } = await request.json();
    if (!id) {
      return NextResponse.json({ success: false, error: 'Brand ID is required' }, { status: 400 });
    }
    if (!name || name.trim() === '') {
      return NextResponse.json({ success: false, error: 'Brand name is required' }, { status: 400 });
    }
    await BrandModel.update(id, name, logo_url);
    return NextResponse.json({ success: true, message: 'Brand updated successfully' });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update brand' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const idStr = searchParams.get('id');
    if (!idStr) {
      return NextResponse.json({ success: false, error: 'Brand ID is required' }, { status: 400 });
    }
    const id = parseInt(idStr);
    if (isNaN(id)) {
      return NextResponse.json({ success: false, error: 'Invalid Brand ID' }, { status: 400 });
    }
    await BrandModel.delete(id);
    return NextResponse.json({ success: true, message: 'Brand deleted successfully' });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to delete brand' },
      { status: 500 }
    );
  }
}
