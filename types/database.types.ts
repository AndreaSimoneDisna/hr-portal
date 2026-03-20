export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

type GenericTable = {
  Row: Record<string, any>
  Insert: Record<string, any>
  Update: Record<string, any>
}

export interface Database {
  public: {
    Tables: {
      employees: GenericTable
      user_roles: GenericTable
      leave_requests: GenericTable
      reports: GenericTable
      reporter_profiles: GenericTable
      notifications: GenericTable
      internal_communications: GenericTable
      employee_onboardings: GenericTable
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_current_employee_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      user_has_role: {
        Args: { role_name: string }
        Returns: boolean
      }
    }
  }
}
