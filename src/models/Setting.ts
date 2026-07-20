import db from '../lib/db';
import { AppSettings } from '../types';

export class SettingModel {
  static async getAll(): Promise<AppSettings> {
    const query = 'SELECT `key`, `value` FROM settings';
    const [rows] = await db.query(query);
    
    // Default fallback values
    const settings: AppSettings = {
      site_name: 'Ecom',
      announcement_bar: 'Trusted Shipping | Easy Return | Secure Shipping',
      free_shipping_threshold: '150',
      support_phone: '0501234567'
    };

    (rows as any[]).forEach(row => {
      if (row.key in settings) {
        settings[row.key as keyof AppSettings] = row.value;
      }
    });

    return settings;
  }

  static async updateAll(settingsData: Partial<AppSettings>): Promise<void> {
    const keys = Object.keys(settingsData) as (keyof AppSettings)[];
    
    for (const key of keys) {
      const value = settingsData[key];
      if (value !== undefined) {
        const query = 'INSERT INTO settings (`key`, `value`) VALUES (?, ?) ON DUPLICATE KEY UPDATE `value` = ?';
        await db.query(query, [key, value, value]);
      }
    }
  }
}
