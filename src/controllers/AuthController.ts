import { NextResponse } from 'next/server';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'ecom-jwt-secret-key-12345';

export class AuthController {
  static async handleRegister(request: Request) {
    try {
      const body = await request.json();
      const { mobile, password } = body;

      // Input validation
      if (!mobile || typeof mobile !== 'string' || mobile.trim().length < 8) {
        return NextResponse.json(
          { success: false, error: 'Mobile number must be at least 8 characters long' },
          { status: 400 }
        );
      }

      if (!password || typeof password !== 'string' || password.length < 6) {
        return NextResponse.json(
          { success: false, error: 'Password must be at least 6 characters long' },
          { status: 400 }
        );
      }

      const formattedMobile = mobile.trim();

      // Check if user already exists
      const existingUser = await UserModel.findByMobile(formattedMobile);
      if (existingUser) {
        return NextResponse.json(
          { success: false, error: 'Mobile number is already registered' },
          { status: 400 }
        );
      }

      // Hash password
      const passwordHash = await bcryptjs.hash(password, 10);

      // Create user
      const userId = await UserModel.create(formattedMobile, passwordHash);

      // Sign JWT token
      const token = jwt.sign(
        { id: userId, mobile: formattedMobile },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      return NextResponse.json({
        success: true,
        data: {
          user: {
            id: userId,
            mobile: formattedMobile
          },
          token
        }
      });
    } catch (error: any) {
      console.error('Registration Controller Error:', error);
      return NextResponse.json(
        { success: false, error: error.message || 'Internal Server Error' },
        { status: 500 }
      );
    }
  }

  static async handleLogin(request: Request) {
    try {
      const body = await request.json();
      const { mobile, password } = body;

      if (!mobile || !password) {
        return NextResponse.json(
          { success: false, error: 'Mobile number and password are required' },
          { status: 400 }
        );
      }

      const formattedMobile = mobile.trim();

      // Find user
      const user = await UserModel.findByMobile(formattedMobile);
      if (!user || !user.password) {
        return NextResponse.json(
          { success: false, error: 'Invalid mobile number or password' },
          { status: 401 }
        );
      }

      // Compare password
      const isMatch = await bcryptjs.compare(password, user.password);
      if (!isMatch) {
        return NextResponse.json(
          { success: false, error: 'Invalid mobile number or password' },
          { status: 401 }
        );
      }

      // Sign JWT token
      const token = jwt.sign(
        { id: user.id, mobile: user.mobile },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      return NextResponse.json({
        success: true,
        data: {
          user: {
            id: user.id,
            mobile: user.mobile
          },
          token
        }
      });
    } catch (error: any) {
      console.error('Login Controller Error:', error);
      return NextResponse.json(
        { success: false, error: error.message || 'Internal Server Error' },
        { status: 500 }
      );
    }
  }
}
