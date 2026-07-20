import { NextResponse } from 'next/server';
import { ProductModel, ProductFilters } from '../models/Product';
import { BrandModel } from '../models/Brand';

export class ProductController {
  static async handleGetProducts(request: Request) {
    try {
      const { searchParams } = new URL(request.url);

      const search = searchParams.get('search') || undefined;
      const sort = searchParams.get('sort') || undefined;
      
      const minPriceStr = searchParams.get('minPrice');
      const maxPriceStr = searchParams.get('maxPrice');
      const minPrice = minPriceStr ? parseFloat(minPriceStr) : undefined;
      const maxPrice = maxPriceStr ? parseFloat(maxPriceStr) : undefined;

      const brandsStr = searchParams.get('brands');
      const brands = brandsStr ? brandsStr.split(',').filter(Boolean) : undefined;

      const sizesStr = searchParams.get('sizes');
      const sizes = sizesStr ? sizesStr.split(',').filter(Boolean) : undefined;

      const colorsStr = searchParams.get('colors');
      const colors = colorsStr ? colorsStr.split(',').filter(Boolean) : undefined;

      const filters: ProductFilters = {
        brands,
        minPrice,
        maxPrice,
        sizes,
        colors,
        search,
        sort
      };

      // Get filtered products and all brands with counts
      const products = await ProductModel.getAll(filters);
      const brandsData = await BrandModel.getAllWithCounts();

      return NextResponse.json({
        success: true,
        data: {
          products,
          brands: brandsData
        }
      });
    } catch (error: any) {
      console.error('Controller Error:', error);
      return NextResponse.json(
        { success: false, error: error.message || 'Internal Server Error' },
        { status: 500 }
      );
    }
  }

  static async handleGetProductDetails(idStr: string) {
    try {
      const id = parseInt(idStr);
      if (isNaN(id)) {
        return NextResponse.json(
          { success: false, error: 'Invalid product ID' },
          { status: 400 }
        );
      }

      const product = await ProductModel.getById(id);
      if (!product) {
        return NextResponse.json(
          { success: false, error: 'Product not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        data: product
      });
    } catch (error: any) {
      console.error('Controller Error:', error);
      return NextResponse.json(
        { success: false, error: error.message || 'Internal Server Error' },
        { status: 500 }
      );
    }
  }
}
