/**
 * Типы схемы БД.
 *
 * Файл генерируется командой `npm run db:types` из связанного проекта Supabase.
 * Правки вручную не сохранятся — меняйте схему миграциями.
 */

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          grade: number | null
          id: string
          updated_at: string
          username: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          grade?: number | null
          id: string
          updated_at?: string
          username: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          grade?: number | null
          id?: string
          updated_at?: string
          username?: string
        }
        Relationships: [
          {
            foreignKeyName: 'profiles_id_fkey'
            columns: ['id']
            isOneToOne: true
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      user_roles: {
        Row: {
          granted_at: string
          role: Database['public']['Enums']['app_role']
          user_id: string
        }
        Insert: {
          granted_at?: string
          role?: Database['public']['Enums']['app_role']
          user_id: string
        }
        Update: {
          granted_at?: string
          role?: Database['public']['Enums']['app_role']
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'user_roles_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      user_settings: {
        Row: {
          blitz_sound: boolean
          email_notifications: boolean
          theme: string
          updated_at: string
          user_id: string
        }
        Insert: {
          blitz_sound?: boolean
          email_notifications?: boolean
          theme?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          blitz_sound?: boolean
          email_notifications?: boolean
          theme?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'user_settings_user_id_fkey'
            columns: ['user_id']
            isOneToOne: true
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: {
      public_profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          username: string
        }
        Relationships: [
          {
            foreignKeyName: 'profiles_id_fkey'
            columns: ['id']
            isOneToOne: true
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Functions: {
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_username_available: { Args: { candidate: string }; Returns: boolean }
    }
    Enums: {
      app_role: 'admin' | 'student' | 'teacher'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type AppRole = Database['public']['Enums']['app_role']
export type ProfileRow = Database['public']['Tables']['profiles']['Row']
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update']
export type UserSettingsRow = Database['public']['Tables']['user_settings']['Row']
