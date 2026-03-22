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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      announcements: {
        Row: {
          content: string
          created_at: string | null
          created_by: string | null
          department: string | null
          expires_at: string | null
          id: string
          is_active: boolean | null
          target_role: Database["public"]["Enums"]["app_role"] | null
          title: string
        }
        Insert: {
          content: string
          created_at?: string | null
          created_by?: string | null
          department?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          target_role?: Database["public"]["Enums"]["app_role"] | null
          title: string
        }
        Update: {
          content?: string
          created_at?: string | null
          created_by?: string | null
          department?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          target_role?: Database["public"]["Enums"]["app_role"] | null
          title?: string
        }
        Relationships: []
      }
      chatbot_queries: {
        Row: {
          category: Database["public"]["Enums"]["query_category"]
          created_at: string | null
          id: string
          query_text: string
          resolution_status: string | null
          resolved_at: string | null
          response_text: string | null
          user_id: string | null
          user_role: Database["public"]["Enums"]["app_role"] | null
        }
        Insert: {
          category: Database["public"]["Enums"]["query_category"]
          created_at?: string | null
          id?: string
          query_text: string
          resolution_status?: string | null
          resolved_at?: string | null
          response_text?: string | null
          user_id?: string | null
          user_role?: Database["public"]["Enums"]["app_role"] | null
        }
        Update: {
          category?: Database["public"]["Enums"]["query_category"]
          created_at?: string | null
          id?: string
          query_text?: string
          resolution_status?: string | null
          resolved_at?: string | null
          response_text?: string | null
          user_id?: string | null
          user_role?: Database["public"]["Enums"]["app_role"] | null
        }
        Relationships: []
      }
      course_registrations: {
        Row: {
          academic_year: string
          course_id: string
          grade: string | null
          grade_points: number | null
          id: string
          registered_at: string | null
          semester: number
          status: string | null
          student_id: string
        }
        Insert: {
          academic_year: string
          course_id: string
          grade?: string | null
          grade_points?: number | null
          id?: string
          registered_at?: string | null
          semester: number
          status?: string | null
          student_id: string
        }
        Update: {
          academic_year?: string
          course_id?: string
          grade?: string | null
          grade_points?: number | null
          id?: string
          registered_at?: string | null
          semester?: number
          status?: string | null
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_registrations_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_registrations_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          course_code: string
          course_name: string
          created_at: string | null
          credits: number
          department: string
          description: string | null
          faculty_id: string | null
          id: string
          semester: number
        }
        Insert: {
          course_code: string
          course_name: string
          created_at?: string | null
          credits: number
          department: string
          description?: string | null
          faculty_id?: string | null
          id?: string
          semester: number
        }
        Update: {
          course_code?: string
          course_name?: string
          created_at?: string | null
          credits?: number
          department?: string
          description?: string | null
          faculty_id?: string | null
          id?: string
          semester?: number
        }
        Relationships: [
          {
            foreignKeyName: "courses_faculty_id_fkey"
            columns: ["faculty_id"]
            isOneToOne: false
            referencedRelation: "faculty"
            referencedColumns: ["id"]
          },
        ]
      }
      faculty: {
        Row: {
          created_at: string | null
          department: string
          designation: string
          faculty_id: string
          id: string
          join_date: string | null
          qualification: string | null
          role_type: Database["public"]["Enums"]["faculty_role_type"] | null
          specialization: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          department: string
          designation: string
          faculty_id: string
          id?: string
          join_date?: string | null
          qualification?: string | null
          role_type?: Database["public"]["Enums"]["faculty_role_type"] | null
          specialization?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          department?: string
          designation?: string
          faculty_id?: string
          id?: string
          join_date?: string | null
          qualification?: string | null
          role_type?: Database["public"]["Enums"]["faculty_role_type"] | null
          specialization?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      fee_payments: {
        Row: {
          academic_year: string
          amount: number
          created_at: string | null
          due_date: string
          id: string
          paid_date: string | null
          payment_method: string | null
          semester: number
          status: Database["public"]["Enums"]["fee_status"] | null
          student_id: string
          transaction_id: string | null
          updated_at: string | null
        }
        Insert: {
          academic_year: string
          amount: number
          created_at?: string | null
          due_date: string
          id?: string
          paid_date?: string | null
          payment_method?: string | null
          semester: number
          status?: Database["public"]["Enums"]["fee_status"] | null
          student_id: string
          transaction_id?: string | null
          updated_at?: string | null
        }
        Update: {
          academic_year?: string
          amount?: number
          created_at?: string | null
          due_date?: string
          id?: string
          paid_date?: string | null
          payment_method?: string | null
          semester?: number
          status?: Database["public"]["Enums"]["fee_status"] | null
          student_id?: string
          transaction_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fee_payments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      fee_structure: {
        Row: {
          academic_year: string
          created_at: string | null
          hostel_fee: number | null
          id: string
          lab_fee: number | null
          library_fee: number | null
          miscellaneous_fee: number | null
          program: string
          semester: number
          tuition_fee: number
        }
        Insert: {
          academic_year: string
          created_at?: string | null
          hostel_fee?: number | null
          id?: string
          lab_fee?: number | null
          library_fee?: number | null
          miscellaneous_fee?: number | null
          program: string
          semester: number
          tuition_fee: number
        }
        Update: {
          academic_year?: string
          created_at?: string | null
          hostel_fee?: number | null
          id?: string
          lab_fee?: number | null
          library_fee?: number | null
          miscellaneous_fee?: number | null
          program?: string
          semester?: number
          tuition_fee?: number
        }
        Relationships: []
      }
      hostel: {
        Row: {
          check_in_date: string | null
          created_at: string | null
          hostel_name: string
          id: string
          mess_plan: string | null
          room_number: string
          room_type: string | null
          status: string | null
          student_id: string
          updated_at: string | null
        }
        Insert: {
          check_in_date?: string | null
          created_at?: string | null
          hostel_name: string
          id?: string
          mess_plan?: string | null
          room_number: string
          room_type?: string | null
          status?: string | null
          student_id: string
          updated_at?: string | null
        }
        Update: {
          check_in_date?: string | null
          created_at?: string | null
          hostel_name?: string
          id?: string
          mess_plan?: string | null
          room_number?: string
          room_type?: string | null
          status?: string | null
          student_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hostel_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: true
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      library_books: {
        Row: {
          author: string
          available_copies: number | null
          category: string | null
          created_at: string | null
          id: string
          isbn: string | null
          location: string | null
          publisher: string | null
          title: string
          total_copies: number | null
        }
        Insert: {
          author: string
          available_copies?: number | null
          category?: string | null
          created_at?: string | null
          id?: string
          isbn?: string | null
          location?: string | null
          publisher?: string | null
          title: string
          total_copies?: number | null
        }
        Update: {
          author?: string
          available_copies?: number | null
          category?: string | null
          created_at?: string | null
          id?: string
          isbn?: string | null
          location?: string | null
          publisher?: string | null
          title?: string
          total_copies?: number | null
        }
        Relationships: []
      }
      library_transactions: {
        Row: {
          book_id: string
          created_at: string | null
          due_date: string
          fine_amount: number | null
          id: string
          issue_date: string
          return_date: string | null
          status: string | null
          student_id: string
        }
        Insert: {
          book_id: string
          created_at?: string | null
          due_date: string
          fine_amount?: number | null
          id?: string
          issue_date?: string
          return_date?: string | null
          status?: string | null
          student_id: string
        }
        Update: {
          book_id?: string
          created_at?: string | null
          due_date?: string
          fine_amount?: number | null
          id?: string
          issue_date?: string
          return_date?: string | null
          status?: string | null
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "library_transactions_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "library_books"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "library_transactions_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          address: string | null
          avatar_url: string | null
          created_at: string | null
          email: string
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string | null
        }
        Insert: {
          address?: string | null
          avatar_url?: string | null
          created_at?: string | null
          email: string
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string | null
        }
        Update: {
          address?: string | null
          avatar_url?: string | null
          created_at?: string | null
          email?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      sgpa_history: {
        Row: {
          academic_year: string
          created_at: string | null
          credits_earned: number
          id: string
          semester: number
          sgpa: number
          student_id: string
        }
        Insert: {
          academic_year: string
          created_at?: string | null
          credits_earned: number
          id?: string
          semester: number
          sgpa: number
          student_id: string
        }
        Update: {
          academic_year?: string
          created_at?: string | null
          credits_earned?: number
          id?: string
          semester?: number
          sgpa?: number
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sgpa_history_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      students: {
        Row: {
          admission_year: number
          cgpa: number | null
          created_at: string | null
          department: string
          id: string
          program: string
          semester: number | null
          student_id: string
          total_credits: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          admission_year: number
          cgpa?: number | null
          created_at?: string | null
          department: string
          id?: string
          program: string
          semester?: number | null
          student_id: string
          total_credits?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          admission_year?: number
          cgpa?: number | null
          created_at?: string | null
          department?: string
          id?: string
          program?: string
          semester?: number | null
          student_id?: string
          total_credits?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      timetable: {
        Row: {
          course_id: string
          created_at: string | null
          day_of_week: number
          end_time: string
          id: string
          room: string
          start_time: string
        }
        Insert: {
          course_id: string
          created_at?: string | null
          day_of_week: number
          end_time: string
          id?: string
          room: string
          start_time: string
        }
        Update: {
          course_id?: string
          created_at?: string | null
          day_of_week?: number
          end_time?: string
          id?: string
          room?: string
          start_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "timetable_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "faculty" | "student"
      faculty_role_type: "teaching" | "non_teaching"
      fee_status: "paid" | "pending" | "overdue"
      query_category:
        | "admissions"
        | "fees"
        | "courses"
        | "hostel"
        | "library"
        | "academics"
        | "general"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: ["admin", "faculty", "student"],
      faculty_role_type: ["teaching", "non_teaching"],
      fee_status: ["paid", "pending", "overdue"],
      query_category: [
        "admissions",
        "fees",
        "courses",
        "hostel",
        "library",
        "academics",
        "general",
      ],
    },
  },
} as const
