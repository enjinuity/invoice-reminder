export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      customers: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          email: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          email?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          email?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      invoices: {
        Row: {
          id: string;
          user_id: string;
          customer_id: string;
          token: string;
          title: string;
          notes: string | null;
          amount: number;
          currency: string;
          due_date: string;
          status: "draft" | "sent" | "paid" | "overdue";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          customer_id: string;
          token?: string;
          title: string;
          notes?: string | null;
          amount: number;
          currency?: string;
          due_date: string;
          status?: "draft" | "sent" | "paid" | "overdue";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          customer_id?: string;
          token?: string;
          title?: string;
          notes?: string | null;
          amount?: number;
          currency?: string;
          due_date?: string;
          status?: "draft" | "sent" | "paid" | "overdue";
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "invoices_customer_id_fkey";
            columns: ["customer_id"];
            isOneToOne: false;
            referencedRelation: "customers";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      invoice_status: "draft" | "sent" | "paid" | "overdue";
    };
    CompositeTypes: Record<string, never>;
  };
};
