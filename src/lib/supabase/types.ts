export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = "owner" | "executive" | "operator";
export type DataConfidence = "low" | "medium" | "high";
export type BrandRightsState =
  | "available_confirmed"
  | "restricted"
  | "committed"
  | "rights_need_confirmation";

export type RightsState =
  | "signal_only"
  | "owner_estate_to_identify"
  | "rights_need_confirmation"
  | "diligence_in_progress"
  | "not_pursuing"
  | "cleared_for_authorized_outreach"
  | "acquired_licensed";

export type OpportunityStage =
  | "sourced"
  | "qualified"
  | "outreach"
  | "discovery"
  | "proposal"
  | "negotiation"
  | "legal_review"
  | "executed"
  | "active";

export type WorkItemKind = "approval" | "task" | "obligation" | "escalation";
export type AgentRunStatus = "success" | "failed" | "needs_approval" | "running";
export type CandidateSourceLane = "bankruptcy" | "trademark_event" | "patent_event" | "asset_lead";
export type IpMatterKind = "trademark" | "copyright" | "domain";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          role: UserRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      brands: {
        Row: {
          id: string;
          name: string;
          slug: string;
          status: string;
          thesis: string | null;
          hero_image_url: string | null;
          logo_url: string | null;
          responsible_profile_id: string | null;
          data_confidence: DataConfidence;
          last_reviewed_at: string | null;
          next_review_at: string | null;
          sample_data: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          status?: string;
          thesis?: string | null;
          hero_image_url?: string | null;
          logo_url?: string | null;
          responsible_profile_id?: string | null;
          data_confidence?: DataConfidence;
          last_reviewed_at?: string | null;
          next_review_at?: string | null;
          sample_data?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          status?: string;
          thesis?: string | null;
          hero_image_url?: string | null;
          logo_url?: string | null;
          responsible_profile_id?: string | null;
          data_confidence?: DataConfidence;
          last_reviewed_at?: string | null;
          next_review_at?: string | null;
          sample_data?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      brand_rights: {
        Row: {
          id: string;
          brand_id: string;
          category: string;
          territory: string;
          channel: string;
          state: BrandRightsState;
          source_url: string | null;
          effective_date: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          brand_id: string;
          category: string;
          territory: string;
          channel: string;
          state?: BrandRightsState;
          source_url?: string | null;
          effective_date?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          brand_id?: string;
          category?: string;
          territory?: string;
          channel?: string;
          state?: BrandRightsState;
          source_url?: string | null;
          effective_date?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      partners: {
        Row: {
          id: string;
          name: string;
          type: string;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          type: string;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          type?: string;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      contacts: {
        Row: {
          id: string;
          partner_id: string;
          name: string;
          email: string | null;
          role: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          partner_id: string;
          name: string;
          email?: string | null;
          role?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          partner_id?: string;
          name?: string;
          email?: string | null;
          role?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      opportunities: {
        Row: {
          id: string;
          brand_id: string;
          partner_id: string;
          type: string;
          stage: OpportunityStage;
          rights_state: RightsState;
          owner_id: string | null;
          next_action: string | null;
          next_action_date: string | null;
          probability_band: string | null;
          blocker: string | null;
          approval_required: boolean;
          source_url: string | null;
          last_interaction_at: string | null;
          sample_data: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          brand_id: string;
          partner_id: string;
          type: string;
          stage?: OpportunityStage;
          rights_state?: RightsState;
          owner_id?: string | null;
          next_action?: string | null;
          next_action_date?: string | null;
          probability_band?: string | null;
          blocker?: string | null;
          approval_required?: boolean;
          source_url?: string | null;
          last_interaction_at?: string | null;
          sample_data?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          brand_id?: string;
          partner_id?: string;
          type?: string;
          stage?: OpportunityStage;
          rights_state?: RightsState;
          owner_id?: string | null;
          next_action?: string | null;
          next_action_date?: string | null;
          probability_band?: string | null;
          blocker?: string | null;
          approval_required?: boolean;
          source_url?: string | null;
          last_interaction_at?: string | null;
          sample_data?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      work_items: {
        Row: {
          id: string;
          kind: WorkItemKind;
          title: string;
          status: string;
          owner_id: string | null;
          due_date: string | null;
          next_action: string | null;
          source_url: string | null;
          entity_type: string | null;
          entity_id: string | null;
          escalation_rule: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          kind?: WorkItemKind;
          title: string;
          status?: string;
          owner_id?: string | null;
          due_date?: string | null;
          next_action?: string | null;
          source_url?: string | null;
          entity_type?: string | null;
          entity_id?: string | null;
          escalation_rule?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          kind?: WorkItemKind;
          title?: string;
          status?: string;
          owner_id?: string | null;
          due_date?: string | null;
          next_action?: string | null;
          source_url?: string | null;
          entity_type?: string | null;
          entity_id?: string | null;
          escalation_rule?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      agents: {
        Row: {
          id: string;
          name: string;
          purpose: string;
          scope: string;
          permitted_actions: string[];
          prohibited_actions: string[];
          schedule: string | null;
          status: string;
          human_owner_id: string | null;
          kill_switch: boolean;
          last_run_at: string | null;
          sample_data: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          purpose: string;
          scope: string;
          permitted_actions?: string[];
          prohibited_actions?: string[];
          schedule?: string | null;
          status?: string;
          human_owner_id?: string | null;
          kill_switch?: boolean;
          last_run_at?: string | null;
          sample_data?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          purpose?: string;
          scope?: string;
          permitted_actions?: string[];
          prohibited_actions?: string[];
          schedule?: string | null;
          status?: string;
          human_owner_id?: string | null;
          kill_switch?: boolean;
          last_run_at?: string | null;
          sample_data?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      agent_runs: {
        Row: {
          id: string;
          agent_id: string;
          started_at: string;
          finished_at: string | null;
          status: AgentRunStatus;
          input_sources: Json | null;
          output_summary: string | null;
          prompt_version: string | null;
          model: string | null;
          affected_entities: Json | null;
          approval_required: boolean;
          error_message: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          agent_id: string;
          started_at?: string;
          finished_at?: string | null;
          status?: AgentRunStatus;
          input_sources?: Json | null;
          output_summary?: string | null;
          prompt_version?: string | null;
          model?: string | null;
          affected_entities?: Json | null;
          approval_required?: boolean;
          error_message?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          agent_id?: string;
          started_at?: string;
          finished_at?: string | null;
          status?: AgentRunStatus;
          input_sources?: Json | null;
          output_summary?: string | null;
          prompt_version?: string | null;
          model?: string | null;
          affected_entities?: Json | null;
          approval_required?: boolean;
          error_message?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      connectors: {
        Row: {
          id: string;
          name: string;
          kind: string;
          status: string;
          last_success_at: string | null;
          items_processed: number;
          last_error: string | null;
          latency_ms: number | null;
          retry_state: string | null;
          owner_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          kind: string;
          status?: string;
          last_success_at?: string | null;
          items_processed?: number;
          last_error?: string | null;
          latency_ms?: number | null;
          retry_state?: string | null;
          owner_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          kind?: string;
          status?: string;
          last_success_at?: string | null;
          items_processed?: number;
          last_error?: string | null;
          latency_ms?: number | null;
          retry_state?: string | null;
          owner_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      source_events: {
        Row: {
          id: string;
          connector_id: string | null;
          source_url: string;
          retrieved_at: string;
          raw_payload: Json;
          parser_version: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          connector_id?: string | null;
          source_url: string;
          retrieved_at?: string;
          raw_payload?: Json;
          parser_version?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          connector_id?: string | null;
          source_url?: string;
          retrieved_at?: string;
          raw_payload?: Json;
          parser_version?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      market_candidates: {
        Row: {
          id: string;
          canonical_name: string;
          aliases: string[];
          source_lane: CandidateSourceLane;
          source_event_id: string | null;
          jurisdiction: string;
          category: string;
          rights_state: RightsState;
          status: string;
          owner_id: string | null;
          next_action: string | null;
          next_action_date: string | null;
          global_brand_potential: number | null;
          score_confidence: number | null;
          thesis: string | null;
          blocked_reason: string | null;
          sample_data: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          canonical_name: string;
          aliases?: string[];
          source_lane: CandidateSourceLane;
          source_event_id?: string | null;
          jurisdiction: string;
          category: string;
          rights_state?: RightsState;
          status?: string;
          owner_id?: string | null;
          next_action?: string | null;
          next_action_date?: string | null;
          global_brand_potential?: number | null;
          score_confidence?: number | null;
          thesis?: string | null;
          blocked_reason?: string | null;
          sample_data?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          canonical_name?: string;
          aliases?: string[];
          source_lane?: CandidateSourceLane;
          source_event_id?: string | null;
          jurisdiction?: string;
          category?: string;
          rights_state?: RightsState;
          status?: string;
          owner_id?: string | null;
          next_action?: string | null;
          next_action_date?: string | null;
          global_brand_potential?: number | null;
          score_confidence?: number | null;
          thesis?: string | null;
          blocked_reason?: string | null;
          sample_data?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      candidate_factors: {
        Row: {
          id: string;
          candidate_id: string;
          dimension: string;
          score: number | null;
          weight: number;
          evidence_url: string | null;
          note: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          candidate_id: string;
          dimension: string;
          score?: number | null;
          weight?: number;
          evidence_url?: string | null;
          note?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          candidate_id?: string;
          dimension?: string;
          score?: number | null;
          weight?: number;
          evidence_url?: string | null;
          note?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      watchlists: {
        Row: {
          id: string;
          name: string;
          owner_id: string | null;
          criteria: Json | null;
          source: string | null;
          last_refreshed_at: string | null;
          next_review_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          owner_id?: string | null;
          criteria?: Json | null;
          source?: string | null;
          last_refreshed_at?: string | null;
          next_review_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          owner_id?: string | null;
          criteria?: Json | null;
          source?: string | null;
          last_refreshed_at?: string | null;
          next_review_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      ip_matters: {
        Row: {
          id: string;
          brand_id: string;
          kind: IpMatterKind;
          jurisdiction: string;
          reference_number: string;
          status: string;
          renewal_date: string | null;
          source_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          brand_id: string;
          kind?: IpMatterKind;
          jurisdiction: string;
          reference_number: string;
          status: string;
          renewal_date?: string | null;
          source_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          brand_id?: string;
          kind?: IpMatterKind;
          jurisdiction?: string;
          reference_number?: string;
          status?: string;
          renewal_date?: string | null;
          source_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];};
      audit_events: {
        Row: {
          id: string;
          actor_id: string | null;
          action: string;
          entity_type: string;
          entity_id: string | null;
          before: Json | null;
          after: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          actor_id?: string | null;
          action: string;
          entity_type: string;
          entity_id?: string | null;
          before?: Json | null;
          after?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          actor_id?: string | null;
          action?: string;
          entity_type?: string;
          entity_id?: string | null;
          before?: Json | null;
          after?: Json | null;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      current_role: {
        Args: Record<string, never>;
        Returns: UserRole;
      };
      is_owner: {
        Args: Record<string, never>;
        Returns: boolean;
      };
      is_executive: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
    Enums: {
      user_role: UserRole;
      data_confidence: DataConfidence;
      brand_rights_state: BrandRightsState;
      rights_state: RightsState;
      opportunity_stage: OpportunityStage;
      work_item_kind: WorkItemKind;
      agent_run_status: AgentRunStatus;
      candidate_source_lane: CandidateSourceLane;
      ip_matter_kind: IpMatterKind;
    };
  };
}
