import { NextRequest, NextResponse } from 'next/server';
import { ProductModel } from '@/models/Product';

export async function GET() {
  try {
    const products = await ProductModel.getAll();
    return NextResponse.json({ success: true, data: products });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Simple validation
    if (!body.name || !body.brand_id || !body.price || !body.image_url) {
      return NextResponse.json({ success: false, error: 'Missing required product fields' }, { status: 400 });
    }

    const productId = await ProductModel.create({
      brand_id: parseInt(body.brand_id),
      name: body.name,
      description: body.description || '',
      price: parseFloat(body.price),
      image_url: body.image_url,
      stock: parseInt(body.stock || 0),
      rating: parseFloat(body.rating || 5.0),
      is_new_arrival: !!body.is_new_arrival,
      items_left: body.items_left !== undefined ? parseInt(body.items_left) : null,
      sizes: body.sizes || [],
      colors: body.colors || []
    });

    return NextResponse.json({ success: true, data: { id: productId } });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create product' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id } = body;
    
    if (!id) {
      return NextResponse.json({ success: false, error: 'Product ID is required' }, { status: 400 });
    }

    await ProductModel.update(parseInt(id), {
      brand_id: parseInt(body.brand_id),
      name: body.name,
      description: body.description || '',
      price: parseFloat(body.price),
      image_url: body.image_url,
      stock: parseInt(body.stock || 0),
      rating: parseFloat(body.rating || 5.0),
      is_new_arrival: !!body.is_new_arrival,
      items_left: body.items_left !== undefined ? parseInt(body.items_left) : null,
      sizes: body.sizes || [],
      colors: body.colors || []
    });

    return NextResponse.json({ success: true, message: 'Product updated successfully' });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update product' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const idStr = searchParams.get('id');
    if (!idStr) {
      return NextResponse.json({ success: false, error: 'Product ID is required' }, { status: 400 });
    }
    const id = parseInt(idStr);
    if (isNaN(id)) {
      return NextResponse.json({ success: false, error: 'Invalid Product ID' }, { status: 400 });
    }
    await ProductModel.delete(id);
    return NextResponse.json({ success: true, message: 'Product deleted successfully' });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to delete product' },
      { status: 500 }
    );
  }
}
