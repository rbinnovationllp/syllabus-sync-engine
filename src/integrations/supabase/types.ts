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
  public: {
    Tables: {
      academic_years: {
        Row: {
          buffer_days: number
          created_at: string
          end_date: string
          id: string
          label: string
          lunch_end_time: string | null
          lunch_start_time: string | null
          org_id: string
          period_duration_minutes: number
          periods_per_day: number
          school_end_time: string | null
          school_id: string
          school_start_time: string | null
          senior_extra_classes: NonNullable<Json>
          start_date: string
          status: string
          updated_at: string
          weekly_off_days: number[]
          working_days_per_week: number
        }
        ComputedFields: never
        Insert: {
          buffer_days?: number
          created_at?: string
          end_date: string
          id?: string
          label: string
          lunch_end_time?: string | null
          lunch_start_time?: string | null
          org_id: string
          period_duration_minutes?: number
          periods_per_day?: number
          school_end_time?: string | null
          school_id: string
          school_start_time?: string | null
          senior_extra_classes?: NonNullable<Json>
          start_date: string
          status?: string
          updated_at?: string
          weekly_off_days?: number[]
          working_days_per_week?: number
        }
        Update: {
          buffer_days?: number
          created_at?: string
          end_date?: string
          id?: string
          label?: string
          lunch_end_time?: string | null
          lunch_start_time?: string | null
          org_id?: string
          period_duration_minutes?: number
          periods_per_day?: number
          school_end_time?: string | null
          school_id?: string
          school_start_time?: string | null
          senior_extra_classes?: NonNullable<Json>
          start_date?: string
          status?: string
          updated_at?: string
          weekly_off_days?: number[]
          working_days_per_week?: number
        }
        Relationships: [
          {
            foreignKeyName: "academic_years_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_years_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      acquisition_attributions: {
        Row: {
          acquisition_detail: string | null
          acquisition_source: string
          attribution_label: string
          created_at: string
          crm_lead_id: string | null
          gst_charged_separately: boolean
          gst_rate: number
          id: string
          lead_id: string | null
          locked_at: string | null
          org_id: string | null
          other_source: string | null
          partner_id: string | null
          partner_name: string | null
          partner_referral_code: string | null
          school_id: string | null
          subscription_id: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          acquisition_detail?: string | null
          acquisition_source: string
          attribution_label?: string
          created_at?: string
          crm_lead_id?: string | null
          gst_charged_separately?: boolean
          gst_rate?: number
          id?: string
          lead_id?: string | null
          locked_at?: string | null
          org_id?: string | null
          other_source?: string | null
          partner_id?: string | null
          partner_name?: string | null
          partner_referral_code?: string | null
          school_id?: string | null
          subscription_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          acquisition_detail?: string | null
          acquisition_source?: string
          attribution_label?: string
          created_at?: string
          crm_lead_id?: string | null
          gst_charged_separately?: boolean
          gst_rate?: number
          id?: string
          lead_id?: string | null
          locked_at?: string | null
          org_id?: string | null
          other_source?: string | null
          partner_id?: string | null
          partner_name?: string | null
          partner_referral_code?: string | null
          school_id?: string | null
          subscription_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "acquisition_attributions_crm_lead_id_fkey"
            columns: ["crm_lead_id"]
            isOneToOne: false
            referencedRelation: "crm_leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acquisition_attributions_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acquisition_attributions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acquisition_attributions_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acquisition_attributions_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_audit_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          id: string
          target_id: string | null
          target_type: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          target_id?: string | null
          target_type?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          target_id?: string | null
          target_type?: string | null
        }
        Relationships: []
      }
      ai_class_schedule_configs: {
        Row: {
          created_at: string
          created_by: string
          grade: number
          id: string
          lab_available: boolean
          org_id: string
          period_minutes: number
          periods_per_week: number
          section_name: string
          session_id: string
          teacher_user_id: string | null
          teaching_weekdays: NonNullable<Json>
          unavailable_dates: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string
          grade: number
          id?: string
          lab_available?: boolean
          org_id: string
          period_minutes: number
          periods_per_week: number
          section_name?: string
          session_id: string
          teacher_user_id?: string | null
          teaching_weekdays: NonNullable<Json>
          unavailable_dates?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          grade?: number
          id?: string
          lab_available?: boolean
          org_id?: string
          period_minutes?: number
          periods_per_week?: number
          section_name?: string
          session_id?: string
          teacher_user_id?: string | null
          teaching_weekdays?: NonNullable<Json>
          unavailable_dates?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_class_schedule_configs_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ai_school_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_classroom_delivery_evidence: {
        Row: {
          activity_summary: string
          created_at: string
          delivered_on: string
          grade: string
          id: string
          learner_count: number | null
          lesson_plan_id: string | null
          org_id: string
          recorded_by: string
          safety_note: string
        }
        ComputedFields: never
        Insert: {
          activity_summary: string
          created_at?: string
          delivered_on: string
          grade: string
          id?: string
          learner_count?: number | null
          lesson_plan_id?: string | null
          org_id: string
          recorded_by: string
          safety_note?: string
        }
        Update: {
          activity_summary?: string
          created_at?: string
          delivered_on?: string
          grade?: string
          id?: string
          learner_count?: number | null
          lesson_plan_id?: string | null
          org_id?: string
          recorded_by?: string
          safety_note?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_classroom_delivery_evidence_lesson_plan_id_fkey"
            columns: ["lesson_plan_id"]
            isOneToOne: false
            referencedRelation: "ai_education_premium_teaching_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_classroom_delivery_evidence_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_credit_grants: {
        Row: {
          created_at: string
          credits_granted: number
          credits_remaining: number
          environment: string
          id: string
          stripe_payment_intent_id: string | null
          stripe_session_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credits_granted: number
          credits_remaining: number
          environment?: string
          id?: string
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          credits_granted?: number
          credits_remaining?: number
          environment?: string
          id?: string
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_curriculum_chapters: {
        Row: {
          activities: NonNullable<Json>
          assessment_guidance: NonNullable<Json>
          curriculum_version_id: string
          id: string
          learning_outcomes: NonNullable<Json>
          practical_periods: number
          resource_references: NonNullable<Json>
          sequence: number
          summary: string
          theory_periods: number
          title: string
          topics: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          activities?: NonNullable<Json>
          assessment_guidance?: NonNullable<Json>
          curriculum_version_id: string
          id?: string
          learning_outcomes?: NonNullable<Json>
          practical_periods: number
          resource_references?: NonNullable<Json>
          sequence: number
          summary: string
          theory_periods: number
          title: string
          topics?: NonNullable<Json>
        }
        Update: {
          activities?: NonNullable<Json>
          assessment_guidance?: NonNullable<Json>
          curriculum_version_id?: string
          id?: string
          learning_outcomes?: NonNullable<Json>
          practical_periods?: number
          resource_references?: NonNullable<Json>
          sequence?: number
          summary?: string
          theory_periods?: number
          title?: string
          topics?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "ai_curriculum_chapters_curriculum_version_id_fkey"
            columns: ["curriculum_version_id"]
            isOneToOne: false
            referencedRelation: "ai_curriculum_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_curriculum_versions: {
        Row: {
          course_title: string
          created_at: string
          grade: number
          id: string
          reference_status: string
          review_status: string
          updated_at: string
          version: string
          year_end_outcome: string
        }
        ComputedFields: never
        Insert: {
          course_title: string
          created_at?: string
          grade: number
          id?: string
          reference_status: string
          review_status: string
          updated_at?: string
          version: string
          year_end_outcome: string
        }
        Update: {
          course_title?: string
          created_at?: string
          grade?: number
          id?: string
          reference_status?: string
          review_status?: string
          updated_at?: string
          version?: string
          year_end_outcome?: string
        }
        Relationships: []
      }
      ai_education_premium_class_catalog: {
        Row: {
          active: boolean
          annual_price_inr: number
          bundle_metadata: NonNullable<Json>
          created_at: string
          currency: string
          grade: string
          monthly_price_inr: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          annual_price_inr: number
          bundle_metadata?: NonNullable<Json>
          created_at?: string
          currency?: string
          grade: string
          monthly_price_inr: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          annual_price_inr?: number
          bundle_metadata?: NonNullable<Json>
          created_at?: string
          currency?: string
          grade?: string
          monthly_price_inr?: number
          updated_at?: string
        }
        Relationships: []
      }
      ai_education_premium_entitlements: {
        Row: {
          created_at: string
          ends_at: string | null
          grade: string
          id: string
          org_id: string
          starts_at: string | null
          status: string
          subscription_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_at?: string | null
          grade: string
          id?: string
          org_id: string
          starts_at?: string | null
          status?: string
          subscription_id: string
        }
        Update: {
          created_at?: string
          ends_at?: string | null
          grade?: string
          id?: string
          org_id?: string
          starts_at?: string | null
          status?: string
          subscription_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_education_premium_entitlements_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_education_premium_entitlements_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "ai_education_premium_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_education_premium_generation_jobs: {
        Row: {
          context_hash: string
          created_at: string
          finished_at: string | null
          id: string
          org_id: string
          status: string
          usage: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          context_hash: string
          created_at?: string
          finished_at?: string | null
          id?: string
          org_id: string
          status?: string
          usage?: NonNullable<Json>
          user_id: string
        }
        Update: {
          context_hash?: string
          created_at?: string
          finished_at?: string | null
          id?: string
          org_id?: string
          status?: string
          usage?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_education_premium_generation_jobs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_education_premium_package_catalog: {
        Row: {
          active: boolean
          annual_price_inr: number
          available_billing_intervals: string[]
          code: string
          created_at: string
          currency: string
          discount_rules: NonNullable<Json>
          effective_from: string | null
          effective_to: string | null
          featured: boolean
          grades: string[]
          group_kind: string
          gst_inclusive: boolean
          gst_rate: number
          label: string
          monthly_price_inr: number
          promotional_price: NonNullable<Json>
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          annual_price_inr: number
          available_billing_intervals?: string[]
          code: string
          created_at?: string
          currency?: string
          discount_rules?: NonNullable<Json>
          effective_from?: string | null
          effective_to?: string | null
          featured?: boolean
          grades: string[]
          group_kind?: string
          gst_inclusive?: boolean
          gst_rate?: number
          label: string
          monthly_price_inr: number
          promotional_price?: NonNullable<Json>
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          annual_price_inr?: number
          available_billing_intervals?: string[]
          code?: string
          created_at?: string
          currency?: string
          discount_rules?: NonNullable<Json>
          effective_from?: string | null
          effective_to?: string | null
          featured?: boolean
          grades?: string[]
          group_kind?: string
          gst_inclusive?: boolean
          gst_rate?: number
          label?: string
          monthly_price_inr?: number
          promotional_price?: NonNullable<Json>
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      ai_education_premium_payments: {
        Row: {
          amount_minor: number
          created_at: string
          currency: string
          invoice_id: string | null
          org_id: string
          paid_at: string | null
          provider_order_id: string
          provider_payment_id: string
          status: string
          subscription_id: string
        }
        ComputedFields: never
        Insert: {
          amount_minor: number
          created_at?: string
          currency: string
          invoice_id?: string | null
          org_id: string
          paid_at?: string | null
          provider_order_id: string
          provider_payment_id: string
          status: string
          subscription_id: string
        }
        Update: {
          amount_minor?: number
          created_at?: string
          currency?: string
          invoice_id?: string | null
          org_id?: string
          paid_at?: string | null
          provider_order_id?: string
          provider_payment_id?: string
          status?: string
          subscription_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_education_premium_payments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_education_premium_payments_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "ai_education_premium_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_education_premium_subscriptions: {
        Row: {
          base_amount_minor: number
          billing_interval: string
          cancel_at_period_end: boolean
          cancelled_at: string | null
          created_at: string
          created_by: string | null
          currency: string
          discount_amount_minor: number
          final_amount_minor: number
          id: string
          metadata: NonNullable<Json>
          order_creation_started: string | null
          org_id: string
          provider: string | null
          provider_order_id: string | null
          provider_plan_reference: string | null
          provider_subscription_id: string | null
          renews_at: string | null
          starts_at: string | null
          status: string
          tax_amount_minor: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_amount_minor: number
          billing_interval: string
          cancel_at_period_end?: boolean
          cancelled_at?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          discount_amount_minor?: number
          final_amount_minor: number
          id?: string
          metadata?: NonNullable<Json>
          order_creation_started?: string | null
          org_id: string
          provider?: string | null
          provider_order_id?: string | null
          provider_plan_reference?: string | null
          provider_subscription_id?: string | null
          renews_at?: string | null
          starts_at?: string | null
          status?: string
          tax_amount_minor?: number
          updated_at?: string
        }
        Update: {
          base_amount_minor?: number
          billing_interval?: string
          cancel_at_period_end?: boolean
          cancelled_at?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          discount_amount_minor?: number
          final_amount_minor?: number
          id?: string
          metadata?: NonNullable<Json>
          order_creation_started?: string | null
          org_id?: string
          provider?: string | null
          provider_order_id?: string | null
          provider_plan_reference?: string | null
          provider_subscription_id?: string | null
          renews_at?: string | null
          starts_at?: string | null
          status?: string
          tax_amount_minor?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_education_premium_subscriptions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_education_premium_teacher_assignments: {
        Row: {
          active: boolean
          assigned_by: string | null
          created_at: string
          grade: string
          id: string
          org_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          assigned_by?: string | null
          created_at?: string
          grade: string
          id?: string
          org_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          active?: boolean
          assigned_by?: string | null
          created_at?: string
          grade?: string
          id?: string
          org_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_education_premium_teacher_assignments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_education_premium_teaching_plans: {
        Row: {
          academic_year: string
          context_hash: string
          created_at: string
          generated_by: string | null
          grade: string
          id: string
          learning_objective: string | null
          model: string
          org_id: string
          output: NonNullable<Json>
          previous_learning: string | null
          session_type: string
          skill_version: string
          term: string | null
          topic: string
          updated_at: string
          usage: NonNullable<Json>
          week_no: number | null
        }
        ComputedFields: never
        Insert: {
          academic_year: string
          context_hash: string
          created_at?: string
          generated_by?: string | null
          grade: string
          id?: string
          learning_objective?: string | null
          model: string
          org_id: string
          output: NonNullable<Json>
          previous_learning?: string | null
          session_type?: string
          skill_version: string
          term?: string | null
          topic: string
          updated_at?: string
          usage?: NonNullable<Json>
          week_no?: number | null
        }
        Update: {
          academic_year?: string
          context_hash?: string
          created_at?: string
          generated_by?: string | null
          grade?: string
          id?: string
          learning_objective?: string | null
          model?: string
          org_id?: string
          output?: NonNullable<Json>
          previous_learning?: string | null
          session_type?: string
          skill_version?: string
          term?: string | null
          topic?: string
          updated_at?: string
          usage?: NonNullable<Json>
          week_no?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_education_premium_teaching_plans_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_education_premium_trials: {
        Row: {
          activated_by: string | null
          converted_subscription_id: string | null
          created_at: string
          ends_at: string
          id: string
          intended_billing_interval: string
          org_id: string
          package_code: string
          selected_grades: string[]
          starts_at: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activated_by?: string | null
          converted_subscription_id?: string | null
          created_at?: string
          ends_at?: string
          id?: string
          intended_billing_interval: string
          org_id: string
          package_code: string
          selected_grades: string[]
          starts_at?: string
          status?: string
          updated_at?: string
        }
        Update: {
          activated_by?: string | null
          converted_subscription_id?: string | null
          created_at?: string
          ends_at?: string
          id?: string
          intended_billing_interval?: string
          org_id?: string
          package_code?: string
          selected_grades?: string[]
          starts_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_education_premium_trials_converted_subscription_id_fkey"
            columns: ["converted_subscription_id"]
            isOneToOne: false
            referencedRelation: "ai_education_premium_subscriptions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_education_premium_trials_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_education_premium_trials_package_code_fkey"
            columns: ["package_code"]
            isOneToOne: false
            referencedRelation: "ai_education_premium_package_catalog"
            referencedColumns: ["code"]
          },
        ]
      }
      ai_education_premium_usage_policy: {
        Row: {
          id: boolean
          per_school_day: number
          per_school_month: number
          per_user_minute: number
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          per_school_day?: number
          per_school_month?: number
          per_user_minute?: number
        }
        Update: {
          id?: boolean
          per_school_day?: number
          per_school_month?: number
          per_user_minute?: number
        }
        Relationships: []
      }
      ai_model_settings: {
        Row: {
          active_model: string
          allow_fallback_escalation: boolean
          created_at: string
          org_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          active_model?: string
          allow_fallback_escalation?: boolean
          created_at?: string
          org_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          active_model?: string
          allow_fallback_escalation?: boolean
          created_at?: string
          org_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_model_settings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_programme_consents: {
        Row: {
          confirmed_at: string | null
          confirmed_by: string | null
          consent_type: string
          evidence_reference: string
          id: string
          org_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string | null
          confirmed_by?: string | null
          consent_type: string
          evidence_reference?: string
          id?: string
          org_id: string
          status: string
          updated_at?: string
        }
        Update: {
          confirmed_at?: string | null
          confirmed_by?: string | null
          consent_type?: string
          evidence_reference?: string
          id?: string
          org_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_programme_consents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_programme_profiles: {
        Row: {
          active_grades: string[]
          board: string
          calendar_context: string
          consent_status: string
          country: string
          delivery_model: string
          language_code: string
          org_id: string
          readiness_status: string
          school_id: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          active_grades?: string[]
          board?: string
          calendar_context?: string
          consent_status?: string
          country?: string
          delivery_model?: string
          language_code?: string
          org_id: string
          readiness_status?: string
          school_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          active_grades?: string[]
          board?: string
          calendar_context?: string
          consent_status?: string
          country?: string
          delivery_model?: string
          language_code?: string
          org_id?: string
          readiness_status?: string
          school_id?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_programme_profiles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_programme_profiles_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_programme_readiness_checks: {
        Row: {
          id: string
          item_key: string
          notes: string
          org_id: string
          status: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          item_key: string
          notes?: string
          org_id: string
          status: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: string
          item_key?: string
          notes?: string
          org_id?: string
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_programme_readiness_checks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_runs: {
        Row: {
          action: string
          created_at: string
          credits_spent: number
          details: NonNullable<Json>
          error: string | null
          id: string
          lovable_run_id: string | null
          status: string
          user_id: string
          year_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          credits_spent?: number
          details?: NonNullable<Json>
          error?: string | null
          id?: string
          lovable_run_id?: string | null
          status?: string
          user_id: string
          year_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          credits_spent?: number
          details?: NonNullable<Json>
          error?: string | null
          id?: string
          lovable_run_id?: string | null
          status?: string
          user_id?: string
          year_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_runs_year_id_fkey"
            columns: ["year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_schedule_feasibility_runs: {
        Row: {
          available_periods: number
          contingency_percent: number
          created_at: string
          created_by: string
          curriculum_version_id: string
          details: NonNullable<Json>
          id: string
          org_id: string
          required_periods: number
          result: string
          schedule_config_id: string
        }
        ComputedFields: never
        Insert: {
          available_periods: number
          contingency_percent?: number
          created_at?: string
          created_by?: string
          curriculum_version_id: string
          details?: NonNullable<Json>
          id?: string
          org_id: string
          required_periods: number
          result: string
          schedule_config_id: string
        }
        Update: {
          available_periods?: number
          contingency_percent?: number
          created_at?: string
          created_by?: string
          curriculum_version_id?: string
          details?: NonNullable<Json>
          id?: string
          org_id?: string
          required_periods?: number
          result?: string
          schedule_config_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_schedule_feasibility_runs_curriculum_version_id_fkey"
            columns: ["curriculum_version_id"]
            isOneToOne: false
            referencedRelation: "ai_curriculum_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_schedule_feasibility_runs_schedule_config_id_fkey"
            columns: ["schedule_config_id"]
            isOneToOne: false
            referencedRelation: "ai_class_schedule_configs"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_school_sessions: {
        Row: {
          calendar_context: NonNullable<Json>
          created_at: string
          created_by: string
          ends_on: string
          id: string
          name: string
          org_id: string
          starts_on: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          calendar_context?: NonNullable<Json>
          created_at?: string
          created_by?: string
          ends_on: string
          id?: string
          name: string
          org_id: string
          starts_on: string
          status?: string
          updated_at?: string
        }
        Update: {
          calendar_context?: NonNullable<Json>
          created_at?: string
          created_by?: string
          ends_on?: string
          id?: string
          name?: string
          org_id?: string
          starts_on?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_student_assessments: {
        Row: {
          assessed_at: string
          assessed_by: string
          id: string
          org_id: string
          portfolio_id: string
          rubric_level: string
          teacher_observation: string
        }
        ComputedFields: never
        Insert: {
          assessed_at?: string
          assessed_by: string
          id?: string
          org_id: string
          portfolio_id: string
          rubric_level: string
          teacher_observation: string
        }
        Update: {
          assessed_at?: string
          assessed_by?: string
          id?: string
          org_id?: string
          portfolio_id?: string
          rubric_level?: string
          teacher_observation?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_student_assessments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_student_assessments_portfolio_id_fkey"
            columns: ["portfolio_id"]
            isOneToOne: true
            referencedRelation: "ai_student_portfolios"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_student_portfolios: {
        Row: {
          created_at: string
          evidence_summary: string
          grade: string
          id: string
          org_id: string
          recorded_by: string
          student_reference: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence_summary: string
          grade: string
          id?: string
          org_id: string
          recorded_by: string
          student_reference: string
          title: string
        }
        Update: {
          created_at?: string
          evidence_summary?: string
          grade?: string
          id?: string
          org_id?: string
          recorded_by?: string
          student_reference?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_student_portfolios_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_teacher_training_records: {
        Row: {
          completed_at: string | null
          id: string
          module_key: string
          org_id: string
          practice_evidence: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          id?: string
          module_key: string
          org_id: string
          practice_evidence?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          id?: string
          module_key?: string
          org_id?: string
          practice_evidence?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_teacher_training_records_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_teaching_credit_allocations: {
        Row: {
          active: boolean
          allocated_by: string | null
          allocated_credits: number
          created_at: string
          id: string
          notes: string | null
          org_id: string
          period_month: string
          teacher_user_id: string
          updated_at: string
          used_credits: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          allocated_by?: string | null
          allocated_credits?: number
          created_at?: string
          id?: string
          notes?: string | null
          org_id: string
          period_month: string
          teacher_user_id: string
          updated_at?: string
          used_credits?: number
        }
        Update: {
          active?: boolean
          allocated_by?: string | null
          allocated_credits?: number
          created_at?: string
          id?: string
          notes?: string | null
          org_id?: string
          period_month?: string
          teacher_user_id?: string
          updated_at?: string
          used_credits?: number
        }
        Relationships: [
          {
            foreignKeyName: "ai_teaching_credit_allocations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_teaching_credit_pools: {
        Row: {
          allocated_credits: number
          created_at: string
          id: string
          monthly_base_credits: number
          notes: string | null
          org_id: string
          period_month: string
          purchased_credits: number
          updated_at: string
          updated_by: string | null
          used_credits: number
        }
        ComputedFields: never
        Insert: {
          allocated_credits?: number
          created_at?: string
          id?: string
          monthly_base_credits?: number
          notes?: string | null
          org_id: string
          period_month: string
          purchased_credits?: number
          updated_at?: string
          updated_by?: string | null
          used_credits?: number
        }
        Update: {
          allocated_credits?: number
          created_at?: string
          id?: string
          monthly_base_credits?: number
          notes?: string | null
          org_id?: string
          period_month?: string
          purchased_credits?: number
          updated_at?: string
          updated_by?: string | null
          used_credits?: number
        }
        Relationships: [
          {
            foreignKeyName: "ai_teaching_credit_pools_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_teaching_credit_transactions: {
        Row: {
          allocation_id: string | null
          balance_after: number | null
          created_at: string
          created_by: string | null
          credits: number
          generation_id: string | null
          id: string
          notes: string | null
          org_id: string
          teacher_user_id: string
          transaction_type: string
        }
        ComputedFields: never
        Insert: {
          allocation_id?: string | null
          balance_after?: number | null
          created_at?: string
          created_by?: string | null
          credits: number
          generation_id?: string | null
          id?: string
          notes?: string | null
          org_id: string
          teacher_user_id: string
          transaction_type: string
        }
        Update: {
          allocation_id?: string | null
          balance_after?: number | null
          created_at?: string
          created_by?: string | null
          credits?: number
          generation_id?: string | null
          id?: string
          notes?: string | null
          org_id?: string
          teacher_user_id?: string
          transaction_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_teaching_credit_transactions_allocation_id_fkey"
            columns: ["allocation_id"]
            isOneToOne: false
            referencedRelation: "ai_teaching_credit_allocations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_teaching_credit_transactions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_teaching_generations: {
        Row: {
          academic_year_id: string | null
          bookmarked: boolean
          chapter: string | null
          created_at: string
          credits_spent: number
          grade: string | null
          id: string
          learning_objective: string | null
          metadata: NonNullable<Json>
          org_id: string
          prompt: string
          provider: string
          request_type: string
          response: string
          reuse_count: number
          status: string
          sub_topic: string | null
          subject: string
          teacher_user_id: string
          topic: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academic_year_id?: string | null
          bookmarked?: boolean
          chapter?: string | null
          created_at?: string
          credits_spent?: number
          grade?: string | null
          id?: string
          learning_objective?: string | null
          metadata?: NonNullable<Json>
          org_id: string
          prompt: string
          provider?: string
          request_type: string
          response: string
          reuse_count?: number
          status?: string
          sub_topic?: string | null
          subject: string
          teacher_user_id: string
          topic: string
          updated_at?: string
        }
        Update: {
          academic_year_id?: string | null
          bookmarked?: boolean
          chapter?: string | null
          created_at?: string
          credits_spent?: number
          grade?: string | null
          id?: string
          learning_objective?: string | null
          metadata?: NonNullable<Json>
          org_id?: string
          prompt?: string
          provider?: string
          request_type?: string
          response?: string
          reuse_count?: number
          status?: string
          sub_topic?: string | null
          subject?: string
          teacher_user_id?: string
          topic?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_teaching_generations_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_teaching_generations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_teaching_library_items: {
        Row: {
          content: string
          created_at: string
          created_by: string | null
          generation_id: string | null
          grade: string | null
          id: string
          org_id: string
          request_type: string
          reuse_count: number
          subject: string
          tags: string[]
          title: string
          topic: string
          updated_at: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          created_by?: string | null
          generation_id?: string | null
          grade?: string | null
          id?: string
          org_id: string
          request_type: string
          reuse_count?: number
          subject: string
          tags?: string[]
          title: string
          topic: string
          updated_at?: string
          visibility?: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string | null
          generation_id?: string | null
          grade?: string | null
          id?: string
          org_id?: string
          request_type?: string
          reuse_count?: number
          subject?: string
          tags?: string[]
          title?: string
          topic?: string
          updated_at?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_teaching_library_items_generation_id_fkey"
            columns: ["generation_id"]
            isOneToOne: false
            referencedRelation: "ai_teaching_generations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_teaching_library_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_timetable_periods: {
        Row: {
          chapter_number: number | null
          created_at: string
          id: string
          lesson_kind: string
          lesson_number: number
          org_id: string
          schedule_config_id: string
          scheduled_on: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chapter_number?: number | null
          created_at?: string
          id?: string
          lesson_kind: string
          lesson_number: number
          org_id: string
          schedule_config_id: string
          scheduled_on?: string | null
          status: string
          updated_at?: string
        }
        Update: {
          chapter_number?: number | null
          created_at?: string
          id?: string
          lesson_kind?: string
          lesson_number?: number
          org_id?: string
          schedule_config_id?: string
          scheduled_on?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_timetable_periods_schedule_config_id_fkey"
            columns: ["schedule_config_id"]
            isOneToOne: false
            referencedRelation: "ai_class_schedule_configs"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_tool_safety_reviews: {
        Row: {
          created_at: string
          data_policy: string
          id: string
          intended_use: string
          minimum_grade: number
          org_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          supervision_notes: string
          tool_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_policy: string
          id?: string
          intended_use: string
          minimum_grade: number
          org_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          supervision_notes: string
          tool_name: string
        }
        Update: {
          created_at?: string
          data_policy?: string
          id?: string
          intended_use?: string
          minimum_grade?: number
          org_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          supervision_notes?: string
          tool_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_tool_safety_reviews_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      annual_calendars: {
        Row: {
          created_at: string
          id: string
          meta: NonNullable<Json>
          plan: NonNullable<Json>
          updated_at: string
          user_id: string
          year_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          meta?: NonNullable<Json>
          plan?: NonNullable<Json>
          updated_at?: string
          user_id: string
          year_id: string
        }
        Update: {
          created_at?: string
          id?: string
          meta?: NonNullable<Json>
          plan?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          year_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "annual_calendars_year_id_fkey"
            columns: ["year_id"]
            isOneToOne: true
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
        ]
      }
      ask_synkai_knowledge_sources: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          category: string
          content: string
          content_hash: string
          created_at: string
          critical: boolean
          id: string
          indexed_at: string
          source_key: string
          status: string
          title: string
          updated_at: string
          validation_notes: string | null
          validation_status: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          category?: string
          content: string
          content_hash: string
          created_at?: string
          critical?: boolean
          id?: string
          indexed_at?: string
          source_key: string
          status?: string
          title: string
          updated_at?: string
          validation_notes?: string | null
          validation_status?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          category?: string
          content?: string
          content_hash?: string
          created_at?: string
          critical?: boolean
          id?: string
          indexed_at?: string
          source_key?: string
          status?: string
          title?: string
          updated_at?: string
          validation_notes?: string | null
          validation_status?: string
        }
        Relationships: []
      }
      ask_synkai_knowledge_sync_runs: {
        Row: {
          approved_count: number
          created_at: string
          id: string
          notes: string | null
          pending_count: number
          rejected_count: number
          sources_indexed: number
          status: string
          trigger_type: string
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          approved_count?: number
          created_at?: string
          id?: string
          notes?: string | null
          pending_count?: number
          rejected_count?: number
          sources_indexed?: number
          status?: string
          trigger_type?: string
          triggered_by?: string | null
        }
        Update: {
          approved_count?: number
          created_at?: string
          id?: string
          notes?: string | null
          pending_count?: number
          rejected_count?: number
          sources_indexed?: number
          status?: string
          trigger_type?: string
          triggered_by?: string | null
        }
        Relationships: []
      }
      billing_receipts: {
        Row: {
          created_at: string
          currency: string
          environment: string
          gst_amount_minor: number
          gst_inclusive: boolean
          id: string
          price_id: string | null
          provider: string
          provider_payment_id: string
          taxable_amount_minor: number
          total_amount_minor: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency: string
          environment: string
          gst_amount_minor: number
          gst_inclusive?: boolean
          id?: string
          price_id?: string | null
          provider: string
          provider_payment_id: string
          taxable_amount_minor: number
          total_amount_minor: number
          user_id: string
        }
        Update: {
          created_at?: string
          currency?: string
          environment?: string
          gst_amount_minor?: number
          gst_inclusive?: boolean
          id?: string
          price_id?: string | null
          provider?: string
          provider_payment_id?: string
          taxable_amount_minor?: number
          total_amount_minor?: number
          user_id?: string
        }
        Relationships: []
      }
      capacity_results: {
        Row: {
          academic_year_id: string
          b_buffer: number
          c_total: number
          computed_at: string
          e_events: number
          h_gov: number
          h_school: number
          id: string
          org_id: string
          t_available: number
          t_training: number
          total_periods_available: number
          v_vacation: number
          w_offs: number
          x_exams: number
        }
        ComputedFields: never
        Insert: {
          academic_year_id: string
          b_buffer?: number
          c_total: number
          computed_at?: string
          e_events?: number
          h_gov?: number
          h_school?: number
          id?: string
          org_id: string
          t_available: number
          t_training?: number
          total_periods_available: number
          v_vacation?: number
          w_offs?: number
          x_exams?: number
        }
        Update: {
          academic_year_id?: string
          b_buffer?: number
          c_total?: number
          computed_at?: string
          e_events?: number
          h_gov?: number
          h_school?: number
          id?: string
          org_id?: string
          t_available?: number
          t_training?: number
          total_periods_available?: number
          v_vacation?: number
          w_offs?: number
          x_exams?: number
        }
        Relationships: [
          {
            foreignKeyName: "capacity_results_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "capacity_results_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      company_crm_support_tickets: {
        Row: {
          account_id: string | null
          category: string
          created_at: string
          due_at: string | null
          id: string
          notes: string | null
          org_id: string | null
          owner_user_id: string | null
          priority: string
          resolved_at: string | null
          status: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          category?: string
          created_at?: string
          due_at?: string | null
          id?: string
          notes?: string | null
          org_id?: string | null
          owner_user_id?: string | null
          priority?: string
          resolved_at?: string | null
          status?: string
          subject: string
          updated_at?: string
        }
        Update: {
          account_id?: string | null
          category?: string
          created_at?: string
          due_at?: string | null
          id?: string
          notes?: string | null
          org_id?: string | null
          owner_user_id?: string | null
          priority?: string
          resolved_at?: string | null
          status?: string
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_crm_support_tickets_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "crm_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_crm_support_tickets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      content_review_confirmations: {
        Row: {
          action: string
          created_at: string
          id: string
          org_id: string | null
          output_id: string | null
          output_type: string
          statement: string
          title: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action?: string
          created_at?: string
          id?: string
          org_id?: string | null
          output_id?: string | null
          output_type: string
          statement: string
          title?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          org_id?: string | null
          output_id?: string | null
          output_type?: string
          statement?: string
          title?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "content_review_confirmations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      credit_adjustments: {
        Row: {
          amount_applied_minor: number
          applied_at: string
          applied_by: string | null
          created_at: string
          credit_ledger_id: string
          id: string
          invoice_id: string | null
          notes: string | null
          school_id: string
        }
        ComputedFields: never
        Insert: {
          amount_applied_minor: number
          applied_at?: string
          applied_by?: string | null
          created_at?: string
          credit_ledger_id: string
          id?: string
          invoice_id?: string | null
          notes?: string | null
          school_id: string
        }
        Update: {
          amount_applied_minor?: number
          applied_at?: string
          applied_by?: string | null
          created_at?: string
          credit_ledger_id?: string
          id?: string
          invoice_id?: string | null
          notes?: string | null
          school_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "credit_adjustments_credit_ledger_id_fkey"
            columns: ["credit_ledger_id"]
            isOneToOne: false
            referencedRelation: "school_credit_ledger"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credit_adjustments_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_accounts: {
        Row: {
          board: string | null
          city: string | null
          country: string | null
          created_at: string
          fee_tier: string | null
          id: string
          name: string
          notes: string | null
          owner_user_id: string | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          board?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          fee_tier?: string | null
          id?: string
          name: string
          notes?: string | null
          owner_user_id?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          board?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          fee_tier?: string | null
          id?: string
          name?: string
          notes?: string | null
          owner_user_id?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      crm_activities: {
        Row: {
          account_id: string | null
          body: string | null
          completed_at: string | null
          contact_id: string | null
          created_at: string
          deal_id: string | null
          due_at: string | null
          id: string
          lead_id: string | null
          owner_user_id: string | null
          subject: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          body?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string
          deal_id?: string | null
          due_at?: string | null
          id?: string
          lead_id?: string | null
          owner_user_id?: string | null
          subject?: string | null
          type: string
          updated_at?: string
        }
        Update: {
          account_id?: string | null
          body?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string
          deal_id?: string | null
          due_at?: string | null
          id?: string
          lead_id?: string | null
          owner_user_id?: string | null
          subject?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_activities_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "crm_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_activities_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "crm_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_activities_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "crm_deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_activities_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "crm_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_contacts: {
        Row: {
          account_id: string | null
          created_at: string
          email: string | null
          full_name: string
          id: string
          linkedin: string | null
          notes: string | null
          phone: string | null
          role: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          linkedin?: string | null
          notes?: string | null
          phone?: string | null
          role?: string | null
          updated_at?: string
        }
        Update: {
          account_id?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          linkedin?: string | null
          notes?: string | null
          phone?: string | null
          role?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_contacts_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "crm_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_deals: {
        Row: {
          account_id: string | null
          amount_inr: number | null
          created_at: string
          expected_close_date: string | null
          id: string
          name: string
          notes: string | null
          owner_user_id: string | null
          probability: number | null
          stage: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          amount_inr?: number | null
          created_at?: string
          expected_close_date?: string | null
          id?: string
          name: string
          notes?: string | null
          owner_user_id?: string | null
          probability?: number | null
          stage?: string
          status?: string
          updated_at?: string
        }
        Update: {
          account_id?: string | null
          amount_inr?: number | null
          created_at?: string
          expected_close_date?: string | null
          id?: string
          name?: string
          notes?: string | null
          owner_user_id?: string | null
          probability?: number | null
          stage?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_deals_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "crm_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_leads: {
        Row: {
          account_id: string | null
          acquisition_detail: string | null
          acquisition_source: string | null
          attribution_label: string
          contact_id: string | null
          created_at: string
          email: string | null
          external_lead_id: string | null
          id: string
          last_touched_at: string | null
          name: string | null
          notes: string | null
          other_source: string | null
          owner_user_id: string | null
          partner_id: string | null
          partner_name: string | null
          partner_referral_code: string | null
          phone: string | null
          score: number
          source: string | null
          stage: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          acquisition_detail?: string | null
          acquisition_source?: string | null
          attribution_label?: string
          contact_id?: string | null
          created_at?: string
          email?: string | null
          external_lead_id?: string | null
          id?: string
          last_touched_at?: string | null
          name?: string | null
          notes?: string | null
          other_source?: string | null
          owner_user_id?: string | null
          partner_id?: string | null
          partner_name?: string | null
          partner_referral_code?: string | null
          phone?: string | null
          score?: number
          source?: string | null
          stage?: string
          updated_at?: string
        }
        Update: {
          account_id?: string | null
          acquisition_detail?: string | null
          acquisition_source?: string | null
          attribution_label?: string
          contact_id?: string | null
          created_at?: string
          email?: string | null
          external_lead_id?: string | null
          id?: string
          last_touched_at?: string | null
          name?: string | null
          notes?: string | null
          other_source?: string | null
          owner_user_id?: string | null
          partner_id?: string | null
          partner_name?: string | null
          partner_referral_code?: string | null
          phone?: string | null
          score?: number
          source?: string | null
          stage?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_leads_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "crm_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_leads_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "crm_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_leads_external_lead_id_fkey"
            columns: ["external_lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_notes: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          id: string
          parent_id: string
          parent_type: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          created_by?: string | null
          id?: string
          parent_id: string
          parent_type: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          parent_id?: string
          parent_type?: string
        }
        Relationships: []
      }
      curriculum_chapter_mappings: {
        Row: {
          chapter_name: string
          confidence: number
          copyright_handling: string
          created_at: string
          estimated_periods: number | null
          examination_weight: string | null
          id: string
          information_needed: string[]
          learning_objectives: string[]
          mapping_run_id: string
          mapping_status: string
          matched_chapter_name: string | null
          matched_reference_id: string | null
          matched_source: string | null
          matched_topic_names: string[]
          org_id: string
          revision_periods: number | null
          school_notes: string | null
          teacher_confirmed: boolean
          topic_names: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chapter_name: string
          confidence?: number
          copyright_handling?: string
          created_at?: string
          estimated_periods?: number | null
          examination_weight?: string | null
          id?: string
          information_needed?: string[]
          learning_objectives?: string[]
          mapping_run_id: string
          mapping_status?: string
          matched_chapter_name?: string | null
          matched_reference_id?: string | null
          matched_source?: string | null
          matched_topic_names?: string[]
          org_id: string
          revision_periods?: number | null
          school_notes?: string | null
          teacher_confirmed?: boolean
          topic_names?: string[]
          updated_at?: string
        }
        Update: {
          chapter_name?: string
          confidence?: number
          copyright_handling?: string
          created_at?: string
          estimated_periods?: number | null
          examination_weight?: string | null
          id?: string
          information_needed?: string[]
          learning_objectives?: string[]
          mapping_run_id?: string
          mapping_status?: string
          matched_chapter_name?: string | null
          matched_reference_id?: string | null
          matched_source?: string | null
          matched_topic_names?: string[]
          org_id?: string
          revision_periods?: number | null
          school_notes?: string | null
          teacher_confirmed?: boolean
          topic_names?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "curriculum_chapter_mappings_mapping_run_id_fkey"
            columns: ["mapping_run_id"]
            isOneToOne: false
            referencedRelation: "curriculum_mapping_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "curriculum_chapter_mappings_matched_reference_id_fkey"
            columns: ["matched_reference_id"]
            isOneToOne: false
            referencedRelation: "curriculum_standard_references"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "curriculum_chapter_mappings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      curriculum_edit_proposals: {
        Row: {
          ai_fault_lines: NonNullable<Json>
          ai_report: string | null
          ai_reviewed_at: string | null
          ai_score: number | null
          ai_verdict: string | null
          base_version_id: string | null
          created_at: string
          diff_summary: string | null
          finalized_at: string | null
          grade: string
          id: string
          org_id: string
          proposed_payload: NonNullable<Json>
          rejected_at: string | null
          rejected_by: string | null
          rejection_reason: string | null
          status: string
          subject: string
          teacher_ack_at: string | null
          teacher_ack_text: string | null
          teacher_id: string
          title: string | null
          updated_at: string
          year_id: string
        }
        ComputedFields: never
        Insert: {
          ai_fault_lines?: NonNullable<Json>
          ai_report?: string | null
          ai_reviewed_at?: string | null
          ai_score?: number | null
          ai_verdict?: string | null
          base_version_id?: string | null
          created_at?: string
          diff_summary?: string | null
          finalized_at?: string | null
          grade: string
          id?: string
          org_id: string
          proposed_payload?: NonNullable<Json>
          rejected_at?: string | null
          rejected_by?: string | null
          rejection_reason?: string | null
          status?: string
          subject: string
          teacher_ack_at?: string | null
          teacher_ack_text?: string | null
          teacher_id: string
          title?: string | null
          updated_at?: string
          year_id: string
        }
        Update: {
          ai_fault_lines?: NonNullable<Json>
          ai_report?: string | null
          ai_reviewed_at?: string | null
          ai_score?: number | null
          ai_verdict?: string | null
          base_version_id?: string | null
          created_at?: string
          diff_summary?: string | null
          finalized_at?: string | null
          grade?: string
          id?: string
          org_id?: string
          proposed_payload?: NonNullable<Json>
          rejected_at?: string | null
          rejected_by?: string | null
          rejection_reason?: string | null
          status?: string
          subject?: string
          teacher_ack_at?: string | null
          teacher_ack_text?: string | null
          teacher_id?: string
          title?: string | null
          updated_at?: string
          year_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "curriculum_edit_proposals_base_version_id_fkey"
            columns: ["base_version_id"]
            isOneToOne: false
            referencedRelation: "curriculum_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "curriculum_edit_proposals_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "curriculum_edit_proposals_year_id_fkey"
            columns: ["year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
        ]
      }
      curriculum_editions: {
        Row: {
          academic_year: string
          applicability_status: string
          approved_at: string | null
          approved_by: string | null
          board: string
          grade: number
          id: string
          review_notes: string
          review_status: string
          revision: number
          title: string
          track: string
        }
        ComputedFields: never
        Insert: {
          academic_year: string
          applicability_status?: string
          approved_at?: string | null
          approved_by?: string | null
          board: string
          grade: number
          id: string
          review_notes?: string
          review_status?: string
          revision: number
          title: string
          track: string
        }
        Update: {
          academic_year?: string
          applicability_status?: string
          approved_at?: string | null
          approved_by?: string | null
          board?: string
          grade?: number
          id?: string
          review_notes?: string
          review_status?: string
          revision?: number
          title?: string
          track?: string
        }
        Relationships: []
      }
      curriculum_mapping_runs: {
        Row: {
          academic_year_id: string | null
          approved_at: string | null
          approved_by: string | null
          average_confidence: number
          board: string | null
          book_name: string | null
          created_at: string
          created_by: string | null
          grade: string
          id: string
          input_chapters: NonNullable<Json>
          mapped_chapters: number
          notes: string | null
          org_id: string
          publisher: string | null
          status: string
          subject: string
          total_chapters: number
          unique_chapters: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academic_year_id?: string | null
          approved_at?: string | null
          approved_by?: string | null
          average_confidence?: number
          board?: string | null
          book_name?: string | null
          created_at?: string
          created_by?: string | null
          grade: string
          id?: string
          input_chapters?: NonNullable<Json>
          mapped_chapters?: number
          notes?: string | null
          org_id: string
          publisher?: string | null
          status?: string
          subject: string
          total_chapters?: number
          unique_chapters?: number
          updated_at?: string
        }
        Update: {
          academic_year_id?: string | null
          approved_at?: string | null
          approved_by?: string | null
          average_confidence?: number
          board?: string | null
          book_name?: string | null
          created_at?: string
          created_by?: string | null
          grade?: string
          id?: string
          input_chapters?: NonNullable<Json>
          mapped_chapters?: number
          notes?: string | null
          org_id?: string
          publisher?: string | null
          status?: string
          subject?: string
          total_chapters?: number
          unique_chapters?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "curriculum_mapping_runs_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "curriculum_mapping_runs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      curriculum_registry_chapters: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          edition_id: string
          id: string
          objective_notes: string
          review_status: string
          sequence_no: number
          title: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          edition_id: string
          id: string
          objective_notes?: string
          review_status?: string
          sequence_no: number
          title: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          edition_id?: string
          id?: string
          objective_notes?: string
          review_status?: string
          sequence_no?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "curriculum_registry_chapters_edition_id_fkey"
            columns: ["edition_id"]
            isOneToOne: false
            referencedRelation: "curriculum_editions"
            referencedColumns: ["id"]
          },
        ]
      }
      curriculum_registry_citations: {
        Row: {
          chapter_id: string
          locator: string
          source_id: string
        }
        ComputedFields: never
        Insert: {
          chapter_id: string
          locator: string
          source_id: string
        }
        Update: {
          chapter_id?: string
          locator?: string
          source_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "curriculum_registry_citations_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "curriculum_registry_chapters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "curriculum_registry_citations_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "curriculum_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      curriculum_sources: {
        Row: {
          accessed_on: string
          document_sha256: string | null
          id: string
          publisher: string
          rights_status: string
          title: string
          url: string
          verification_status: string
        }
        ComputedFields: never
        Insert: {
          accessed_on: string
          document_sha256?: string | null
          id: string
          publisher: string
          rights_status?: string
          title: string
          url: string
          verification_status?: string
        }
        Update: {
          accessed_on?: string
          document_sha256?: string | null
          id?: string
          publisher?: string
          rights_status?: string
          title?: string
          url?: string
          verification_status?: string
        }
        Relationships: []
      }
      curriculum_standard_references: {
        Row: {
          active: boolean
          board: string | null
          chapter_name: string
          copyright_status: string
          created_at: string
          grade: string
          id: string
          key_concepts: string[]
          learning_objectives: string[]
          source: string
          source_url: string | null
          state: string | null
          subject: string
          suggested_periods: number | null
          topic_names: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          board?: string | null
          chapter_name: string
          copyright_status?: string
          created_at?: string
          grade: string
          id?: string
          key_concepts?: string[]
          learning_objectives?: string[]
          source: string
          source_url?: string | null
          state?: string | null
          subject: string
          suggested_periods?: number | null
          topic_names?: string[]
          updated_at?: string
        }
        Update: {
          active?: boolean
          board?: string | null
          chapter_name?: string
          copyright_status?: string
          created_at?: string
          grade?: string
          id?: string
          key_concepts?: string[]
          learning_objectives?: string[]
          source?: string
          source_url?: string | null
          state?: string | null
          subject?: string
          suggested_periods?: number | null
          topic_names?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      curriculum_unique_chapter_requests: {
        Row: {
          chapter_mapping_id: string | null
          chapter_name: string
          created_at: string
          created_by: string | null
          id: string
          mapping_run_id: string
          org_id: string
          requested_fields: string[]
          rights_confirmation: boolean
          school_response: NonNullable<Json>
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chapter_mapping_id?: string | null
          chapter_name: string
          created_at?: string
          created_by?: string | null
          id?: string
          mapping_run_id: string
          org_id: string
          requested_fields?: string[]
          rights_confirmation?: boolean
          school_response?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Update: {
          chapter_mapping_id?: string | null
          chapter_name?: string
          created_at?: string
          created_by?: string | null
          id?: string
          mapping_run_id?: string
          org_id?: string
          requested_fields?: string[]
          rights_confirmation?: boolean
          school_response?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "curriculum_unique_chapter_requests_chapter_mapping_id_fkey"
            columns: ["chapter_mapping_id"]
            isOneToOne: false
            referencedRelation: "curriculum_chapter_mappings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "curriculum_unique_chapter_requests_mapping_run_id_fkey"
            columns: ["mapping_run_id"]
            isOneToOne: false
            referencedRelation: "curriculum_mapping_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "curriculum_unique_chapter_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      curriculum_versions: {
        Row: {
          created_at: string
          created_by: string | null
          diff_summary: string | null
          entity_type: string
          grade: string | null
          id: string
          meta: NonNullable<Json>
          org_id: string
          payload: NonNullable<Json>
          source: string
          subject: string | null
          version_no: number
          year_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          diff_summary?: string | null
          entity_type: string
          grade?: string | null
          id?: string
          meta?: NonNullable<Json>
          org_id: string
          payload: NonNullable<Json>
          source?: string
          subject?: string | null
          version_no: number
          year_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          diff_summary?: string | null
          entity_type?: string
          grade?: string | null
          id?: string
          meta?: NonNullable<Json>
          org_id?: string
          payload?: NonNullable<Json>
          source?: string
          subject?: string | null
          version_no?: number
          year_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "curriculum_versions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "curriculum_versions_year_id_fkey"
            columns: ["year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
        ]
      }
      disruptions: {
        Row: {
          affected_grades: string[]
          affected_sections: string[]
          applied_version_id: string | null
          category: string
          created_at: string
          end_date: string | null
          id: string
          lost_days: number
          lost_periods: number
          notes: string | null
          org_id: string
          reason: string
          reported_by: string | null
          school_id: string
          start_date: string | null
          status: string
          updated_at: string
          year_id: string
        }
        ComputedFields: never
        Insert: {
          affected_grades?: string[]
          affected_sections?: string[]
          applied_version_id?: string | null
          category?: string
          created_at?: string
          end_date?: string | null
          id?: string
          lost_days?: number
          lost_periods?: number
          notes?: string | null
          org_id: string
          reason: string
          reported_by?: string | null
          school_id: string
          start_date?: string | null
          status?: string
          updated_at?: string
          year_id: string
        }
        Update: {
          affected_grades?: string[]
          affected_sections?: string[]
          applied_version_id?: string | null
          category?: string
          created_at?: string
          end_date?: string | null
          id?: string
          lost_days?: number
          lost_periods?: number
          notes?: string | null
          org_id?: string
          reason?: string
          reported_by?: string | null
          school_id?: string
          start_date?: string | null
          status?: string
          updated_at?: string
          year_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "disruptions_applied_version_id_fkey"
            columns: ["applied_version_id"]
            isOneToOne: false
            referencedRelation: "curriculum_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "disruptions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "disruptions_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "disruptions_year_id_fkey"
            columns: ["year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          academic_year_id: string
          created_at: string
          end_date: string
          id: string
          name: string
          org_id: string
          prep_days: number
          start_date: string
        }
        ComputedFields: never
        Insert: {
          academic_year_id: string
          created_at?: string
          end_date: string
          id?: string
          name: string
          org_id: string
          prep_days?: number
          start_date: string
        }
        Update: {
          academic_year_id?: string
          created_at?: string
          end_date?: string
          id?: string
          name?: string
          org_id?: string
          prep_days?: number
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "events_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      exam_windows: {
        Row: {
          academic_year_id: string
          created_at: string
          end_date: string
          id: string
          name: string
          org_id: string
          start_date: string
        }
        ComputedFields: never
        Insert: {
          academic_year_id: string
          created_at?: string
          end_date: string
          id?: string
          name: string
          org_id: string
          start_date: string
        }
        Update: {
          academic_year_id?: string
          created_at?: string
          end_date?: string
          id?: string
          name?: string
          org_id?: string
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "exam_windows_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exam_windows_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      grade_subjects: {
        Row: {
          academic_year_id: string
          completed_chapters: string | null
          created_at: string
          grade: string
          id: string
          kind: string
          org_id: string
          periods_per_week: number
          stream: string | null
          subject: string
          teacher_name: string | null
          weekdays: number[]
        }
        ComputedFields: never
        Insert: {
          academic_year_id: string
          completed_chapters?: string | null
          created_at?: string
          grade: string
          id?: string
          kind?: string
          org_id: string
          periods_per_week?: number
          stream?: string | null
          subject: string
          teacher_name?: string | null
          weekdays?: number[]
        }
        Update: {
          academic_year_id?: string
          completed_chapters?: string | null
          created_at?: string
          grade?: string
          id?: string
          kind?: string
          org_id?: string
          periods_per_week?: number
          stream?: string | null
          subject?: string
          teacher_name?: string | null
          weekdays?: number[]
        }
        Relationships: [
          {
            foreignKeyName: "grade_subjects_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grade_subjects_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      health_snapshots: {
        Row: {
          cache_hit_pct: number | null
          captured_at: string
          connections_active: number | null
          connections_max: number | null
          connections_pct: number | null
          db_size_mb: number | null
          deadlocks: number | null
          error_rate_pct: number | null
          errors_5m: number | null
          id: string
          notes: NonNullable<Json>
          rollbacks: number | null
          severity: string
          total_runs_5m: number | null
        }
        ComputedFields: never
        Insert: {
          cache_hit_pct?: number | null
          captured_at?: string
          connections_active?: number | null
          connections_max?: number | null
          connections_pct?: number | null
          db_size_mb?: number | null
          deadlocks?: number | null
          error_rate_pct?: number | null
          errors_5m?: number | null
          id?: string
          notes?: NonNullable<Json>
          rollbacks?: number | null
          severity?: string
          total_runs_5m?: number | null
        }
        Update: {
          cache_hit_pct?: number | null
          captured_at?: string
          connections_active?: number | null
          connections_max?: number | null
          connections_pct?: number | null
          db_size_mb?: number | null
          deadlocks?: number | null
          error_rate_pct?: number | null
          errors_5m?: number | null
          id?: string
          notes?: NonNullable<Json>
          rollbacks?: number | null
          severity?: string
          total_runs_5m?: number | null
        }
        Relationships: []
      }
      holidays: {
        Row: {
          academic_year_id: string
          created_at: string
          date: string
          id: string
          name: string
          org_id: string
          scope: string
        }
        ComputedFields: never
        Insert: {
          academic_year_id: string
          created_at?: string
          date: string
          id?: string
          name: string
          org_id: string
          scope?: string
        }
        Update: {
          academic_year_id?: string
          created_at?: string
          date?: string
          id?: string
          name?: string
          org_id?: string
          scope?: string
        }
        Relationships: [
          {
            foreignKeyName: "holidays_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "holidays_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      invitations: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          org_id: string
          role: Database["public"]["Enums"]["app_role"]
          status: string
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by: string
          org_id: string
          role?: Database["public"]["Enums"]["app_role"]
          status?: string
          token?: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          org_id?: string
          role?: Database["public"]["Enums"]["app_role"]
          status?: string
          token?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invitations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          acquisition_detail: string | null
          acquisition_source: string | null
          assigned_to: string | null
          attribution_label: string
          board: string | null
          country: string | null
          created_at: string
          email: string
          id: string
          message: string | null
          name: string
          notes: string | null
          other_source: string | null
          partner_id: string | null
          partner_name: string | null
          partner_referral_code: string | null
          partner_verification_status: string
          phone: string | null
          school_name: string | null
          source: string | null
          stage: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acquisition_detail?: string | null
          acquisition_source?: string | null
          assigned_to?: string | null
          attribution_label?: string
          board?: string | null
          country?: string | null
          created_at?: string
          email: string
          id?: string
          message?: string | null
          name: string
          notes?: string | null
          other_source?: string | null
          partner_id?: string | null
          partner_name?: string | null
          partner_referral_code?: string | null
          partner_verification_status?: string
          phone?: string | null
          school_name?: string | null
          source?: string | null
          stage?: string
          updated_at?: string
        }
        Update: {
          acquisition_detail?: string | null
          acquisition_source?: string | null
          assigned_to?: string | null
          attribution_label?: string
          board?: string | null
          country?: string | null
          created_at?: string
          email?: string
          id?: string
          message?: string | null
          name?: string
          notes?: string | null
          other_source?: string | null
          partner_id?: string | null
          partner_name?: string | null
          partner_referral_code?: string | null
          partner_verification_status?: string
          phone?: string | null
          school_name?: string | null
          source?: string | null
          stage?: string
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          dedupe_key: string | null
          digest_key: string | null
          email_sent_at: string | null
          id: string
          link: string | null
          read_at: string | null
          school_id: string | null
          severity: string
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          dedupe_key?: string | null
          digest_key?: string | null
          email_sent_at?: string | null
          id?: string
          link?: string | null
          read_at?: string | null
          school_id?: string | null
          severity?: string
          title: string
          type: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          dedupe_key?: string | null
          digest_key?: string | null
          email_sent_at?: string | null
          id?: string
          link?: string | null
          read_at?: string | null
          school_id?: string | null
          severity?: string
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      org_members: {
        Row: {
          created_at: string
          id: string
          org_id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          org_id: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          org_id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_members_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_storage_addons: {
        Row: {
          allocated_at: string | null
          allocation_error: string | null
          allocation_status: string
          created_at: string
          currency: string | null
          current_period_end: string | null
          id: string
          new_storage_gb: number | null
          org_id: string
          payment_reference: string | null
          previous_storage_gb: number | null
          provider: string
          razorpay_payment_id: string | null
          razorpay_subscription_id: string | null
          status: string
          storage_gb: number
          stripe_price_id: string | null
          stripe_subscription_id: string | null
          transaction_amount_minor: number | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          allocated_at?: string | null
          allocation_error?: string | null
          allocation_status?: string
          created_at?: string
          currency?: string | null
          current_period_end?: string | null
          id?: string
          new_storage_gb?: number | null
          org_id: string
          payment_reference?: string | null
          previous_storage_gb?: number | null
          provider?: string
          razorpay_payment_id?: string | null
          razorpay_subscription_id?: string | null
          status?: string
          storage_gb: number
          stripe_price_id?: string | null
          stripe_subscription_id?: string | null
          transaction_amount_minor?: number | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          allocated_at?: string | null
          allocation_error?: string | null
          allocation_status?: string
          created_at?: string
          currency?: string | null
          current_period_end?: string | null
          id?: string
          new_storage_gb?: number | null
          org_id?: string
          payment_reference?: string | null
          previous_storage_gb?: number | null
          provider?: string
          razorpay_payment_id?: string | null
          razorpay_subscription_id?: string | null
          status?: string
          storage_gb?: number
          stripe_price_id?: string | null
          stripe_subscription_id?: string | null
          transaction_amount_minor?: number | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organization_storage_addons_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_storage_allocation_events: {
        Row: {
          created_at: string
          currency: string | null
          existing_storage_gb: number | null
          failure_reason: string | null
          id: string
          metadata: NonNullable<Json>
          new_storage_gb: number | null
          org_id: string | null
          payment_reference: string | null
          payment_status: string
          plan_code: string | null
          provider: string
          provider_payment_id: string | null
          provider_subscription_id: string | null
          school_name: string | null
          storage_provider: string
          storage_purchased_gb: number
          system_action_status: string
          transaction_amount_minor: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string | null
          existing_storage_gb?: number | null
          failure_reason?: string | null
          id?: string
          metadata?: NonNullable<Json>
          new_storage_gb?: number | null
          org_id?: string | null
          payment_reference?: string | null
          payment_status?: string
          plan_code?: string | null
          provider?: string
          provider_payment_id?: string | null
          provider_subscription_id?: string | null
          school_name?: string | null
          storage_provider?: string
          storage_purchased_gb?: number
          system_action_status?: string
          transaction_amount_minor?: number | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          currency?: string | null
          existing_storage_gb?: number | null
          failure_reason?: string | null
          id?: string
          metadata?: NonNullable<Json>
          new_storage_gb?: number | null
          org_id?: string | null
          payment_reference?: string | null
          payment_status?: string
          plan_code?: string | null
          provider?: string
          provider_payment_id?: string | null
          provider_subscription_id?: string | null
          school_name?: string | null
          storage_provider?: string
          storage_purchased_gb?: number
          system_action_status?: string
          transaction_amount_minor?: number | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organization_storage_allocation_events_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_storage_usage_alerts: {
        Row: {
          alert_date: string
          created_at: string
          id: string
          org_id: string
          quota_bytes: number
          sent_at: string
          threshold: number
          used_bytes: number
        }
        ComputedFields: never
        Insert: {
          alert_date?: string
          created_at?: string
          id?: string
          org_id: string
          quota_bytes?: number
          sent_at?: string
          threshold: number
          used_bytes?: number
        }
        Update: {
          alert_date?: string
          created_at?: string
          id?: string
          org_id?: string
          quota_bytes?: number
          sent_at?: string
          threshold?: number
          used_bytes?: number
        }
        Relationships: [
          {
            foreignKeyName: "organization_storage_usage_alerts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_subscription_profiles: {
        Row: {
          billing_cycle: string
          created_at: string
          ends_at: string | null
          extra_storage_gb: number
          id: string
          notes: string | null
          org_id: string
          plan_code: string
          seats_purchased: number
          source: string
          starts_at: string | null
          status: string
          storage_mode: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_cycle?: string
          created_at?: string
          ends_at?: string | null
          extra_storage_gb?: number
          id?: string
          notes?: string | null
          org_id: string
          plan_code: string
          seats_purchased?: number
          source?: string
          starts_at?: string | null
          status?: string
          storage_mode?: string
          updated_at?: string
        }
        Update: {
          billing_cycle?: string
          created_at?: string
          ends_at?: string | null
          extra_storage_gb?: number
          id?: string
          notes?: string | null
          org_id?: string
          plan_code?: string
          seats_purchased?: number
          source?: string
          starts_at?: string | null
          status?: string
          storage_mode?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_subscription_profiles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_subscription_profiles_plan_code_fkey"
            columns: ["plan_code"]
            isOneToOne: false
            referencedRelation: "subscription_plan_catalog"
            referencedColumns: ["plan_code"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string
          id: string
          name: string
          owner_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          owner_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          owner_id?: string
        }
        Relationships: []
      }
      pilot_benefit_requests: {
        Row: {
          approved_amount_minor: number | null
          bank_charges_minor: number
          base_amount_minor: number
          calculation_snapshot: NonNullable<Json>
          company_adjusted_deductions_minor: number
          company_adjustment_reason: string | null
          created_at: string
          eligible_amount_minor: number
          gateway_charges_minor: number
          gst_amount_minor: number
          id: string
          idempotency_key: string
          internal_notes: string | null
          original_razorpay_payment_id: string | null
          other_deductions_minor: number
          pilot_program_id: string
          rejection_reason: string | null
          request_type: string
          requested_at: string
          requested_by: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          school_id: string
          school_notes: string | null
          status: string
          total_paid_minor: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_amount_minor?: number | null
          bank_charges_minor?: number
          base_amount_minor?: number
          calculation_snapshot?: NonNullable<Json>
          company_adjusted_deductions_minor?: number
          company_adjustment_reason?: string | null
          created_at?: string
          eligible_amount_minor?: number
          gateway_charges_minor?: number
          gst_amount_minor?: number
          id?: string
          idempotency_key: string
          internal_notes?: string | null
          original_razorpay_payment_id?: string | null
          other_deductions_minor?: number
          pilot_program_id: string
          rejection_reason?: string | null
          request_type: string
          requested_at?: string
          requested_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          school_id: string
          school_notes?: string | null
          status?: string
          total_paid_minor?: number
          updated_at?: string
        }
        Update: {
          approved_amount_minor?: number | null
          bank_charges_minor?: number
          base_amount_minor?: number
          calculation_snapshot?: NonNullable<Json>
          company_adjusted_deductions_minor?: number
          company_adjustment_reason?: string | null
          created_at?: string
          eligible_amount_minor?: number
          gateway_charges_minor?: number
          gst_amount_minor?: number
          id?: string
          idempotency_key?: string
          internal_notes?: string | null
          original_razorpay_payment_id?: string | null
          other_deductions_minor?: number
          pilot_program_id?: string
          rejection_reason?: string | null
          request_type?: string
          requested_at?: string
          requested_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          school_id?: string
          school_notes?: string | null
          status?: string
          total_paid_minor?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pilot_benefit_requests_pilot_program_id_fkey"
            columns: ["pilot_program_id"]
            isOneToOne: false
            referencedRelation: "pilot_programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pilot_benefit_requests_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      pilot_programs: {
        Row: {
          approval_status: string
          approved_at: string | null
          approved_by: string | null
          approved_plan_id: string | null
          bank_charges_minor: number
          created_at: string
          currency: string
          gateway_charges_minor: number
          gst_amount_minor: number
          gst_treatment: string
          id: string
          internal_notes: string | null
          monthly_base_amount_minor: number
          mou_document_url: string | null
          mou_reference: string | null
          other_deductions_minor: number
          pilot_end_date: string
          pilot_start_date: string
          refund_credit_eligibility_status: string
          school_id: string
          school_name: string | null
          total_paid_minor: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          approved_plan_id?: string | null
          bank_charges_minor?: number
          created_at?: string
          currency?: string
          gateway_charges_minor?: number
          gst_amount_minor?: number
          gst_treatment?: string
          id?: string
          internal_notes?: string | null
          monthly_base_amount_minor?: number
          mou_document_url?: string | null
          mou_reference?: string | null
          other_deductions_minor?: number
          pilot_end_date: string
          pilot_start_date: string
          refund_credit_eligibility_status?: string
          school_id: string
          school_name?: string | null
          total_paid_minor?: number
          updated_at?: string
        }
        Update: {
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          approved_plan_id?: string | null
          bank_charges_minor?: number
          created_at?: string
          currency?: string
          gateway_charges_minor?: number
          gst_amount_minor?: number
          gst_treatment?: string
          id?: string
          internal_notes?: string | null
          monthly_base_amount_minor?: number
          mou_document_url?: string | null
          mou_reference?: string | null
          other_deductions_minor?: number
          pilot_end_date?: string
          pilot_start_date?: string
          refund_credit_eligibility_status?: string
          school_id?: string
          school_name?: string | null
          total_paid_minor?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pilot_programs_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_usage: {
        Row: {
          ai_credits_used: number
          created_at: string
          exports_used: number
          id: string
          period_month: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_credits_used?: number
          created_at?: string
          exports_used?: number
          id?: string
          period_month: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_credits_used?: number
          created_at?: string
          exports_used?: number
          id?: string
          period_month?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      platform_audit_logs: {
        Row: {
          action: string
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          org_id: string | null
          school_name: string | null
          user_agent: string | null
          user_id: string | null
          user_name: string | null
          user_role: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          org_id?: string | null
          school_name?: string | null
          user_agent?: string | null
          user_id?: string | null
          user_name?: string | null
          user_role?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          org_id?: string | null
          school_name?: string | null
          user_agent?: string | null
          user_id?: string | null
          user_name?: string | null
          user_role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "platform_audit_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          acquisition_detail: string | null
          acquisition_source: string | null
          attribution_label: string
          created_at: string
          display_name: string | null
          email: string | null
          id: string
          other_source: string | null
          partner_id: string | null
          partner_name: string | null
          partner_referral_code: string | null
          referred_by_partner_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acquisition_detail?: string | null
          acquisition_source?: string | null
          attribution_label?: string
          created_at?: string
          display_name?: string | null
          email?: string | null
          id: string
          other_source?: string | null
          partner_id?: string | null
          partner_name?: string | null
          partner_referral_code?: string | null
          referred_by_partner_id?: string | null
          updated_at?: string
        }
        Update: {
          acquisition_detail?: string | null
          acquisition_source?: string | null
          attribution_label?: string
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          other_source?: string | null
          partner_id?: string | null
          partner_name?: string | null
          partner_referral_code?: string | null
          referred_by_partner_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      razorpay_webhook_audit: {
        Row: {
          error_code: string | null
          event_type: string
          http_status: number
          id: string
          payload_sha256: string
          processed_at: string | null
          processing_status: string
          provider_event_key: string | null
          received_at: string
          signature_valid: boolean
        }
        ComputedFields: never
        Insert: {
          error_code?: string | null
          event_type: string
          http_status: number
          id?: string
          payload_sha256: string
          processed_at?: string | null
          processing_status: string
          provider_event_key?: string | null
          received_at?: string
          signature_valid: boolean
        }
        Update: {
          error_code?: string | null
          event_type?: string
          http_status?: number
          id?: string
          payload_sha256?: string
          processed_at?: string | null
          processing_status?: string
          provider_event_key?: string | null
          received_at?: string
          signature_valid?: boolean
        }
        Relationships: []
      }
      referral_attributions: {
        Row: {
          attributed_at: string
          code_used: string
          id: string
          is_house_fallback: boolean
          org_id: string
          partner_id: string
          source_url: string | null
        }
        ComputedFields: never
        Insert: {
          attributed_at?: string
          code_used: string
          id?: string
          is_house_fallback?: boolean
          org_id: string
          partner_id: string
          source_url?: string | null
        }
        Update: {
          attributed_at?: string
          code_used?: string
          id?: string
          is_house_fallback?: boolean
          org_id?: string
          partner_id?: string
          source_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "referral_attributions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_attributions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "referral_partners"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_commissions: {
        Row: {
          accrued_at: string
          commission_cents: number
          commission_rate: number
          currency: string
          gross_amount_cents: number
          id: string
          notes: string | null
          org_id: string
          paid_at: string | null
          partner_id: string
          payout_id: string | null
          status: string
          stripe_charge_id: string | null
          stripe_invoice_id: string
        }
        ComputedFields: never
        Insert: {
          accrued_at?: string
          commission_cents: number
          commission_rate?: number
          currency?: string
          gross_amount_cents: number
          id?: string
          notes?: string | null
          org_id: string
          paid_at?: string | null
          partner_id: string
          payout_id?: string | null
          status?: string
          stripe_charge_id?: string | null
          stripe_invoice_id: string
        }
        Update: {
          accrued_at?: string
          commission_cents?: number
          commission_rate?: number
          currency?: string
          gross_amount_cents?: number
          id?: string
          notes?: string | null
          org_id?: string
          paid_at?: string | null
          partner_id?: string
          payout_id?: string | null
          status?: string
          stripe_charge_id?: string | null
          stripe_invoice_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "referral_commissions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_commissions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "referral_partners"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_enforcement_actions: {
        Row: {
          action: string
          created_at: string
          decided_at: string | null
          decided_by: string | null
          evidence_url: string | null
          forfeited_amount_cents: number | null
          id: string
          notice_text: string | null
          partner_id: string
          reason_category: string
          responded_at: string | null
          response_due_at: string | null
          response_text: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          evidence_url?: string | null
          forfeited_amount_cents?: number | null
          id?: string
          notice_text?: string | null
          partner_id: string
          reason_category: string
          responded_at?: string | null
          response_due_at?: string | null
          response_text?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          evidence_url?: string | null
          forfeited_amount_cents?: number | null
          id?: string
          notice_text?: string | null
          partner_id?: string
          reason_category?: string
          responded_at?: string | null
          response_due_at?: string | null
          response_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "referral_enforcement_actions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "referral_partners"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_partners: {
        Row: {
          code: string
          created_at: string
          display_name: string
          id: string
          is_house: boolean
          nda_accepted_at: string | null
          payout_email: string | null
          payout_method: string
          status: string
          status_changed_at: string | null
          status_changed_by: string | null
          status_reason: string | null
          terms_accepted_at: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          display_name: string
          id?: string
          is_house?: boolean
          nda_accepted_at?: string | null
          payout_email?: string | null
          payout_method?: string
          status?: string
          status_changed_at?: string | null
          status_changed_by?: string | null
          status_reason?: string | null
          terms_accepted_at?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          display_name?: string
          id?: string
          is_house?: boolean
          nda_accepted_at?: string | null
          payout_email?: string | null
          payout_method?: string
          status?: string
          status_changed_at?: string | null
          status_changed_by?: string | null
          status_reason?: string | null
          terms_accepted_at?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      referral_payouts: {
        Row: {
          created_at: string
          currency: string
          external_ref: string | null
          id: string
          paid_at: string | null
          partner_id: string
          period_end: string
          period_start: string
          provider: string
          status: string
          total_cents: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          external_ref?: string | null
          id?: string
          paid_at?: string | null
          partner_id: string
          period_end: string
          period_start: string
          provider?: string
          status?: string
          total_cents: number
        }
        Update: {
          created_at?: string
          currency?: string
          external_ref?: string | null
          id?: string
          paid_at?: string | null
          partner_id?: string
          period_end?: string
          period_start?: string
          provider?: string
          status?: string
          total_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: "referral_payouts_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "referral_partners"
            referencedColumns: ["id"]
          },
        ]
      }
      refund_transactions: {
        Row: {
          approved_refund_amount_minor: number
          benefit_request_id: string
          completed_at: string | null
          created_at: string
          currency: string
          failure_reason: string | null
          gateway_refund_id: string | null
          id: string
          initiated_at: string | null
          original_payment_id: string | null
          payment_gateway: string
          raw_gateway_response: NonNullable<Json>
          refund_status: string
          school_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_refund_amount_minor: number
          benefit_request_id: string
          completed_at?: string | null
          created_at?: string
          currency?: string
          failure_reason?: string | null
          gateway_refund_id?: string | null
          id?: string
          initiated_at?: string | null
          original_payment_id?: string | null
          payment_gateway?: string
          raw_gateway_response?: NonNullable<Json>
          refund_status?: string
          school_id: string
          updated_at?: string
        }
        Update: {
          approved_refund_amount_minor?: number
          benefit_request_id?: string
          completed_at?: string | null
          created_at?: string
          currency?: string
          failure_reason?: string | null
          gateway_refund_id?: string | null
          id?: string
          initiated_at?: string | null
          original_payment_id?: string | null
          payment_gateway?: string
          raw_gateway_response?: NonNullable<Json>
          refund_status?: string
          school_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "refund_transactions_benefit_request_id_fkey"
            columns: ["benefit_request_id"]
            isOneToOne: true
            referencedRelation: "pilot_benefit_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "refund_transactions_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      school_credit_ledger: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          credit_amount_minor: number
          currency: string
          id: string
          notes: string | null
          remaining_amount_minor: number
          school_id: string
          source_reference_id: string | null
          source_type: string
          status: string
          updated_at: string
          used_amount_minor: number
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          credit_amount_minor: number
          currency?: string
          id?: string
          notes?: string | null
          remaining_amount_minor: number
          school_id: string
          source_reference_id?: string | null
          source_type?: string
          status?: string
          updated_at?: string
          used_amount_minor?: number
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          credit_amount_minor?: number
          currency?: string
          id?: string
          notes?: string | null
          remaining_amount_minor?: number
          school_id?: string
          source_reference_id?: string | null
          source_type?: string
          status?: string
          updated_at?: string
          used_amount_minor?: number
        }
        Relationships: [
          {
            foreignKeyName: "school_credit_ledger_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_credit_ledger_source_reference_id_fkey"
            columns: ["source_reference_id"]
            isOneToOne: true
            referencedRelation: "pilot_benefit_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      school_crm_contacts: {
        Row: {
          contact_type: string
          created_at: string
          created_by: string | null
          email: string | null
          full_name: string
          grade: string | null
          id: string
          notes: string | null
          org_id: string
          phone: string | null
          relationship: string | null
          section: string | null
          student_name: string | null
          tags: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_type?: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          full_name: string
          grade?: string | null
          id?: string
          notes?: string | null
          org_id: string
          phone?: string | null
          relationship?: string | null
          section?: string | null
          student_name?: string | null
          tags?: string[]
          updated_at?: string
        }
        Update: {
          contact_type?: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          full_name?: string
          grade?: string | null
          id?: string
          notes?: string | null
          org_id?: string
          phone?: string | null
          relationship?: string | null
          section?: string | null
          student_name?: string | null
          tags?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_crm_contacts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      school_crm_enquiries: {
        Row: {
          created_at: string
          created_by: string | null
          email: string | null
          grade_interest: string | null
          guardian_name: string
          id: string
          next_follow_up_at: string | null
          notes: string | null
          org_id: string
          phone: string | null
          source: string | null
          status: string
          student_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          email?: string | null
          grade_interest?: string | null
          guardian_name: string
          id?: string
          next_follow_up_at?: string | null
          notes?: string | null
          org_id: string
          phone?: string | null
          source?: string | null
          status?: string
          student_name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          email?: string | null
          grade_interest?: string | null
          guardian_name?: string
          id?: string
          next_follow_up_at?: string | null
          notes?: string | null
          org_id?: string
          phone?: string | null
          source?: string | null
          status?: string
          student_name?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_crm_enquiries_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      school_crm_interactions: {
        Row: {
          body: string | null
          completed_at: string | null
          contact_id: string | null
          created_at: string
          created_by: string | null
          due_at: string | null
          enquiry_id: string | null
          id: string
          interaction_type: string
          org_id: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          due_at?: string | null
          enquiry_id?: string | null
          id?: string
          interaction_type?: string
          org_id: string
          subject: string
          updated_at?: string
        }
        Update: {
          body?: string | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          due_at?: string | null
          enquiry_id?: string | null
          id?: string
          interaction_type?: string
          org_id?: string
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_crm_interactions_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "school_crm_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_crm_interactions_enquiry_id_fkey"
            columns: ["enquiry_id"]
            isOneToOne: false
            referencedRelation: "school_crm_enquiries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_crm_interactions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      school_data_security_framework: {
        Row: {
          assurance_statement: string
          controls: NonNullable<Json>
          created_at: string
          effective_at: string
          framework_key: string
          id: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assurance_statement: string
          controls?: NonNullable<Json>
          created_at?: string
          effective_at?: string
          framework_key: string
          id?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          assurance_statement?: string
          controls?: NonNullable<Json>
          created_at?: string
          effective_at?: string
          framework_key?: string
          id?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      school_module_permissions: {
        Row: {
          can_approve: boolean
          can_delete: boolean
          can_download: boolean
          can_edit: boolean
          can_generate: boolean
          can_manage: boolean
          can_view: boolean
          granted_at: string
          granted_by: string | null
          id: string
          module: string
          org_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          can_approve?: boolean
          can_delete?: boolean
          can_download?: boolean
          can_edit?: boolean
          can_generate?: boolean
          can_manage?: boolean
          can_view?: boolean
          granted_at?: string
          granted_by?: string | null
          id?: string
          module: string
          org_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          can_approve?: boolean
          can_delete?: boolean
          can_download?: boolean
          can_edit?: boolean
          can_generate?: boolean
          can_manage?: boolean
          can_view?: boolean
          granted_at?: string
          granted_by?: string | null
          id?: string
          module?: string
          org_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_module_permissions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      school_recycle_bin: {
        Row: {
          deleted_at: string
          deleted_by: string | null
          id: string
          metadata: NonNullable<Json>
          org_id: string
          purged_at: string | null
          purged_by: string | null
          record_label: string | null
          restored_at: string | null
          restored_by: string | null
          retention_until: string
          school_id: string | null
          source_id: string
          source_table: string
        }
        ComputedFields: never
        Insert: {
          deleted_at?: string
          deleted_by?: string | null
          id?: string
          metadata?: NonNullable<Json>
          org_id: string
          purged_at?: string | null
          purged_by?: string | null
          record_label?: string | null
          restored_at?: string | null
          restored_by?: string | null
          retention_until?: string
          school_id?: string | null
          source_id: string
          source_table: string
        }
        Update: {
          deleted_at?: string
          deleted_by?: string | null
          id?: string
          metadata?: NonNullable<Json>
          org_id?: string
          purged_at?: string | null
          purged_by?: string | null
          record_label?: string | null
          restored_at?: string | null
          restored_by?: string | null
          retention_until?: string
          school_id?: string | null
          source_id?: string
          source_table?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_recycle_bin_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_recycle_bin_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      school_storage_objects: {
        Row: {
          academic_year_id: string | null
          archive_reason: string | null
          archive_storage_class: string
          archived_at: string | null
          archived_by: string | null
          bucket: string
          category: string
          completed_at: string | null
          compressed_size_bytes: number | null
          content_type: string
          created_at: string
          deleted_at: string | null
          file_name: string
          id: string
          object_key: string
          org_id: string
          size_bytes: number
          status: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          academic_year_id?: string | null
          archive_reason?: string | null
          archive_storage_class?: string
          archived_at?: string | null
          archived_by?: string | null
          bucket: string
          category?: string
          completed_at?: string | null
          compressed_size_bytes?: number | null
          content_type?: string
          created_at?: string
          deleted_at?: string | null
          file_name: string
          id?: string
          object_key: string
          org_id: string
          size_bytes: number
          status?: string
          uploaded_by?: string | null
        }
        Update: {
          academic_year_id?: string | null
          archive_reason?: string | null
          archive_storage_class?: string
          archived_at?: string | null
          archived_by?: string | null
          bucket?: string
          category?: string
          completed_at?: string | null
          compressed_size_bytes?: number | null
          content_type?: string
          created_at?: string
          deleted_at?: string | null
          file_name?: string
          id?: string
          object_key?: string
          org_id?: string
          size_bytes?: number
          status?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "school_storage_objects_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_storage_objects_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      school_super_admin_declarations: {
        Row: {
          active: boolean
          authorization_notes: string | null
          authorized_at: string
          created_at: string
          created_by: string | null
          designation: string
          email: string
          id: string
          mobile: string | null
          org_id: string
          super_admin_name: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          authorization_notes?: string | null
          authorized_at?: string
          created_at?: string
          created_by?: string | null
          designation: string
          email: string
          id?: string
          mobile?: string | null
          org_id: string
          super_admin_name: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          active?: boolean
          authorization_notes?: string | null
          authorized_at?: string
          created_at?: string
          created_by?: string | null
          designation?: string
          email?: string
          id?: string
          mobile?: string | null
          org_id?: string
          super_admin_name?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "school_super_admin_declarations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      schools: {
        Row: {
          acquisition_detail: string | null
          acquisition_locked_at: string | null
          acquisition_source: string | null
          attribution_label: string
          board: string | null
          city: string | null
          country: string | null
          created_at: string
          currency: string | null
          fee_tier: string | null
          id: string
          latitude: number | null
          longitude: number | null
          monthly_fee_per_student: number | null
          name: string
          org_id: string
          other_source: string | null
          partner_id: string | null
          partner_name: string | null
          partner_referral_code: string | null
          region: string | null
          state_province: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acquisition_detail?: string | null
          acquisition_locked_at?: string | null
          acquisition_source?: string | null
          attribution_label?: string
          board?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          currency?: string | null
          fee_tier?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          monthly_fee_per_student?: number | null
          name: string
          org_id: string
          other_source?: string | null
          partner_id?: string | null
          partner_name?: string | null
          partner_referral_code?: string | null
          region?: string | null
          state_province?: string | null
          updated_at?: string
        }
        Update: {
          acquisition_detail?: string | null
          acquisition_locked_at?: string | null
          acquisition_source?: string | null
          attribution_label?: string
          board?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          currency?: string | null
          fee_tier?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          monthly_fee_per_student?: number | null
          name?: string
          org_id?: string
          other_source?: string | null
          partner_id?: string | null
          partner_name?: string | null
          partner_referral_code?: string | null
          region?: string | null
          state_province?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "schools_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      site_page_views: {
        Row: {
          created_at: string
          id: string
          page_title: string | null
          path: string
          referrer: string | null
          screen_height: number | null
          screen_width: number | null
          user_agent: string | null
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          page_title?: string | null
          path: string
          referrer?: string | null
          screen_height?: number | null
          screen_width?: number | null
          user_agent?: string | null
          visitor_id: string
        }
        Update: {
          created_at?: string
          id?: string
          page_title?: string | null
          path?: string
          referrer?: string | null
          screen_height?: number | null
          screen_width?: number | null
          user_agent?: string | null
          visitor_id?: string
        }
        Relationships: []
      }
      subject_curricula: {
        Row: {
          chapters: NonNullable<Json>
          created_at: string
          deleted_at: string | null
          grade: string
          id: string
          meta: NonNullable<Json>
          subject: string
          updated_at: string
          user_id: string
          year_id: string
        }
        ComputedFields: never
        Insert: {
          chapters?: NonNullable<Json>
          created_at?: string
          deleted_at?: string | null
          grade: string
          id?: string
          meta?: NonNullable<Json>
          subject: string
          updated_at?: string
          user_id: string
          year_id: string
        }
        Update: {
          chapters?: NonNullable<Json>
          created_at?: string
          deleted_at?: string | null
          grade?: string
          id?: string
          meta?: NonNullable<Json>
          subject?: string
          updated_at?: string
          user_id?: string
          year_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subject_curricula_year_id_fkey"
            columns: ["year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_plan_catalog: {
        Row: {
          active: boolean
          annual_inr: number | null
          annual_usd: number | null
          campus_limit: number
          created_at: string
          feature_flags: NonNullable<Json>
          grade_coverage: string[] | null
          gst_inclusive: boolean
          monthly_credits: number
          monthly_inr: number
          monthly_usd: number
          plan_code: string
          plan_id: string | null
          plan_name: string
          school_level: string
          storage_gb: number
          subject_limit: number
          updated_at: string
          user_limit: number
          variant: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          annual_inr?: number | null
          annual_usd?: number | null
          campus_limit?: number
          created_at?: string
          feature_flags?: NonNullable<Json>
          grade_coverage?: string[] | null
          gst_inclusive?: boolean
          monthly_credits?: number
          monthly_inr?: number
          monthly_usd?: number
          plan_code: string
          plan_id?: string | null
          plan_name: string
          school_level: string
          storage_gb?: number
          subject_limit?: number
          updated_at?: string
          user_limit?: number
          variant: string
        }
        Update: {
          active?: boolean
          annual_inr?: number | null
          annual_usd?: number | null
          campus_limit?: number
          created_at?: string
          feature_flags?: NonNullable<Json>
          grade_coverage?: string[] | null
          gst_inclusive?: boolean
          monthly_credits?: number
          monthly_inr?: number
          monthly_usd?: number
          plan_code?: string
          plan_id?: string | null
          plan_name?: string
          school_level?: string
          storage_gb?: number
          subject_limit?: number
          updated_at?: string
          user_limit?: number
          variant?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          acquisition_detail: string | null
          acquisition_locked_at: string | null
          acquisition_source: string | null
          attribution_label: string
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          extra_seats: number
          grace_until: string | null
          gst_charged_separately: boolean
          gst_rate: number
          id: string
          last_payment_failed_at: string | null
          last_payment_failure_reason: string | null
          other_source: string | null
          partner_id: string | null
          partner_name: string | null
          partner_referral_code: string | null
          price_id: string
          product_id: string | null
          provider: string
          razorpay_customer_id: string | null
          razorpay_payment_id: string | null
          razorpay_plan_id: string | null
          razorpay_short_url: string | null
          razorpay_subscription_id: string | null
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acquisition_detail?: string | null
          acquisition_locked_at?: string | null
          acquisition_source?: string | null
          attribution_label?: string
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          extra_seats?: number
          grace_until?: string | null
          gst_charged_separately?: boolean
          gst_rate?: number
          id?: string
          last_payment_failed_at?: string | null
          last_payment_failure_reason?: string | null
          other_source?: string | null
          partner_id?: string | null
          partner_name?: string | null
          partner_referral_code?: string | null
          price_id: string
          product_id?: string | null
          provider?: string
          razorpay_customer_id?: string | null
          razorpay_payment_id?: string | null
          razorpay_plan_id?: string | null
          razorpay_short_url?: string | null
          razorpay_subscription_id?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          acquisition_detail?: string | null
          acquisition_locked_at?: string | null
          acquisition_source?: string | null
          attribution_label?: string
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          extra_seats?: number
          grace_until?: string | null
          gst_charged_separately?: boolean
          gst_rate?: number
          id?: string
          last_payment_failed_at?: string | null
          last_payment_failure_reason?: string | null
          other_source?: string | null
          partner_id?: string | null
          partner_name?: string | null
          partner_referral_code?: string | null
          price_id?: string
          product_id?: string | null
          provider?: string
          razorpay_customer_id?: string | null
          razorpay_payment_id?: string | null
          razorpay_plan_id?: string | null
          razorpay_short_url?: string | null
          razorpay_subscription_id?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      teacher_assignments: {
        Row: {
          academic_year_id: string
          created_at: string
          created_by: string | null
          grade: string
          id: string
          org_id: string
          school_id: string
          section: string | null
          subject: string
          teacher_user_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          academic_year_id: string
          created_at?: string
          created_by?: string | null
          grade: string
          id?: string
          org_id: string
          school_id: string
          section?: string | null
          subject: string
          teacher_user_id: string
          updated_at?: string
        }
        Update: {
          academic_year_id?: string
          created_at?: string
          created_by?: string | null
          grade?: string
          id?: string
          org_id?: string
          school_id?: string
          section?: string | null
          subject?: string
          teacher_user_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_assignments_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teacher_assignments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teacher_assignments_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      teaching_progress_logs: {
        Row: {
          academic_year_id: string
          actual_chapter: string | null
          actual_date: string
          actual_topics: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          evidence_url: string | null
          grade: string
          id: string
          org_id: string
          periods_taken: number
          planned_date: string | null
          planned_topic: string | null
          remarks: string | null
          school_id: string | null
          section: string | null
          status: string
          subject: string
          teacher_assignment_id: string | null
          teacher_user_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          academic_year_id: string
          actual_chapter?: string | null
          actual_date?: string
          actual_topics: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          evidence_url?: string | null
          grade: string
          id?: string
          org_id: string
          periods_taken?: number
          planned_date?: string | null
          planned_topic?: string | null
          remarks?: string | null
          school_id?: string | null
          section?: string | null
          status: string
          subject: string
          teacher_assignment_id?: string | null
          teacher_user_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          academic_year_id?: string
          actual_chapter?: string | null
          actual_date?: string
          actual_topics?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          evidence_url?: string | null
          grade?: string
          id?: string
          org_id?: string
          periods_taken?: number
          planned_date?: string | null
          planned_topic?: string | null
          remarks?: string | null
          school_id?: string | null
          section?: string | null
          status?: string
          subject?: string
          teacher_assignment_id?: string | null
          teacher_user_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "teaching_progress_logs_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teaching_progress_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teaching_progress_logs_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teaching_progress_logs_teacher_assignment_id_fkey"
            columns: ["teacher_assignment_id"]
            isOneToOne: false
            referencedRelation: "teacher_assignments"
            referencedColumns: ["id"]
          },
        ]
      }
      tester_access_grants: {
        Row: {
          access_scope: string
          created_at: string
          display_name: string | null
          email: string
          ends_at: string | null
          id: string
          invited_by: string | null
          module_flags: NonNullable<Json>
          notes: string | null
          revoked_at: string | null
          revoked_by: string | null
          starts_at: string
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          access_scope?: string
          created_at?: string
          display_name?: string | null
          email: string
          ends_at?: string | null
          id?: string
          invited_by?: string | null
          module_flags?: NonNullable<Json>
          notes?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          starts_at?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          access_scope?: string
          created_at?: string
          display_name?: string | null
          email?: string
          ends_at?: string | null
          id?: string
          invited_by?: string | null
          module_flags?: NonNullable<Json>
          notes?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          starts_at?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      textbooks_input: {
        Row: {
          ai_recommended: boolean
          author: string | null
          created_at: string
          edition_year: number | null
          grade_subject_id: string
          id: string
          org_id: string
          publisher: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          ai_recommended?: boolean
          author?: string | null
          created_at?: string
          edition_year?: number | null
          grade_subject_id: string
          id?: string
          org_id: string
          publisher?: string | null
          title?: string | null
        }
        Update: {
          ai_recommended?: boolean
          author?: string | null
          created_at?: string
          edition_year?: number | null
          grade_subject_id?: string
          id?: string
          org_id?: string
          publisher?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "textbooks_input_grade_subject_id_fkey"
            columns: ["grade_subject_id"]
            isOneToOne: false
            referencedRelation: "grade_subjects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "textbooks_input_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      training_days: {
        Row: {
          academic_year_id: string
          created_at: string
          date: string
          id: string
          name: string
          org_id: string
        }
        ComputedFields: never
        Insert: {
          academic_year_id: string
          created_at?: string
          date: string
          id?: string
          name: string
          org_id: string
        }
        Update: {
          academic_year_id?: string
          created_at?: string
          date?: string
          id?: string
          name?: string
          org_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_days_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_days_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          org_id: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          org_id?: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          org_id?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_session_registry: {
        Row: {
          device_info: string | null
          first_seen_at: string
          id: string
          ip_address: unknown
          last_seen_at: string
          org_id: string | null
          revoked_at: string | null
          revoked_by: string | null
          session_label: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          device_info?: string | null
          first_seen_at?: string
          id?: string
          ip_address?: unknown
          last_seen_at?: string
          org_id?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          session_label?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          device_info?: string | null
          first_seen_at?: string
          id?: string
          ip_address?: unknown
          last_seen_at?: string
          org_id?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          session_label?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_session_registry_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      v2_ai_output_edits: {
        Row: {
          created_at: string
          edit_summary: string
          id: string
          output_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          edit_summary?: string
          id?: string
          output_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          edit_summary?: string
          id?: string
          output_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "v2_ai_output_edits_output_id_fkey"
            columns: ["output_id"]
            isOneToOne: false
            referencedRelation: "v2_ai_outputs"
            referencedColumns: ["id"]
          },
        ]
      }
      v2_ai_outputs: {
        Row: {
          content: string
          created_at: string
          grade: string | null
          id: string
          module: string
          org_id: string
          params: NonNullable<Json>
          resource_type: string
          status: string
          subject: string | null
          title: string
          updated_at: string
          user_id: string
          year_id: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          grade?: string | null
          id?: string
          module: string
          org_id: string
          params?: NonNullable<Json>
          resource_type: string
          status?: string
          subject?: string | null
          title: string
          updated_at?: string
          user_id: string
          year_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          grade?: string | null
          id?: string
          module?: string
          org_id?: string
          params?: NonNullable<Json>
          resource_type?: string
          status?: string
          subject?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          year_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "v2_ai_outputs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "v2_ai_outputs_year_id_fkey"
            columns: ["year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
        ]
      }
      v2_parent_messages: {
        Row: {
          audience: string
          communication_type: string
          content: string
          created_at: string
          id: string
          language: string
          org_id: string
          prompt: string
          status: string
          updated_at: string
          user_id: string
          year_id: string | null
        }
        ComputedFields: never
        Insert: {
          audience: string
          communication_type: string
          content: string
          created_at?: string
          id?: string
          language?: string
          org_id: string
          prompt: string
          status?: string
          updated_at?: string
          user_id: string
          year_id?: string | null
        }
        Update: {
          audience?: string
          communication_type?: string
          content?: string
          created_at?: string
          id?: string
          language?: string
          org_id?: string
          prompt?: string
          status?: string
          updated_at?: string
          user_id?: string
          year_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "v2_parent_messages_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "v2_parent_messages_year_id_fkey"
            columns: ["year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
        ]
      }
      v2_simulations: {
        Row: {
          created_at: string
          id: string
          inputs: NonNullable<Json>
          org_id: string
          result: NonNullable<Json>
          scenario_type: string
          user_id: string
          year_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          inputs?: NonNullable<Json>
          org_id: string
          result?: NonNullable<Json>
          scenario_type: string
          user_id: string
          year_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          inputs?: NonNullable<Json>
          org_id?: string
          result?: NonNullable<Json>
          scenario_type?: string
          user_id?: string
          year_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "v2_simulations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "v2_simulations_year_id_fkey"
            columns: ["year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
        ]
      }
      vacation_breaks: {
        Row: {
          academic_year_id: string
          created_at: string
          end_date: string
          id: string
          name: string
          org_id: string
          start_date: string
        }
        ComputedFields: never
        Insert: {
          academic_year_id: string
          created_at?: string
          end_date: string
          id?: string
          name: string
          org_id: string
          start_date: string
        }
        Update: {
          academic_year_id?: string
          created_at?: string
          end_date?: string
          id?: string
          name?: string
          org_id?: string
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "vacation_breaks_academic_year_id_fkey"
            columns: ["academic_year_id"]
            isOneToOne: false
            referencedRelation: "academic_years"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacation_breaks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      ai_classes_launch_grade_allowed: {
        Args: { p_grade: string }
        Returns: boolean
      }
      ai_classes_launch_grades_allowed: {
        Args: { p_grades: string[] }
        Returns: boolean
      }
      append_curriculum_version: {
        Args: {
          _created_by: string
          _diff_summary: string
          _entity_type: string
          _grade: string
          _meta: Json
          _payload: Json
          _source: string
          _subject: string
          _year_id: string
        }
        Returns: {
          created_at: string
          created_by: string | null
          diff_summary: string | null
          entity_type: string
          grade: string | null
          id: string
          meta: NonNullable<Json>
          org_id: string
          payload: NonNullable<Json>
          source: string
          subject: string | null
          version_no: number
          year_id: string
        }
        SetofOptions: {
          from: "*"
          to: "curriculum_versions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      consume_ai_credits: {
        Args: {
          _check_env?: string
          _cost: number
          _monthly_quota: number
          _user_id: string
        }
        Returns: number
      }
      current_org_plan_code: { Args: { _org_id: string }; Returns: string }
      get_ai_credit_balance: {
        Args: { _check_env?: string; _monthly_quota: number; _user_id: string }
        Returns: Json
      }
      get_health_metrics: { Args: Record<PropertyKey, never>; Returns: Json }
      get_site_visitor_counts: {
        Args: { _since?: string }
        Returns: {
          visitors: number
          visits: number
        }[]
      }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_active_tester: {
        Args: { feature?: string; user_uuid: string }
        Returns: boolean
      }
      is_assigned_teacher: {
        Args: {
          _grade: string
          _subject: string
          _user_id: string
          _year_id: string
        }
        Returns: boolean
      }
      is_org_admin: { Args: { _org_id: string }; Returns: boolean }
      is_org_member: { Args: { _org_id: string }; Returns: boolean }
      org_has_feature: {
        Args: { _feature: string; _org_id: string }
        Returns: boolean
      }
      premium_claim_generation: {
        Args: { p_grade: string; p_hash: string; p_org: string; p_user: string }
        Returns: string
      }
      premium_claim_order_creation: {
        Args: { p_subscription: string }
        Returns: boolean
      }
      premium_create_quote: {
        Args: { p_code: string; p_interval: string; p_org: string }
        Returns: Json
      }
      premium_has_class: {
        Args: { p_grade: string; p_org: string; p_user?: string }
        Returns: boolean
      }
      premium_release_order_creation: {
        Args: { p_subscription: string }
        Returns: undefined
      }
      premium_reset_order_creation: {
        Args: { p_code: string; p_interval: string; p_org: string }
        Returns: undefined
      }
      premium_revoke_refund: {
        Args: { p_payment: string; p_subscription: string }
        Returns: undefined
      }
      premium_settle_payment: {
        Args: {
          p_amount: number
          p_currency: string
          p_invoice?: string
          p_order: string
          p_payment: string
        }
        Returns: string
      }
      premium_start_trial: {
        Args: { p_code: string; p_interval: string; p_org: string }
        Returns: {
          activated_by: string | null
          converted_subscription_id: string | null
          created_at: string
          ends_at: string
          id: string
          intended_billing_interval: string
          org_id: string
          package_code: string
          selected_grades: string[]
          starts_at: string
          status: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "ai_education_premium_trials"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      record_export: { Args: { _user_id: string }; Returns: number }
      record_site_page_view: {
        Args: {
          _page_title?: string
          _path: string
          _referrer?: string
          _screen_height?: number
          _screen_width?: number
          _user_agent?: string
          _visitor_id: string
        }
        Returns: undefined
      }
      refund_ai_credits: {
        Args: { _amount: number; _check_env?: string; _user_id: string }
        Returns: undefined
      }
      reserve_school_storage_upload: {
        Args: {
          p_academic_year_id?: string
          p_bucket: string
          p_category: string
          p_content_type: string
          p_file_name: string
          p_id: string
          p_key: string
          p_org: string
          p_quota_bytes: number
          p_size_bytes: number
          p_user: string
        }
        Returns: undefined
      }
      save_ai_timetable: {
        Args: {
          p_available_periods: number
          p_contingency_percent: number
          p_curriculum_version: string
          p_grade: number
          p_period_minutes: number
          p_periods: Json
          p_periods_per_week: number
          p_required_periods: number
          p_section_name: string
          p_session_id: string
          p_teaching_weekdays: Json
          p_unavailable_dates: Json
        }
        Returns: string
      }
      school_storage_used_bytes: {
        Args: { target_org_id: string }
        Returns: number
      }
    }
    Enums: {
      app_role: "admin" | "teacher" | "super_admin" | "coordinator" | "viewer"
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
      app_role: ["admin", "teacher", "super_admin", "coordinator", "viewer"],
    },
  },
} as const
