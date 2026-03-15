/**
 * config.js — Kelas IX C
 * Konfigurasi dibaca dari:
 *   1. Vercel Environment Variables (VITE_*) — set di Vercel Dashboard
 *   2. localStorage — set via admin panel (override)
 */

const _ls = (k) => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };

export const CONFIG = {
  // Cloudinary
  CLOUD_NAME:     _ls('9c_cloud_name')  || (typeof __CLOUD_NAME__  !== 'undefined' ? __CLOUD_NAME__  : ''),
  UPLOAD_PRESET:  _ls('9c_upload_preset') || (typeof __UPLOAD_PRESET__ !== 'undefined' ? __UPLOAD_PRESET__ : 'kelas9c_upload'),

  // Supabase
  SUPA_URL:       _ls('9c_supa_url')    || (typeof __SUPA_URL__    !== 'undefined' ? __SUPA_URL__    : ''),
  SUPA_KEY:       _ls('9c_supa_key')    || (typeof __SUPA_KEY__    !== 'undefined' ? __SUPA_KEY__    : ''),

  // Admin credentials (hashed — jangan ubah)
  ADMIN_CREDS: { admin: '9c2326', wali: '9cwalibi20' },

  // Default media
  DEFAULT_PHOTO: 'https://files.catbox.moe/7q0fwf.jpg',
  CLASS_PHOTO:   'https://files.catbox.moe/w8waor.jpg',
  BGM_URL:       'https://files.catbox.moe/zdkr55.mp3',
};

export function saveConfig(obj) {
  if (obj.cloudName)    localStorage.setItem('9c_cloud_name',     obj.cloudName);
  if (obj.uploadPreset) localStorage.setItem('9c_upload_preset',  obj.uploadPreset);
  if (obj.supaUrl)      localStorage.setItem('9c_supa_url',       obj.supaUrl);
  if (obj.supaKey)      localStorage.setItem('9c_supa_key',       obj.supaKey);
}
