import { NextResponse } from 'next/server';
import { SettingModel } from '@/models/Setting';

export async function GET() {
  try {
    const settings = await SettingModel.getAll();
    return NextResponse.json({ success: true, data: settings });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch settings' },
      { status: 500 }
    );
  }
}
