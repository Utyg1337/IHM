export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      blitz_answers: {
        Row: {
          answer: string
          is_correct: boolean
          match_id: string
          points: number
          round_id: string
          submitted_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          is_correct?: boolean
          match_id: string
          points?: number
          round_id: string
          submitted_at?: string
          user_id: string
        }
        Update: {
          answer?: string
          is_correct?: boolean
          match_id?: string
          points?: number
          round_id?: string
          submitted_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "blitz_answers_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "blitz_matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blitz_answers_round_id_fkey"
            columns: ["round_id"]
            isOneToOne: false
            referencedRelation: "blitz_rounds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blitz_answers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blitz_answers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      blitz_match_players: {
        Row: {
          correct_count: number
          joined_at: string
          last_seen_at: string
          match_id: string
          position: number
          score: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          correct_count?: number
          joined_at?: string
          last_seen_at?: string
          match_id: string
          position: number
          score?: number
          user_id: string
        }
        Update: {
          correct_count?: number
          joined_at?: string
          last_seen_at?: string
          match_id?: string
          position?: number
          score?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "blitz_match_players_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "blitz_matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blitz_match_players_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blitz_match_players_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      blitz_matches: {
        Row: {
          code: string | null
          completed_at: string | null
          created_at: string
          current_round: number
          host_id: string
          id: string
          kind: Database["public"]["Enums"]["blitz_match_kind"]
          round_count: number
          round_seconds: number
          started_at: string | null
          status: Database["public"]["Enums"]["blitz_match_status"]
        }
        ComputedFields: never
        Insert: {
          code?: string | null
          completed_at?: string | null
          created_at?: string
          current_round?: number
          host_id: string
          id?: string
          kind: Database["public"]["Enums"]["blitz_match_kind"]
          round_count?: number
          round_seconds?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["blitz_match_status"]
        }
        Update: {
          code?: string | null
          completed_at?: string | null
          created_at?: string
          current_round?: number
          host_id?: string
          id?: string
          kind?: Database["public"]["Enums"]["blitz_match_kind"]
          round_count?: number
          round_seconds?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["blitz_match_status"]
        }
        Relationships: [
          {
            foreignKeyName: "blitz_matches_host_id_fkey"
            columns: ["host_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blitz_matches_host_id_fkey"
            columns: ["host_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      blitz_queue: {
        Row: {
          enqueued_at: string
          last_seen_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          enqueued_at?: string
          last_seen_at?: string
          user_id: string
        }
        Update: {
          enqueued_at?: string
          last_seen_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "blitz_queue_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blitz_queue_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "public_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      blitz_rounds: {
        Row: {
          ends_at: string | null
          id: string
          match_id: string
          round_number: number
          started_at: string | null
          status: Database["public"]["Enums"]["blitz_round_status"]
          task_id: string
        }
        ComputedFields: never
        Insert: {
          ends_at?: string | null
          id?: string
          match_id: string
          round_number: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["blitz_round_status"]
          task_id: string
        }
        Update: {
          ends_at?: string | null
          id?: string
          match_id?: string
          round_number?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["blitz_round_status"]
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "blitz_rounds_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "blitz_matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blitz_rounds_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_session_tasks: {
        Row: {
          attempts: number
          first_answered_at: string | null
          is_correct: boolean
          position: number
          session_id: string
          solved_at: string | null
          task_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          first_answered_at?: string | null
          is_correct?: boolean
          position: number
          session_id: string
          solved_at?: string | null
          task_id: string
        }
        Update: {
          attempts?: number
          first_answered_at?: string | null
          is_correct?: boolean
          position?: number
          session_id?: string
          solved_at?: string | null
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "practice_session_tasks_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "practice_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "practice_session_tasks_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_sessions: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          solved_count: number
          status: Database["public"]["Enums"]["practice_status"]
          task_count: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          solved_count?: number
          status?: Database["public"]["Enums"]["practice_status"]
          task_count: number
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          solved_count?: number
          status?: Database["public"]["Enums"]["practice_status"]
          task_count?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "practice_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "practice_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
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
        ComputedFields: never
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
        Relationships: []
      }
      task_answers: {
        Row: {
          correct_answer: string
          created_at: string
          task_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          correct_answer: string
          created_at?: string
          task_id: string
          updated_at?: string
        }
        Update: {
          correct_answer?: string
          created_at?: string
          task_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_answers_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: true
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_attempts: {
        Row: {
          answer: string
          created_at: string
          id: string
          is_correct: boolean
          session_id: string | null
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string
          id?: string
          is_correct: boolean
          session_id?: string | null
          task_id: string
          user_id: string
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          is_correct?: boolean
          session_id?: string | null
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_attempts_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "practice_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_attempts_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_attempts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_attempts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      task_solutions: {
        Row: {
          created_at: string
          solution_md: string
          task_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          solution_md: string
          task_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          solution_md?: string
          task_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_solutions_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: true
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_topics: {
        Row: {
          created_at: string
          is_primary: boolean
          task_id: string
          topic_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          is_primary?: boolean
          task_id: string
          topic_id: string
        }
        Update: {
          created_at?: string
          is_primary?: boolean
          task_id?: string
          topic_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_topics_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_topics_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          answer_type: Database["public"]["Enums"]["task_answer_type"]
          created_at: string
          difficulty: Database["public"]["Enums"]["task_difficulty"]
          id: string
          image_url: string | null
          is_published: boolean
          slug: string
          source: string | null
          statement_md: string
          task_number: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer_type?: Database["public"]["Enums"]["task_answer_type"]
          created_at?: string
          difficulty?: Database["public"]["Enums"]["task_difficulty"]
          id?: string
          image_url?: string | null
          is_published?: boolean
          slug: string
          source?: string | null
          statement_md: string
          task_number: number
          updated_at?: string
        }
        Update: {
          answer_type?: Database["public"]["Enums"]["task_answer_type"]
          created_at?: string
          difficulty?: Database["public"]["Enums"]["task_difficulty"]
          id?: string
          image_url?: string | null
          is_published?: boolean
          slug?: string
          source?: string | null
          statement_md?: string
          task_number?: number
          updated_at?: string
        }
        Relationships: []
      }
      theory_articles: {
        Row: {
          content_md: string
          created_at: string
          description: string | null
          id: string
          is_published: boolean
          related_topic_slugs: string[]
          section_id: string
          slug: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content_md: string
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          related_topic_slugs?: string[]
          section_id: string
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          content_md?: string
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          related_topic_slugs?: string[]
          section_id?: string
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "theory_articles_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "theory_sections"
            referencedColumns: ["id"]
          },
        ]
      }
      theory_sections: {
        Row: {
          created_at: string
          description: string | null
          id: string
          slug: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      topics: {
        Row: {
          created_at: string
          description: string | null
          exam_task_numbers: number[]
          id: string
          parent_id: string | null
          slug: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          exam_task_numbers?: number[]
          id?: string
          parent_id?: string | null
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          exam_task_numbers?: number[]
          id?: string
          parent_id?: string | null
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "topics_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          granted_at: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          granted_at?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          granted_at?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_profiles"
            referencedColumns: ["id"]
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
        ComputedFields: never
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
            foreignKeyName: "user_settings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_settings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "public_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      public_profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          display_name: string | null
          id: string | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          display_name?: string | null
          id?: string | null
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          display_name?: string | null
          id?: string | null
          username?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      answers_match: {
        Args: { expected: string; given: string }
        Returns: boolean
      }
      blitz_activate_round: {
        Args: { p_match_id: string; p_round: number }
        Returns: undefined
      }
      blitz_close_stale_matches: {
        Args: { p_user_id: string }
        Returns: undefined
      }
      blitz_seed_rounds: { Args: { p_match_id: string }; Returns: undefined }
      cancel_blitz_match: { Args: { p_match_id: string }; Returns: Json }
      check_task_answer: {
        Args: { answer: string; task_id: string }
        Returns: Json
      }
      create_blitz_room: { Args: Record<PropertyKey, never>; Returns: Json }
      enter_blitz_queue: { Args: Record<PropertyKey, never>; Returns: string }
      finish_practice_session: { Args: { p_session_id: string }; Returns: Json }
      get_blitz_match: { Args: { p_match_id: string }; Returns: Json }
      get_my_achievements: {
        Args: Record<PropertyKey, never>
        Returns: {
          code: string
          description: string
          earned: boolean
          progress: number
          target: number
          title: string
        }[]
      }
      get_my_blitz_matches: {
        Args: { p_limit?: number }
        Returns: {
          id: string
          kind: Database["public"]["Enums"]["blitz_match_kind"]
          my_score: number
          opponent_name: string
          opponent_score: number
          played_at: string
          result: string
          status: Database["public"]["Enums"]["blitz_match_status"]
        }[]
      }
      get_my_practice_sessions: {
        Args: { p_limit?: number }
        Returns: {
          completed_at: string
          created_at: string
          id: string
          solved_count: number
          status: Database["public"]["Enums"]["practice_status"]
          task_count: number
        }[]
      }
      get_my_practice_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      get_my_statistics: { Args: Record<PropertyKey, never>; Returns: Json }
      get_my_task_number_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          accuracy: number
          attempts: number
          correct_attempts: number
          solved_tasks: number
          task_number: number
        }[]
      }
      get_practice_session: { Args: { p_session_id: string }; Returns: Json }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_blitz_participant: { Args: { p_match_id: string }; Returns: boolean }
      is_username_available: { Args: { candidate: string }; Returns: boolean }
      join_blitz_room: { Args: { p_code: string }; Returns: string }
      leave_blitz_queue: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      normalize_answer: { Args: { value: string }; Returns: string }
      reveal_task_answer: {
        Args: { p_task_id: string; p_wrong_attempts: number }
        Returns: Json
      }
      search_tasks: {
        Args: {
          p_difficulty?: Database["public"]["Enums"]["task_difficulty"]
          p_page?: number
          p_page_size?: number
          p_query?: string
          p_task_number?: number
          p_topic_slug?: string
        }
        Returns: {
          difficulty: Database["public"]["Enums"]["task_difficulty"]
          id: string
          image_url: string
          slug: string
          source: string
          statement_md: string
          task_number: number
          topics: Json
          total_count: number
        }[]
      }
      start_blitz_match: { Args: { p_match_id: string }; Returns: Json }
      start_practice_session: {
        Args: {
          p_difficulty?: Database["public"]["Enums"]["task_difficulty"]
          p_size?: number
          p_task_number?: number
          p_topic_slug?: string
        }
        Returns: string
      }
      submit_blitz_answer: {
        Args: { p_answer: string; p_match_id: string }
        Returns: Json
      }
      submit_practice_answer: {
        Args: { p_answer: string; p_session_id: string; p_task_id: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "student" | "teacher" | "admin"
      blitz_match_kind: "quick" | "private"
      blitz_match_status: "waiting" | "active" | "completed" | "cancelled"
      blitz_round_status: "pending" | "active" | "finished"
      practice_status: "active" | "completed" | "abandoned"
      task_answer_type: "integer" | "decimal" | "fraction" | "text"
      task_difficulty: "basic" | "advanced" | "expert"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      app_role: ["student", "teacher", "admin"],
      blitz_match_kind: ["quick", "private"],
      blitz_match_status: ["waiting", "active", "completed", "cancelled"],
      blitz_round_status: ["pending", "active", "finished"],
      practice_status: ["active", "completed", "abandoned"],
      task_answer_type: ["integer", "decimal", "fraction", "text"],
      task_difficulty: ["basic", "advanced", "expert"],
    },
  },
} as const
