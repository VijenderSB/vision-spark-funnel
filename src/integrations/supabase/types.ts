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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      forum_editorial_faqs: {
        Row: {
          answer: string
          category: string
          content_origin: string
          created_at: string
          id: string
          note: string | null
          question: string
          reviewed_at: string
          sources: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          category: string
          content_origin?: string
          created_at?: string
          id: string
          note?: string | null
          question: string
          reviewed_at: string
          sources?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          answer?: string
          category?: string
          content_origin?: string
          created_at?: string
          id?: string
          note?: string | null
          question?: string
          reviewed_at?: string
          sources?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      forum_posts: {
        Row: {
          author_city: string | null
          author_email: string | null
          author_mobile: string
          author_name: string
          body: string
          created_at: string
          editorial_approved: boolean
          id: string
          otp_code: string | null
          otp_expires_at: string | null
          parent_id: string | null
          reports_count: number
          request_fingerprint: string
          source_path: string | null
          status: string
          submission_consent_at: string | null
          thread_id: string
          updated_at: string
          verification_token: string | null
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          author_city?: string | null
          author_email?: string | null
          author_mobile: string
          author_name: string
          body: string
          created_at?: string
          editorial_approved?: boolean
          id?: string
          otp_code?: string | null
          otp_expires_at?: string | null
          parent_id?: string | null
          reports_count?: number
          request_fingerprint: string
          source_path?: string | null
          status?: string
          submission_consent_at?: string | null
          thread_id: string
          updated_at?: string
          verification_token?: string | null
          verified_at?: string | null
        }
        Update: {
          author_city?: string | null
          author_email?: string | null
          author_mobile?: string
          author_name?: string
          body?: string
          created_at?: string
          editorial_approved?: boolean
          id?: string
          otp_code?: string | null
          otp_expires_at?: string | null
          parent_id?: string | null
          reports_count?: number
          request_fingerprint?: string
          source_path?: string | null
          status?: string
          submission_consent_at?: string | null
          thread_id?: string
          updated_at?: string
          verification_token?: string | null
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "forum_posts_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_posts_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "forum_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_reports: {
        Row: {
          created_at: string
          id: string
          post_id: string
          reason: string | null
          request_fingerprint: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          reason?: string | null
          request_fingerprint: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          reason?: string | null
          request_fingerprint?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_reports_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_threads: {
        Row: {
          created_at: string
          id: string
          last_post_at: string | null
          post_count: number
          scope_slug: string
          scope_type: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_post_at?: string | null
          post_count?: number
          scope_slug: string
          scope_type: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          last_post_at?: string | null
          post_count?: number
          scope_slug?: string
          scope_type?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      iol_price_enquiries: {
        Row: {
          age: number
          city: string
          created_at: string
          id: string
          iol_context: string
          mobile: string
          patient_name: string
          payment_category: string
          request_fingerprint: string
          source_path: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          age: number
          city: string
          created_at?: string
          id?: string
          iol_context: string
          mobile: string
          patient_name: string
          payment_category: string
          request_fingerprint: string
          source_path: string
          updated_at?: string
        }
        Update: {
          age?: number
          city?: string
          created_at?: string
          id?: string
          iol_context?: string
          mobile?: string
          patient_name?: string
          payment_category?: string
          request_fingerprint?: string
          source_path?: string
          updated_at?: string
        }
        Relationships: []
      }
      lead_enquiries: {
        Row: {
          age: number | null
          age_group: string | null
          cataract_status: string | null
          city: string | null
          contact_consent: boolean | null
          contact_consent_at: string | null
          created_at: string
          id: string
          insurer_panel: string | null
          mediclaim_status: string | null
          message: string | null
          mobile: string
          name: string | null
          request_fingerprint: string
          source: string
          source_path: string
          topic: string
          update_token_hash: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          age?: number | null
          age_group?: string | null
          cataract_status?: string | null
          city?: string | null
          contact_consent?: boolean | null
          contact_consent_at?: string | null
          created_at?: string
          id?: string
          insurer_panel?: string | null
          mediclaim_status?: string | null
          message?: string | null
          mobile: string
          name?: string | null
          request_fingerprint: string
          source?: string
          source_path: string
          topic: string
          update_token_hash?: string | null
          updated_at?: string | null
        }
        Update: {
          age?: number | null
          age_group?: string | null
          cataract_status?: string | null
          city?: string | null
          contact_consent?: boolean | null
          contact_consent_at?: string | null
          created_at?: string
          id?: string
          insurer_panel?: string | null
          mediclaim_status?: string | null
          message?: string | null
          mobile?: string
          name?: string | null
          request_fingerprint?: string
          source?: string
          source_path?: string
          topic?: string
          update_token_hash?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      verified_identities: {
        Row: {
          browser_token: string
          created_at: string
          email: string
          expires_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          browser_token: string
          created_at?: string
          email: string
          expires_at: string
          id?: string
        }
        Update: {
          browser_token?: string
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
