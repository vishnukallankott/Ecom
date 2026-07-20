import { NextRequest } from 'next/server';
import { ProductController } from '@/controllers/ProductController';

export async function GET(request: NextRequest) {
  return ProductController.handleGetProducts(request);
}
