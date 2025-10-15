import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import RefreshTokenModel from '../models/RefreshToken';
import { PrismaClient } from '@prisma/client';

class RefreshTokenService {
  private refreshTokenModel: RefreshTokenModel;
  private jwtSecret: string;
  private refreshTokenExpiry: number = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds

  constructor(prisma: PrismaClient) {
    this.refreshTokenModel = new RefreshTokenModel(prisma);
    this.jwtSecret = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production';
  }

  /**
   * Generate a new refresh token for a user
   */
  async generateRefreshToken(userId: string): Promise<string> {
    // Generate a cryptographically secure random token
    const token = crypto.randomBytes(64).toString('hex');

    // Calculate expiry date (7 days from now)
    const expiresAt = new Date(Date.now() + this.refreshTokenExpiry);

    // Store in database
    await this.refreshTokenModel.create({
      token,
      userId,
      expiresAt
    });

    return token;
  }

  /**
   * Validate a refresh token and return user info if valid
   */
  async validateRefreshToken(token: string): Promise<{ userId: string } | null> {
    const isValid = await this.refreshTokenModel.isValid(token);
    if (!isValid) return null;

    const refreshToken = await this.refreshTokenModel.findByToken(token);
    if (!refreshToken) return null;

    return { userId: refreshToken.userId };
  }

  /**
   * Revoke a specific refresh token
   */
  async revokeRefreshToken(token: string): Promise<boolean> {
    try {
      await this.refreshTokenModel.revoke(token);
      return true;
    } catch (error) {
      console.error('Error revoking refresh token:', error);
      return false;
    }
  }

  /**
   * Revoke all refresh tokens for a user (useful for logout from all devices)
   */
  async revokeAllUserTokens(userId: string): Promise<number> {
    try {
      return await this.refreshTokenModel.revokeAllByUserId(userId);
    } catch (error) {
      console.error('Error revoking all user tokens:', error);
      return 0;
    }
  }

  /**
   * Generate new access and refresh tokens
   */
  async refreshTokens(refreshToken: string): Promise<{
    accessToken: string;
    newRefreshToken: string;
  } | null> {
    // Validate the refresh token
    const tokenData = await this.validateRefreshToken(refreshToken);
    if (!tokenData) return null;

    const { userId } = tokenData;

    // Revoke the old refresh token
    await this.revokeRefreshToken(refreshToken);

    // Generate new tokens
    const accessToken = this.generateAccessToken(userId);
    const newRefreshToken = await this.generateRefreshToken(userId);

    return {
      accessToken,
      newRefreshToken
    };
  }

  /**
   * Generate access token (JWT)
   */
  private generateAccessToken(userId: string): string {
    return jwt.sign(
      { user: userId },
      this.jwtSecret,
      { expiresIn: '15m' } // 15 minutes
    );
  }

  /**
   * Clean up expired tokens (should be called periodically)
   */
  async cleanupExpiredTokens(): Promise<number> {
    try {
      return await this.refreshTokenModel.deleteExpired();
    } catch (error) {
      console.error('Error cleaning up expired tokens:', error);
      return 0;
    }
  }

  /**
   * Get token expiry time in milliseconds
   */
  getRefreshTokenExpiry(): number {
    return this.refreshTokenExpiry;
  }
}

export default RefreshTokenService;
