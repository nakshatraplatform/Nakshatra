
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "public": {
          Tables: {
            "access_audit_events": {
                  Row: {
                    "actor_user_id": string | null,"created_at": string,"event_type": string,"grant_id": string | null,"id": number,"interest_request_id": string | null,"metadata": NonNullable<Json>,"portfolio_id": string | null,"subject_user_id": string | null
                  }
                  Insert: {
                    "actor_user_id"?: string | null,"created_at"?: string,"event_type": string,"grant_id"?: string | null,"id"?: never,"interest_request_id"?: string | null,"metadata"?: NonNullable<Json>,"portfolio_id"?: string | null,"subject_user_id"?: string | null
                  }
                  Update: {
                    "actor_user_id"?: string | null,"created_at"?: string,"event_type"?: string,"grant_id"?: string | null,"id"?: never,"interest_request_id"?: string | null,"metadata"?: NonNullable<Json>,"portfolio_id"?: string | null,"subject_user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "access_audit_events_grant_id_fkey"
      columns: ["grant_id"]
isOneToOne: false
      referencedRelation: "reveal_grants"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "access_audit_events_interest_request_id_fkey"
      columns: ["interest_request_id"]
isOneToOne: false
      referencedRelation: "interest_requests"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "access_audit_events_portfolio_id_fkey"
      columns: ["portfolio_id"]
isOneToOne: false
      referencedRelation: "portfolios"
      referencedColumns: ["id"]
    }
                  ]
                },"account_deletion_requests": {
                  Row: {
                    "attempts": number,"auth_deleted_at": string | null,"claimed_at": string | null,"completed_at": string | null,"created_at": string,"id": string,"last_error_code": string | null,"lease_expires_at": string | null,"lease_token": string | null,"processing_stage": string,"processing_started_at": string | null,"requested_at": string,"retention_until": string | null,"retry_after": string | null,"scheduled_for": string,"status": string,"subject_hash": string,"updated_at": string,"user_id": string | null
                  }
                  Insert: {
                    "attempts"?: number,"auth_deleted_at"?: string | null,"claimed_at"?: string | null,"completed_at"?: string | null,"created_at"?: string,"id"?: string,"last_error_code"?: string | null,"lease_expires_at"?: string | null,"lease_token"?: string | null,"processing_stage"?: string,"processing_started_at"?: string | null,"requested_at"?: string,"retention_until"?: string | null,"retry_after"?: string | null,"scheduled_for"?: string,"status"?: string,"subject_hash": string,"updated_at"?: string,"user_id"?: string | null
                  }
                  Update: {
                    "attempts"?: number,"auth_deleted_at"?: string | null,"claimed_at"?: string | null,"completed_at"?: string | null,"created_at"?: string,"id"?: string,"last_error_code"?: string | null,"lease_expires_at"?: string | null,"lease_token"?: string | null,"processing_stage"?: string,"processing_started_at"?: string | null,"requested_at"?: string,"retention_until"?: string | null,"retry_after"?: string | null,"scheduled_for"?: string,"status"?: string,"subject_hash"?: string,"updated_at"?: string,"user_id"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"approved_portfolio_snapshots": {
                  Row: {
                    "data": NonNullable<Json>,"portfolio_id": string,"published_at": string,"sun_sign": string | null,"template_id": number,"theme_color": string | null,"updated_at": string
                  }
                  Insert: {
                    "data": NonNullable<Json>,"portfolio_id": string,"published_at": string,"sun_sign"?: string | null,"template_id": number,"theme_color"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "data"?: NonNullable<Json>,"portfolio_id"?: string,"published_at"?: string,"sun_sign"?: string | null,"template_id"?: number,"theme_color"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "approved_portfolio_snapshots_portfolio_id_fkey"
      columns: ["portfolio_id"]
isOneToOne: true
      referencedRelation: "portfolios"
      referencedColumns: ["id"]
    }
                  ]
                },"attribution_records": {
                  Row: {
                    "candidate_id": string,"conflict_detected": boolean,"conflict_reason": string | null,"id": string,"interest_request_id": string,"locked_at": string,"metadata": NonNullable<Json>,"prospect_key_hash": string | null,"winning_matchmaker_profile_id": string | null,"winning_organization_id": string | null,"winning_portfolio_link_id": string | null
                  }
                  Insert: {
                    "candidate_id": string,"conflict_detected"?: boolean,"conflict_reason"?: string | null,"id"?: string,"interest_request_id": string,"locked_at"?: string,"metadata"?: NonNullable<Json>,"prospect_key_hash"?: string | null,"winning_matchmaker_profile_id"?: string | null,"winning_organization_id"?: string | null,"winning_portfolio_link_id"?: string | null
                  }
                  Update: {
                    "candidate_id"?: string,"conflict_detected"?: boolean,"conflict_reason"?: string | null,"id"?: string,"interest_request_id"?: string,"locked_at"?: string,"metadata"?: NonNullable<Json>,"prospect_key_hash"?: string | null,"winning_matchmaker_profile_id"?: string | null,"winning_organization_id"?: string | null,"winning_portfolio_link_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "attribution_records_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: false
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "attribution_records_interest_request_id_fkey"
      columns: ["interest_request_id"]
isOneToOne: true
      referencedRelation: "interest_requests"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "attribution_records_winning_matchmaker_profile_id_fkey"
      columns: ["winning_matchmaker_profile_id"]
isOneToOne: false
      referencedRelation: "matchmaker_profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "attribution_records_winning_organization_id_fkey"
      columns: ["winning_organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "attribution_records_winning_portfolio_link_id_fkey"
      columns: ["winning_portfolio_link_id"]
isOneToOne: false
      referencedRelation: "portfolio_links"
      referencedColumns: ["id"]
    }
                  ]
                },"broker_clients": {
                  Row: {
                    "candidate_id": string,"claimed_at": string | null,"consented_at": string | null,"created_at": string,"ends_at": string | null,"id": string,"introduced_by": string | null,"invited_at": string | null,"matchmaker_profile_id": string | null,"notes": string | null,"organization_id": string,"relationship_ref": string,"relationship_source": string,"relationship_status": string,"row_version": number,"starts_at": string,"updated_at": string
                  }
                  Insert: {
                    "candidate_id": string,"claimed_at"?: string | null,"consented_at"?: string | null,"created_at"?: string,"ends_at"?: string | null,"id"?: string,"introduced_by"?: string | null,"invited_at"?: string | null,"matchmaker_profile_id"?: string | null,"notes"?: string | null,"organization_id": string,"relationship_ref": string,"relationship_source"?: string,"relationship_status"?: string,"row_version"?: number,"starts_at": string,"updated_at"?: string
                  }
                  Update: {
                    "candidate_id"?: string,"claimed_at"?: string | null,"consented_at"?: string | null,"created_at"?: string,"ends_at"?: string | null,"id"?: string,"introduced_by"?: string | null,"invited_at"?: string | null,"matchmaker_profile_id"?: string | null,"notes"?: string | null,"organization_id"?: string,"relationship_ref"?: string,"relationship_source"?: string,"relationship_status"?: string,"row_version"?: number,"starts_at"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "broker_clients_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: false
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "broker_clients_matchmaker_profile_id_fkey"
      columns: ["matchmaker_profile_id"]
isOneToOne: false
      referencedRelation: "matchmaker_profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "broker_clients_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    }
                  ]
                },"candidate_astrology_details": {
                  Row: {
                    "birth_place": string | null,"birth_time": string | null,"birth_timezone": string | null,"candidate_id": string,"chart_payload": NonNullable<Json>,"gothram": string | null,"lagnam": string | null,"manglik_status": string | null,"maternal_gothram": string | null,"nakshatra": string | null,"pada": string | null,"rashi": string | null,"updated_at": string
                  }
                  Insert: {
                    "birth_place"?: string | null,"birth_time"?: string | null,"birth_timezone"?: string | null,"candidate_id": string,"chart_payload"?: NonNullable<Json>,"gothram"?: string | null,"lagnam"?: string | null,"manglik_status"?: string | null,"maternal_gothram"?: string | null,"nakshatra"?: string | null,"pada"?: string | null,"rashi"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "birth_place"?: string | null,"birth_time"?: string | null,"birth_timezone"?: string | null,"candidate_id"?: string,"chart_payload"?: NonNullable<Json>,"gothram"?: string | null,"lagnam"?: string | null,"manglik_status"?: string | null,"maternal_gothram"?: string | null,"nakshatra"?: string | null,"pada"?: string | null,"rashi"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "candidate_astrology_details_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: true
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    }
                  ]
                },"candidate_career_entries": {
                  Row: {
                    "annual_income": string | null,"candidate_id": string,"career_goals": string | null,"company": string | null,"created_at": string,"end_date": string | null,"id": string,"income_currency": string | null,"industry": string | null,"is_current": boolean,"job_type": string | null,"location": string | null,"sort_order": number,"start_date": string | null,"title": string | null,"updated_at": string,"wealth_stage": string | null
                  }
                  Insert: {
                    "annual_income"?: string | null,"candidate_id": string,"career_goals"?: string | null,"company"?: string | null,"created_at"?: string,"end_date"?: string | null,"id"?: string,"income_currency"?: string | null,"industry"?: string | null,"is_current"?: boolean,"job_type"?: string | null,"location"?: string | null,"sort_order"?: number,"start_date"?: string | null,"title"?: string | null,"updated_at"?: string,"wealth_stage"?: string | null
                  }
                  Update: {
                    "annual_income"?: string | null,"candidate_id"?: string,"career_goals"?: string | null,"company"?: string | null,"created_at"?: string,"end_date"?: string | null,"id"?: string,"income_currency"?: string | null,"industry"?: string | null,"is_current"?: boolean,"job_type"?: string | null,"location"?: string | null,"sort_order"?: number,"start_date"?: string | null,"title"?: string | null,"updated_at"?: string,"wealth_stage"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "candidate_career_entries_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: false
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    }
                  ]
                },"candidate_education_entries": {
                  Row: {
                    "candidate_id": string,"created_at": string,"degree": string | null,"end_year": number | null,"field_of_study": string | null,"id": string,"institution": string | null,"location": string | null,"qualification_level": string | null,"sort_order": number,"start_year": number | null,"updated_at": string
                  }
                  Insert: {
                    "candidate_id": string,"created_at"?: string,"degree"?: string | null,"end_year"?: number | null,"field_of_study"?: string | null,"id"?: string,"institution"?: string | null,"location"?: string | null,"qualification_level"?: string | null,"sort_order"?: number,"start_year"?: number | null,"updated_at"?: string
                  }
                  Update: {
                    "candidate_id"?: string,"created_at"?: string,"degree"?: string | null,"end_year"?: number | null,"field_of_study"?: string | null,"id"?: string,"institution"?: string | null,"location"?: string | null,"qualification_level"?: string | null,"sort_order"?: number,"start_year"?: number | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "candidate_education_entries_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: false
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    }
                  ]
                },"candidate_family_members": {
                  Row: {
                    "business_name": string | null,"candidate_id": string,"created_at": string,"id": string,"location": string | null,"marital_status": string | null,"name": string | null,"occupation": string | null,"relationship": string,"sort_order": number,"updated_at": string,"visibility": Database["public"]['Enums']["visibility_level"]
                  }
                  Insert: {
                    "business_name"?: string | null,"candidate_id": string,"created_at"?: string,"id"?: string,"location"?: string | null,"marital_status"?: string | null,"name"?: string | null,"occupation"?: string | null,"relationship": string,"sort_order"?: number,"updated_at"?: string,"visibility"?: Database["public"]['Enums']["visibility_level"]
                  }
                  Update: {
                    "business_name"?: string | null,"candidate_id"?: string,"created_at"?: string,"id"?: string,"location"?: string | null,"marital_status"?: string | null,"name"?: string | null,"occupation"?: string | null,"relationship"?: string,"sort_order"?: number,"updated_at"?: string,"visibility"?: Database["public"]['Enums']["visibility_level"]
                  }
                  Relationships: [
                    {
      foreignKeyName: "candidate_family_members_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: false
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    }
                  ]
                },"candidate_lifestyle_details": {
                  Row: {
                    "candidate_id": string,"diet": string | null,"drinking": string | null,"hobbies": (string)[],"languages": (string)[],"lifestyle_payload": NonNullable<Json>,"music": string | null,"smoking": string | null,"updated_at": string
                  }
                  Insert: {
                    "candidate_id": string,"diet"?: string | null,"drinking"?: string | null,"hobbies"?: (string)[],"languages"?: (string)[],"lifestyle_payload"?: NonNullable<Json>,"music"?: string | null,"smoking"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "candidate_id"?: string,"diet"?: string | null,"drinking"?: string | null,"hobbies"?: (string)[],"languages"?: (string)[],"lifestyle_payload"?: NonNullable<Json>,"music"?: string | null,"smoking"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "candidate_lifestyle_details_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: true
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    }
                  ]
                },"candidate_partner_preferences": {
                  Row: {
                    "age_max": number | null,"age_min": number | null,"candidate_id": string,"community": string | null,"height_max_text": string | null,"height_min_text": string | null,"location_preference": string | null,"marital_status": string | null,"narrative": string | null,"preferences_payload": NonNullable<Json>,"updated_at": string
                  }
                  Insert: {
                    "age_max"?: number | null,"age_min"?: number | null,"candidate_id": string,"community"?: string | null,"height_max_text"?: string | null,"height_min_text"?: string | null,"location_preference"?: string | null,"marital_status"?: string | null,"narrative"?: string | null,"preferences_payload"?: NonNullable<Json>,"updated_at"?: string
                  }
                  Update: {
                    "age_max"?: number | null,"age_min"?: number | null,"candidate_id"?: string,"community"?: string | null,"height_max_text"?: string | null,"height_min_text"?: string | null,"location_preference"?: string | null,"marital_status"?: string | null,"narrative"?: string | null,"preferences_payload"?: NonNullable<Json>,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "candidate_partner_preferences_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: true
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    }
                  ]
                },"candidate_personal_details": {
                  Row: {
                    "about": string | null,"birthplace": string | null,"candidate_id": string,"citizenship": string | null,"community": string | null,"complexion": string | null,"height_text": string | null,"immigration_status": string | null,"long_term_goals": string | null,"marital_status": string | null,"parents_location": string | null,"preferred_name": string | null,"profile_for": string | null,"religion": string | null,"relocation_preference": string | null,"shared_life_plans": string | null,"sibling_count": number | null,"sibling_position": string | null,"sub_community": string | null,"updated_at": string,"values_statement": string | null
                  }
                  Insert: {
                    "about"?: string | null,"birthplace"?: string | null,"candidate_id": string,"citizenship"?: string | null,"community"?: string | null,"complexion"?: string | null,"height_text"?: string | null,"immigration_status"?: string | null,"long_term_goals"?: string | null,"marital_status"?: string | null,"parents_location"?: string | null,"preferred_name"?: string | null,"profile_for"?: string | null,"religion"?: string | null,"relocation_preference"?: string | null,"shared_life_plans"?: string | null,"sibling_count"?: number | null,"sibling_position"?: string | null,"sub_community"?: string | null,"updated_at"?: string,"values_statement"?: string | null
                  }
                  Update: {
                    "about"?: string | null,"birthplace"?: string | null,"candidate_id"?: string,"citizenship"?: string | null,"community"?: string | null,"complexion"?: string | null,"height_text"?: string | null,"immigration_status"?: string | null,"long_term_goals"?: string | null,"marital_status"?: string | null,"parents_location"?: string | null,"preferred_name"?: string | null,"profile_for"?: string | null,"religion"?: string | null,"relocation_preference"?: string | null,"shared_life_plans"?: string | null,"sibling_count"?: number | null,"sibling_position"?: string | null,"sub_community"?: string | null,"updated_at"?: string,"values_statement"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "candidate_personal_details_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: true
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    }
                  ]
                },"candidates": {
                  Row: {
                    "birth_date": string | null,"created_at": string,"created_by": string | null,"current_city": string | null,"current_city_geoname_id": number | null,"current_country": string | null,"current_country_code": string | null,"current_organization_id": string | null,"current_postal_code": string | null,"current_region": string | null,"current_region_code": string | null,"current_subdivision_code": string | null,"display_name": string,"gender": string | null,"id": string,"legal_name": string | null,"location_source": string | null,"metadata": NonNullable<Json>,"primary_owner_user_id": string | null,"source": Database["public"]['Enums']["candidate_source"],"status": Database["public"]['Enums']["candidate_status"],"updated_at": string
                  }
                  Insert: {
                    "birth_date"?: string | null,"created_at"?: string,"created_by"?: string | null,"current_city"?: string | null,"current_city_geoname_id"?: number | null,"current_country"?: string | null,"current_country_code"?: string | null,"current_organization_id"?: string | null,"current_postal_code"?: string | null,"current_region"?: string | null,"current_region_code"?: string | null,"current_subdivision_code"?: string | null,"display_name": string,"gender"?: string | null,"id"?: string,"legal_name"?: string | null,"location_source"?: string | null,"metadata"?: NonNullable<Json>,"primary_owner_user_id"?: string | null,"source"?: Database["public"]['Enums']["candidate_source"],"status"?: Database["public"]['Enums']["candidate_status"],"updated_at"?: string
                  }
                  Update: {
                    "birth_date"?: string | null,"created_at"?: string,"created_by"?: string | null,"current_city"?: string | null,"current_city_geoname_id"?: number | null,"current_country"?: string | null,"current_country_code"?: string | null,"current_organization_id"?: string | null,"current_postal_code"?: string | null,"current_region"?: string | null,"current_region_code"?: string | null,"current_subdivision_code"?: string | null,"display_name"?: string,"gender"?: string | null,"id"?: string,"legal_name"?: string | null,"location_source"?: string | null,"metadata"?: NonNullable<Json>,"primary_owner_user_id"?: string | null,"source"?: Database["public"]['Enums']["candidate_source"],"status"?: Database["public"]['Enums']["candidate_status"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "candidates_city_country_fk"
      columns: ["current_country_code","current_city_geoname_id"]
isOneToOne: false
      referencedRelation: "reference_cities"
      referencedColumns: ["country_code","geoname_id"]
    },{
      foreignKeyName: "candidates_current_country_code_fkey"
      columns: ["current_country_code"]
isOneToOne: false
      referencedRelation: "reference_countries"
      referencedColumns: ["country_code"]
    },{
      foreignKeyName: "candidates_current_organization_id_fkey"
      columns: ["current_organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "candidates_current_subdivision_code_fkey"
      columns: ["current_subdivision_code"]
isOneToOne: false
      referencedRelation: "reference_subdivisions"
      referencedColumns: ["subdivision_code"]
    },{
      foreignKeyName: "candidates_region_country_fk"
      columns: ["current_country_code","current_region_code"]
isOneToOne: false
      referencedRelation: "reference_regions"
      referencedColumns: ["country_code","region_code"]
    }
                  ]
                },"compatibility_reports": {
                  Row: {
                    "candidate_id": string,"created_at": string,"id": string,"interest_request_id": string | null,"partner_birth_details": NonNullable<Json>,"purchase_id": string | null,"report_payload": NonNullable<Json>
                  }
                  Insert: {
                    "candidate_id": string,"created_at"?: string,"id"?: string,"interest_request_id"?: string | null,"partner_birth_details"?: NonNullable<Json>,"purchase_id"?: string | null,"report_payload"?: NonNullable<Json>
                  }
                  Update: {
                    "candidate_id"?: string,"created_at"?: string,"id"?: string,"interest_request_id"?: string | null,"partner_birth_details"?: NonNullable<Json>,"purchase_id"?: string | null,"report_payload"?: NonNullable<Json>
                  }
                  Relationships: [
                    {
      foreignKeyName: "compatibility_reports_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: false
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "compatibility_reports_interest_request_id_fkey"
      columns: ["interest_request_id"]
isOneToOne: false
      referencedRelation: "interest_requests"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "compatibility_reports_purchase_id_fkey"
      columns: ["purchase_id"]
isOneToOne: false
      referencedRelation: "purchases"
      referencedColumns: ["id"]
    }
                  ]
                },"entitlements": {
                  Row: {
                    "created_at": string,"expires_at": string | null,"feature_key": string,"feature_value": NonNullable<Json>,"id": string,"organization_id": string | null,"source": string,"user_id": string | null
                  }
                  Insert: {
                    "created_at"?: string,"expires_at"?: string | null,"feature_key": string,"feature_value"?: NonNullable<Json>,"id"?: string,"organization_id"?: string | null,"source"?: string,"user_id"?: string | null
                  }
                  Update: {
                    "created_at"?: string,"expires_at"?: string | null,"feature_key"?: string,"feature_value"?: NonNullable<Json>,"id"?: string,"organization_id"?: string | null,"source"?: string,"user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "entitlements_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    }
                  ]
                },"interest_requests": {
                  Row: {
                    "attribution_status": Database["public"]['Enums']["attribution_status"],"candidate_id": string | null,"city": string | null,"city_geoname_id": number | null,"country": string | null,"country_code": string | null,"created_at": string,"decided_at": string | null,"decided_by": string | null,"duplicate_of": string | null,"email_verified_at": string | null,"id": string,"location_source": string | null,"message": string | null,"metadata": NonNullable<Json>,"portfolio_id": string,"portfolio_link_id": string | null,"postal_code": string | null,"prospect_key_hash": string | null,"referring_matchmaker_profile_id": string | null,"referring_organization_id": string | null,"request_reason": string | null,"requested_sections": (string)[],"requester_user_id": string | null,"state": string | null,"status": Database["public"]['Enums']["interest_status"],"subdivision_code": string | null,"updated_at": string,"verification_channel": string | null,"viewer_email": string | null,"viewer_family_context": string | null,"viewer_name": string | null,"viewer_phone": string | null,"viewer_session_id": string | null
                  }
                  Insert: {
                    "attribution_status"?: Database["public"]['Enums']["attribution_status"],"candidate_id"?: string | null,"city"?: string | null,"city_geoname_id"?: number | null,"country"?: string | null,"country_code"?: string | null,"created_at"?: string,"decided_at"?: string | null,"decided_by"?: string | null,"duplicate_of"?: string | null,"email_verified_at"?: string | null,"id"?: string,"location_source"?: string | null,"message"?: string | null,"metadata"?: NonNullable<Json>,"portfolio_id": string,"portfolio_link_id"?: string | null,"postal_code"?: string | null,"prospect_key_hash"?: string | null,"referring_matchmaker_profile_id"?: string | null,"referring_organization_id"?: string | null,"request_reason"?: string | null,"requested_sections"?: (string)[],"requester_user_id"?: string | null,"state"?: string | null,"status"?: Database["public"]['Enums']["interest_status"],"subdivision_code"?: string | null,"updated_at"?: string,"verification_channel"?: string | null,"viewer_email"?: string | null,"viewer_family_context"?: string | null,"viewer_name"?: string | null,"viewer_phone"?: string | null,"viewer_session_id"?: string | null
                  }
                  Update: {
                    "attribution_status"?: Database["public"]['Enums']["attribution_status"],"candidate_id"?: string | null,"city"?: string | null,"city_geoname_id"?: number | null,"country"?: string | null,"country_code"?: string | null,"created_at"?: string,"decided_at"?: string | null,"decided_by"?: string | null,"duplicate_of"?: string | null,"email_verified_at"?: string | null,"id"?: string,"location_source"?: string | null,"message"?: string | null,"metadata"?: NonNullable<Json>,"portfolio_id"?: string,"portfolio_link_id"?: string | null,"postal_code"?: string | null,"prospect_key_hash"?: string | null,"referring_matchmaker_profile_id"?: string | null,"referring_organization_id"?: string | null,"request_reason"?: string | null,"requested_sections"?: (string)[],"requester_user_id"?: string | null,"state"?: string | null,"status"?: Database["public"]['Enums']["interest_status"],"subdivision_code"?: string | null,"updated_at"?: string,"verification_channel"?: string | null,"viewer_email"?: string | null,"viewer_family_context"?: string | null,"viewer_name"?: string | null,"viewer_phone"?: string | null,"viewer_session_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "interest_requests_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: false
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "interest_requests_city_geoname_id_fkey"
      columns: ["city_geoname_id"]
isOneToOne: false
      referencedRelation: "reference_cities"
      referencedColumns: ["geoname_id"]
    },{
      foreignKeyName: "interest_requests_country_code_fkey"
      columns: ["country_code"]
isOneToOne: false
      referencedRelation: "reference_countries"
      referencedColumns: ["country_code"]
    },{
      foreignKeyName: "interest_requests_duplicate_of_fkey"
      columns: ["duplicate_of"]
isOneToOne: false
      referencedRelation: "interest_requests"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "interest_requests_portfolio_id_fkey"
      columns: ["portfolio_id"]
isOneToOne: false
      referencedRelation: "portfolios"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "interest_requests_portfolio_link_id_fkey"
      columns: ["portfolio_link_id"]
isOneToOne: false
      referencedRelation: "portfolio_links"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "interest_requests_referring_matchmaker_profile_id_fkey"
      columns: ["referring_matchmaker_profile_id"]
isOneToOne: false
      referencedRelation: "matchmaker_profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "interest_requests_referring_organization_id_fkey"
      columns: ["referring_organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "interest_requests_subdivision_code_fkey"
      columns: ["subdivision_code"]
isOneToOne: false
      referencedRelation: "reference_subdivisions"
      referencedColumns: ["subdivision_code"]
    },{
      foreignKeyName: "interest_requests_viewer_session_id_fkey"
      columns: ["viewer_session_id"]
isOneToOne: false
      referencedRelation: "viewer_sessions"
      referencedColumns: ["id"]
    }
                  ]
                },"lead_claims": {
                  Row: {
                    "claim_fee_purchase_id": string | null,"claimed_by": string | null,"created_at": string,"id": string,"listing_id": string,"matchmaker_profile_id": string | null,"organization_id": string,"status": Database["public"]['Enums']["lead_claim_status"],"updated_at": string
                  }
                  Insert: {
                    "claim_fee_purchase_id"?: string | null,"claimed_by"?: string | null,"created_at"?: string,"id"?: string,"listing_id": string,"matchmaker_profile_id"?: string | null,"organization_id": string,"status"?: Database["public"]['Enums']["lead_claim_status"],"updated_at"?: string
                  }
                  Update: {
                    "claim_fee_purchase_id"?: string | null,"claimed_by"?: string | null,"created_at"?: string,"id"?: string,"listing_id"?: string,"matchmaker_profile_id"?: string | null,"organization_id"?: string,"status"?: Database["public"]['Enums']["lead_claim_status"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "lead_claims_claim_fee_purchase_id_fkey"
      columns: ["claim_fee_purchase_id"]
isOneToOne: false
      referencedRelation: "purchases"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "lead_claims_listing_id_fkey"
      columns: ["listing_id"]
isOneToOne: false
      referencedRelation: "marketplace_listings"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "lead_claims_matchmaker_profile_id_fkey"
      columns: ["matchmaker_profile_id"]
isOneToOne: false
      referencedRelation: "matchmaker_profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "lead_claims_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    }
                  ]
                },"marketplace_listings": {
                  Row: {
                    "anonymized_snapshot": NonNullable<Json>,"candidate_id": string,"created_at": string,"created_by": string | null,"id": string,"status": Database["public"]['Enums']["marketplace_listing_status"],"updated_at": string,"visibility_region": string | null
                  }
                  Insert: {
                    "anonymized_snapshot"?: NonNullable<Json>,"candidate_id": string,"created_at"?: string,"created_by"?: string | null,"id"?: string,"status"?: Database["public"]['Enums']["marketplace_listing_status"],"updated_at"?: string,"visibility_region"?: string | null
                  }
                  Update: {
                    "anonymized_snapshot"?: NonNullable<Json>,"candidate_id"?: string,"created_at"?: string,"created_by"?: string | null,"id"?: string,"status"?: Database["public"]['Enums']["marketplace_listing_status"],"updated_at"?: string,"visibility_region"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "marketplace_listings_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: false
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    }
                  ]
                },"matchmaker_profiles": {
                  Row: {
                    "bio": string | null,"created_at": string,"display_name": string,"id": string,"metadata": NonNullable<Json>,"organization_id": string,"service_regions": (string)[],"slug": string | null,"updated_at": string,"verification_status": Database["public"]['Enums']["verification_status"]
                  }
                  Insert: {
                    "bio"?: string | null,"created_at"?: string,"display_name": string,"id"?: string,"metadata"?: NonNullable<Json>,"organization_id": string,"service_regions"?: (string)[],"slug"?: string | null,"updated_at"?: string,"verification_status"?: Database["public"]['Enums']["verification_status"]
                  }
                  Update: {
                    "bio"?: string | null,"created_at"?: string,"display_name"?: string,"id"?: string,"metadata"?: NonNullable<Json>,"organization_id"?: string,"service_regions"?: (string)[],"slug"?: string | null,"updated_at"?: string,"verification_status"?: Database["public"]['Enums']["verification_status"]
                  }
                  Relationships: [
                    {
      foreignKeyName: "matchmaker_profiles_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: true
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    }
                  ]
                },"organization_members": {
                  Row: {
                    "created_at": string,"id": string,"invited_by": string | null,"member_ref": string,"organization_id": string,"role": Database["public"]['Enums']["organization_member_role"],"status": Database["public"]['Enums']["member_status"],"updated_at": string,"user_id": string
                  }
                  Insert: {
                    "created_at"?: string,"id"?: string,"invited_by"?: string | null,"member_ref": string,"organization_id": string,"role"?: Database["public"]['Enums']["organization_member_role"],"status"?: Database["public"]['Enums']["member_status"],"updated_at"?: string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"invited_by"?: string | null,"member_ref"?: string,"organization_id"?: string,"role"?: Database["public"]['Enums']["organization_member_role"],"status"?: Database["public"]['Enums']["member_status"],"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "organization_members_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    }
                  ]
                },"organizations": {
                  Row: {
                    "created_at": string,"created_by": string | null,"id": string,"metadata": NonNullable<Json>,"name": string,"slug": string | null,"status": string,"type": Database["public"]['Enums']["organization_type"],"updated_at": string,"workspace_ref": string
                  }
                  Insert: {
                    "created_at"?: string,"created_by"?: string | null,"id"?: string,"metadata"?: NonNullable<Json>,"name": string,"slug"?: string | null,"status"?: string,"type": Database["public"]['Enums']["organization_type"],"updated_at"?: string,"workspace_ref": string
                  }
                  Update: {
                    "created_at"?: string,"created_by"?: string | null,"id"?: string,"metadata"?: NonNullable<Json>,"name"?: string,"slug"?: string | null,"status"?: string,"type"?: Database["public"]['Enums']["organization_type"],"updated_at"?: string,"workspace_ref"?: string
                  }
                  Relationships: [
                    
                  ]
                },"plans": {
                  Row: {
                    "audience": string,"billing_interval": string | null,"code": string,"created_at": string,"currency": string,"features": NonNullable<Json>,"id": string,"is_active": boolean,"name": string,"price_cents": number | null,"updated_at": string
                  }
                  Insert: {
                    "audience"?: string,"billing_interval"?: string | null,"code": string,"created_at"?: string,"currency"?: string,"features"?: NonNullable<Json>,"id"?: string,"is_active"?: boolean,"name": string,"price_cents"?: number | null,"updated_at"?: string
                  }
                  Update: {
                    "audience"?: string,"billing_interval"?: string | null,"code"?: string,"created_at"?: string,"currency"?: string,"features"?: NonNullable<Json>,"id"?: string,"is_active"?: boolean,"name"?: string,"price_cents"?: number | null,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"portfolio_events": {
                  Row: {
                    "created_at": string,"event_payload": NonNullable<Json>,"event_type": string,"id": string,"portfolio_id": string,"portfolio_link_id": string | null,"session_id": string | null
                  }
                  Insert: {
                    "created_at"?: string,"event_payload"?: NonNullable<Json>,"event_type": string,"id"?: string,"portfolio_id": string,"portfolio_link_id"?: string | null,"session_id"?: string | null
                  }
                  Update: {
                    "created_at"?: string,"event_payload"?: NonNullable<Json>,"event_type"?: string,"id"?: string,"portfolio_id"?: string,"portfolio_link_id"?: string | null,"session_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "portfolio_events_portfolio_id_fkey"
      columns: ["portfolio_id"]
isOneToOne: false
      referencedRelation: "portfolios"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "portfolio_events_portfolio_link_id_fkey"
      columns: ["portfolio_link_id"]
isOneToOne: false
      referencedRelation: "portfolio_links"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "portfolio_events_session_id_fkey"
      columns: ["session_id"]
isOneToOne: false
      referencedRelation: "viewer_sessions"
      referencedColumns: ["id"]
    }
                  ]
                },"portfolio_horoscopes": {
                  Row: {
                    "byte_size": number,"created_at": string,"file_extension": string,"id": string,"language_label": string | null,"mime_type": string,"page_count": number | null,"portfolio_id": string,"published_at": string | null,"storage_path": string,"updated_at": string
                  }
                  Insert: {
                    "byte_size": number,"created_at"?: string,"file_extension": string,"id"?: string,"language_label"?: string | null,"mime_type": string,"page_count"?: number | null,"portfolio_id": string,"published_at"?: string | null,"storage_path": string,"updated_at"?: string
                  }
                  Update: {
                    "byte_size"?: number,"created_at"?: string,"file_extension"?: string,"id"?: string,"language_label"?: string | null,"mime_type"?: string,"page_count"?: number | null,"portfolio_id"?: string,"published_at"?: string | null,"storage_path"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "portfolio_horoscopes_portfolio_id_fkey"
      columns: ["portfolio_id"]
isOneToOne: true
      referencedRelation: "portfolios"
      referencedColumns: ["id"]
    }
                  ]
                },"portfolio_links": {
                  Row: {
                    "campaign_label": string | null,"channel": Database["public"]['Enums']["link_channel"],"created_at": string,"created_by_user_id": string | null,"expires_at": string | null,"id": string,"is_active": boolean,"label": string | null,"matchmaker_profile_id": string | null,"metadata": NonNullable<Json>,"organization_id": string | null,"portfolio_id": string,"revoked_at": string | null,"token": string,"updated_at": string
                  }
                  Insert: {
                    "campaign_label"?: string | null,"channel"?: Database["public"]['Enums']["link_channel"],"created_at"?: string,"created_by_user_id"?: string | null,"expires_at"?: string | null,"id"?: string,"is_active"?: boolean,"label"?: string | null,"matchmaker_profile_id"?: string | null,"metadata"?: NonNullable<Json>,"organization_id"?: string | null,"portfolio_id": string,"revoked_at"?: string | null,"token"?: string,"updated_at"?: string
                  }
                  Update: {
                    "campaign_label"?: string | null,"channel"?: Database["public"]['Enums']["link_channel"],"created_at"?: string,"created_by_user_id"?: string | null,"expires_at"?: string | null,"id"?: string,"is_active"?: boolean,"label"?: string | null,"matchmaker_profile_id"?: string | null,"metadata"?: NonNullable<Json>,"organization_id"?: string | null,"portfolio_id"?: string,"revoked_at"?: string | null,"token"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "portfolio_links_matchmaker_profile_id_fkey"
      columns: ["matchmaker_profile_id"]
isOneToOne: false
      referencedRelation: "matchmaker_profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "portfolio_links_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "portfolio_links_portfolio_id_fkey"
      columns: ["portfolio_id"]
isOneToOne: false
      referencedRelation: "portfolios"
      referencedColumns: ["id"]
    }
                  ]
                },"portfolio_media": {
                  Row: {
                    "alt_text": string | null,"candidate_id": string | null,"created_at": string,"id": string,"media_type": Database["public"]['Enums']["media_type"],"metadata": NonNullable<Json>,"portfolio_id": string,"public_url": string | null,"sort_order": number,"storage_path": string,"thumbnail_path": string | null,"updated_at": string,"visibility": Database["public"]['Enums']["visibility_level"]
                  }
                  Insert: {
                    "alt_text"?: string | null,"candidate_id"?: string | null,"created_at"?: string,"id"?: string,"media_type": Database["public"]['Enums']["media_type"],"metadata"?: NonNullable<Json>,"portfolio_id": string,"public_url"?: string | null,"sort_order"?: number,"storage_path": string,"thumbnail_path"?: string | null,"updated_at"?: string,"visibility"?: Database["public"]['Enums']["visibility_level"]
                  }
                  Update: {
                    "alt_text"?: string | null,"candidate_id"?: string | null,"created_at"?: string,"id"?: string,"media_type"?: Database["public"]['Enums']["media_type"],"metadata"?: NonNullable<Json>,"portfolio_id"?: string,"public_url"?: string | null,"sort_order"?: number,"storage_path"?: string,"thumbnail_path"?: string | null,"updated_at"?: string,"visibility"?: Database["public"]['Enums']["visibility_level"]
                  }
                  Relationships: [
                    {
      foreignKeyName: "portfolio_media_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: false
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "portfolio_media_portfolio_id_fkey"
      columns: ["portfolio_id"]
isOneToOne: false
      referencedRelation: "portfolios"
      referencedColumns: ["id"]
    }
                  ]
                },"portfolio_sections": {
                  Row: {
                    "content": NonNullable<Json>,"created_at": string,"id": string,"is_enabled": boolean,"portfolio_id": string,"section_key": string,"sort_order": number,"title": string | null,"updated_at": string,"version_id": string | null,"visibility": Database["public"]['Enums']["visibility_level"]
                  }
                  Insert: {
                    "content"?: NonNullable<Json>,"created_at"?: string,"id"?: string,"is_enabled"?: boolean,"portfolio_id": string,"section_key": string,"sort_order"?: number,"title"?: string | null,"updated_at"?: string,"version_id"?: string | null,"visibility"?: Database["public"]['Enums']["visibility_level"]
                  }
                  Update: {
                    "content"?: NonNullable<Json>,"created_at"?: string,"id"?: string,"is_enabled"?: boolean,"portfolio_id"?: string,"section_key"?: string,"sort_order"?: number,"title"?: string | null,"updated_at"?: string,"version_id"?: string | null,"visibility"?: Database["public"]['Enums']["visibility_level"]
                  }
                  Relationships: [
                    {
      foreignKeyName: "portfolio_sections_portfolio_id_fkey"
      columns: ["portfolio_id"]
isOneToOne: false
      referencedRelation: "portfolios"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "portfolio_sections_version_id_fkey"
      columns: ["version_id"]
isOneToOne: false
      referencedRelation: "portfolio_versions"
      referencedColumns: ["id"]
    }
                  ]
                },"portfolio_versions": {
                  Row: {
                    "created_at": string,"created_by": string | null,"draft_data": NonNullable<Json>,"id": string,"notes": string | null,"portfolio_id": string,"published_at": string | null,"published_by": string | null,"published_data": Json | null,"status": Database["public"]['Enums']["portfolio_version_status"],"updated_at": string,"version_number": number
                  }
                  Insert: {
                    "created_at"?: string,"created_by"?: string | null,"draft_data"?: NonNullable<Json>,"id"?: string,"notes"?: string | null,"portfolio_id": string,"published_at"?: string | null,"published_by"?: string | null,"published_data"?: Json | null,"status"?: Database["public"]['Enums']["portfolio_version_status"],"updated_at"?: string,"version_number": number
                  }
                  Update: {
                    "created_at"?: string,"created_by"?: string | null,"draft_data"?: NonNullable<Json>,"id"?: string,"notes"?: string | null,"portfolio_id"?: string,"published_at"?: string | null,"published_by"?: string | null,"published_data"?: Json | null,"status"?: Database["public"]['Enums']["portfolio_version_status"],"updated_at"?: string,"version_number"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "portfolio_versions_portfolio_id_fkey"
      columns: ["portfolio_id"]
isOneToOne: false
      referencedRelation: "portfolios"
      referencedColumns: ["id"]
    }
                  ]
                },"portfolio_views": {
                  Row: {
                    "id": string,"portfolio_id": string,"viewed_at": string
                  }
                  Insert: {
                    "id"?: string,"portfolio_id": string,"viewed_at"?: string
                  }
                  Update: {
                    "id"?: string,"portfolio_id"?: string,"viewed_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "portfolio_views_portfolio_id_fkey"
      columns: ["portfolio_id"]
isOneToOne: false
      referencedRelation: "portfolios"
      referencedColumns: ["id"]
    }
                  ]
                },"portfolios": {
                  Row: {
                    "candidate_id": string | null,"country_code": string | null,"created_at": string,"district_city": string | null,"draft_data": NonNullable<Json>,"expires_at": string | null,"id": string,"is_active": boolean | null,"is_published": boolean,"last_renewed_at": string | null,"owner_organization_id": string | null,"pin_zip": string | null,"privacy_mode": Database["public"]['Enums']["portfolio_privacy_mode"],"public_slug": string | null,"published_at": string | null,"published_data": Json | null,"share_token": string | null,"subdivision_code": string | null,"sun_sign": string | null,"template_id": number,"theme_color": string | null,"updated_at": string,"user_id": string,"visibility_settings": NonNullable<Json>
                  }
                  Insert: {
                    "candidate_id"?: string | null,"country_code"?: string | null,"created_at"?: string,"district_city"?: string | null,"draft_data"?: NonNullable<Json>,"expires_at"?: string | null,"id"?: string,"is_active"?: never,"is_published"?: boolean,"last_renewed_at"?: string | null,"owner_organization_id"?: string | null,"pin_zip"?: string | null,"privacy_mode"?: Database["public"]['Enums']["portfolio_privacy_mode"],"public_slug"?: string | null,"published_at"?: string | null,"published_data"?: Json | null,"share_token"?: string | null,"subdivision_code"?: string | null,"sun_sign"?: string | null,"template_id"?: number,"theme_color"?: string | null,"updated_at"?: string,"user_id": string,"visibility_settings"?: NonNullable<Json>
                  }
                  Update: {
                    "candidate_id"?: string | null,"country_code"?: string | null,"created_at"?: string,"district_city"?: string | null,"draft_data"?: NonNullable<Json>,"expires_at"?: string | null,"id"?: string,"is_active"?: never,"is_published"?: boolean,"last_renewed_at"?: string | null,"owner_organization_id"?: string | null,"pin_zip"?: string | null,"privacy_mode"?: Database["public"]['Enums']["portfolio_privacy_mode"],"public_slug"?: string | null,"published_at"?: string | null,"published_data"?: Json | null,"share_token"?: string | null,"subdivision_code"?: string | null,"sun_sign"?: string | null,"template_id"?: number,"theme_color"?: string | null,"updated_at"?: string,"user_id"?: string,"visibility_settings"?: NonNullable<Json>
                  }
                  Relationships: [
                    {
      foreignKeyName: "portfolios_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: false
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "portfolios_owner_organization_id_fkey"
      columns: ["owner_organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    }
                  ]
                },"public_portfolio_snapshots": {
                  Row: {
                    "data": NonNullable<Json>,"expires_at": string | null,"identity_reverification_grace_until": string | null,"identity_verification_badge": string | null,"identity_verified_until": string | null,"is_active": boolean,"portfolio_id": string,"published_at": string,"share_token": string,"sun_sign": string | null,"template_id": number,"theme_color": string | null,"updated_at": string
                  }
                  Insert: {
                    "data"?: NonNullable<Json>,"expires_at"?: string | null,"identity_reverification_grace_until"?: string | null,"identity_verification_badge"?: string | null,"identity_verified_until"?: string | null,"is_active"?: boolean,"portfolio_id": string,"published_at"?: string,"share_token": string,"sun_sign"?: string | null,"template_id": number,"theme_color"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "data"?: NonNullable<Json>,"expires_at"?: string | null,"identity_reverification_grace_until"?: string | null,"identity_verification_badge"?: string | null,"identity_verified_until"?: string | null,"is_active"?: boolean,"portfolio_id"?: string,"published_at"?: string,"share_token"?: string,"sun_sign"?: string | null,"template_id"?: number,"theme_color"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "public_portfolio_snapshots_portfolio_id_fkey"
      columns: ["portfolio_id"]
isOneToOne: true
      referencedRelation: "portfolios"
      referencedColumns: ["id"]
    }
                  ]
                },"purchases": {
                  Row: {
                    "amount_cents": number,"candidate_id": string | null,"created_at": string,"currency": string,"id": string,"metadata": NonNullable<Json>,"organization_id": string | null,"product_code": string,"provider": string | null,"provider_payment_id": string | null,"status": Database["public"]['Enums']["payment_status"],"updated_at": string,"user_id": string | null
                  }
                  Insert: {
                    "amount_cents": number,"candidate_id"?: string | null,"created_at"?: string,"currency"?: string,"id"?: string,"metadata"?: NonNullable<Json>,"organization_id"?: string | null,"product_code": string,"provider"?: string | null,"provider_payment_id"?: string | null,"status"?: Database["public"]['Enums']["payment_status"],"updated_at"?: string,"user_id"?: string | null
                  }
                  Update: {
                    "amount_cents"?: number,"candidate_id"?: string | null,"created_at"?: string,"currency"?: string,"id"?: string,"metadata"?: NonNullable<Json>,"organization_id"?: string | null,"product_code"?: string,"provider"?: string | null,"provider_payment_id"?: string | null,"status"?: Database["public"]['Enums']["payment_status"],"updated_at"?: string,"user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "purchases_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: false
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "purchases_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    }
                  ]
                },"reference_cities": {
                  Row: {
                    "alternative_names": (string)[],"ascii_name": string | null,"country_code": string,"geoname_id": number,"is_active": boolean,"latitude": number | null,"longitude": number | null,"name": string,"population": number,"region_code": string | null,"source_region_code": string | null,"updated_at": string
                  }
                  Insert: {
                    "alternative_names"?: (string)[],"ascii_name"?: string | null,"country_code": string,"geoname_id": number,"is_active"?: boolean,"latitude"?: number | null,"longitude"?: number | null,"name": string,"population"?: number,"region_code"?: string | null,"source_region_code"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "alternative_names"?: (string)[],"ascii_name"?: string | null,"country_code"?: string,"geoname_id"?: number,"is_active"?: boolean,"latitude"?: number | null,"longitude"?: number | null,"name"?: string,"population"?: number,"region_code"?: string | null,"source_region_code"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "reference_cities_country_code_fkey"
      columns: ["country_code"]
isOneToOne: false
      referencedRelation: "reference_countries"
      referencedColumns: ["country_code"]
    },{
      foreignKeyName: "reference_cities_region_fk"
      columns: ["country_code","region_code"]
isOneToOne: false
      referencedRelation: "reference_regions"
      referencedColumns: ["country_code","region_code"]
    }
                  ]
                },"reference_countries": {
                  Row: {
                    "country_code": string,"geoname_id": number | null,"is_active": boolean,"name": string,"phone_code": string | null,"updated_at": string
                  }
                  Insert: {
                    "country_code": string,"geoname_id"?: number | null,"is_active"?: boolean,"name": string,"phone_code"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "country_code"?: string,"geoname_id"?: number | null,"is_active"?: boolean,"name"?: string,"phone_code"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"reference_regions": {
                  Row: {
                    "ascii_name": string | null,"country_code": string,"geoname_id": number,"is_active": boolean,"name": string,"region_code": string,"updated_at": string
                  }
                  Insert: {
                    "ascii_name"?: string | null,"country_code": string,"geoname_id": number,"is_active"?: boolean,"name": string,"region_code": string,"updated_at"?: string
                  }
                  Update: {
                    "ascii_name"?: string | null,"country_code"?: string,"geoname_id"?: number,"is_active"?: boolean,"name"?: string,"region_code"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "reference_regions_country_code_fkey"
      columns: ["country_code"]
isOneToOne: false
      referencedRelation: "reference_countries"
      referencedColumns: ["country_code"]
    }
                  ]
                },"reference_subdivisions": {
                  Row: {
                    "aliases": (string)[],"country_code": string,"is_active": boolean,"name": string,"subdivision_code": string,"updated_at": string
                  }
                  Insert: {
                    "aliases"?: (string)[],"country_code": string,"is_active"?: boolean,"name": string,"subdivision_code": string,"updated_at"?: string
                  }
                  Update: {
                    "aliases"?: (string)[],"country_code"?: string,"is_active"?: boolean,"name"?: string,"subdivision_code"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "reference_subdivisions_country_code_fkey"
      columns: ["country_code"]
isOneToOne: false
      referencedRelation: "reference_countries"
      referencedColumns: ["country_code"]
    }
                  ]
                },"reveal_grants": {
                  Row: {
                    "access_level": string,"created_at": string,"expires_at": string,"granted_by": string | null,"granted_field_keys": (string)[],"granted_media_ids": (string)[],"granted_sections": (string)[],"id": string,"interest_request_id": string,"last_accessed_at": string | null,"portfolio_id": string,"renewed_at": string | null,"revocation_reason": string | null,"revoked_at": string | null,"viewer_session_id": string | null,"viewer_user_id": string | null
                  }
                  Insert: {
                    "access_level"?: string,"created_at"?: string,"expires_at"?: string,"granted_by"?: string | null,"granted_field_keys"?: (string)[],"granted_media_ids"?: (string)[],"granted_sections"?: (string)[],"id"?: string,"interest_request_id": string,"last_accessed_at"?: string | null,"portfolio_id": string,"renewed_at"?: string | null,"revocation_reason"?: string | null,"revoked_at"?: string | null,"viewer_session_id"?: string | null,"viewer_user_id"?: string | null
                  }
                  Update: {
                    "access_level"?: string,"created_at"?: string,"expires_at"?: string,"granted_by"?: string | null,"granted_field_keys"?: (string)[],"granted_media_ids"?: (string)[],"granted_sections"?: (string)[],"id"?: string,"interest_request_id"?: string,"last_accessed_at"?: string | null,"portfolio_id"?: string,"renewed_at"?: string | null,"revocation_reason"?: string | null,"revoked_at"?: string | null,"viewer_session_id"?: string | null,"viewer_user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "reveal_grants_interest_request_id_fkey"
      columns: ["interest_request_id"]
isOneToOne: false
      referencedRelation: "interest_requests"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "reveal_grants_portfolio_id_fkey"
      columns: ["portfolio_id"]
isOneToOne: false
      referencedRelation: "portfolios"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "reveal_grants_viewer_session_id_fkey"
      columns: ["viewer_session_id"]
isOneToOne: false
      referencedRelation: "viewer_sessions"
      referencedColumns: ["id"]
    }
                  ]
                },"subscriptions": {
                  Row: {
                    "created_at": string,"current_period_end": string | null,"current_period_start": string | null,"id": string,"metadata": NonNullable<Json>,"organization_id": string | null,"plan_id": string,"provider": string | null,"provider_customer_id": string | null,"provider_subscription_id": string | null,"status": Database["public"]['Enums']["subscription_status"],"updated_at": string,"user_id": string | null
                  }
                  Insert: {
                    "created_at"?: string,"current_period_end"?: string | null,"current_period_start"?: string | null,"id"?: string,"metadata"?: NonNullable<Json>,"organization_id"?: string | null,"plan_id": string,"provider"?: string | null,"provider_customer_id"?: string | null,"provider_subscription_id"?: string | null,"status"?: Database["public"]['Enums']["subscription_status"],"updated_at"?: string,"user_id"?: string | null
                  }
                  Update: {
                    "created_at"?: string,"current_period_end"?: string | null,"current_period_start"?: string | null,"id"?: string,"metadata"?: NonNullable<Json>,"organization_id"?: string | null,"plan_id"?: string,"provider"?: string | null,"provider_customer_id"?: string | null,"provider_subscription_id"?: string | null,"status"?: Database["public"]['Enums']["subscription_status"],"updated_at"?: string,"user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "subscriptions_organization_id_fkey"
      columns: ["organization_id"]
isOneToOne: false
      referencedRelation: "organizations"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "subscriptions_plan_id_fkey"
      columns: ["plan_id"]
isOneToOne: false
      referencedRelation: "plans"
      referencedColumns: ["id"]
    }
                  ]
                },"user_profiles": {
                  Row: {
                    "avatar_url": string | null,"created_at": string,"display_name": string | null,"email": string | null,"id": string,"metadata": NonNullable<Json>,"phone": string | null,"role_hint": Database["public"]['Enums']["user_role_hint"] | null,"updated_at": string,"user_id": string
                  }
                  Insert: {
                    "avatar_url"?: string | null,"created_at"?: string,"display_name"?: string | null,"email"?: string | null,"id"?: string,"metadata"?: NonNullable<Json>,"phone"?: string | null,"role_hint"?: Database["public"]['Enums']["user_role_hint"] | null,"updated_at"?: string,"user_id": string
                  }
                  Update: {
                    "avatar_url"?: string | null,"created_at"?: string,"display_name"?: string | null,"email"?: string | null,"id"?: string,"metadata"?: NonNullable<Json>,"phone"?: string | null,"role_hint"?: Database["public"]['Enums']["user_role_hint"] | null,"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    
                  ]
                },"verifications": {
                  Row: {
                    "badge_label": string | null,"candidate_id": string,"created_at": string,"evidence_payload": NonNullable<Json>,"expires_at": string | null,"id": string,"provider": string | null,"purchase_id": string | null,"status": Database["public"]['Enums']["verification_status"],"type": Database["public"]['Enums']["verification_type"],"updated_at": string,"verified_at": string | null
                  }
                  Insert: {
                    "badge_label"?: string | null,"candidate_id": string,"created_at"?: string,"evidence_payload"?: NonNullable<Json>,"expires_at"?: string | null,"id"?: string,"provider"?: string | null,"purchase_id"?: string | null,"status"?: Database["public"]['Enums']["verification_status"],"type": Database["public"]['Enums']["verification_type"],"updated_at"?: string,"verified_at"?: string | null
                  }
                  Update: {
                    "badge_label"?: string | null,"candidate_id"?: string,"created_at"?: string,"evidence_payload"?: NonNullable<Json>,"expires_at"?: string | null,"id"?: string,"provider"?: string | null,"purchase_id"?: string | null,"status"?: Database["public"]['Enums']["verification_status"],"type"?: Database["public"]['Enums']["verification_type"],"updated_at"?: string,"verified_at"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "verifications_candidate_id_fkey"
      columns: ["candidate_id"]
isOneToOne: false
      referencedRelation: "candidates"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "verifications_purchase_id_fkey"
      columns: ["purchase_id"]
isOneToOne: false
      referencedRelation: "purchases"
      referencedColumns: ["id"]
    }
                  ]
                },"viewer_sessions": {
                  Row: {
                    "anonymous_viewer_id": string | null,"city": string | null,"country": string | null,"id": string,"ip_hash": string | null,"last_seen_at": string,"metadata": NonNullable<Json>,"portfolio_id": string,"portfolio_link_id": string | null,"referrer": string | null,"region": string | null,"started_at": string,"user_agent_hash": string | null
                  }
                  Insert: {
                    "anonymous_viewer_id"?: string | null,"city"?: string | null,"country"?: string | null,"id"?: string,"ip_hash"?: string | null,"last_seen_at"?: string,"metadata"?: NonNullable<Json>,"portfolio_id": string,"portfolio_link_id"?: string | null,"referrer"?: string | null,"region"?: string | null,"started_at"?: string,"user_agent_hash"?: string | null
                  }
                  Update: {
                    "anonymous_viewer_id"?: string | null,"city"?: string | null,"country"?: string | null,"id"?: string,"ip_hash"?: string | null,"last_seen_at"?: string,"metadata"?: NonNullable<Json>,"portfolio_id"?: string,"portfolio_link_id"?: string | null,"referrer"?: string | null,"region"?: string | null,"started_at"?: string,"user_agent_hash"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "viewer_sessions_portfolio_id_fkey"
      columns: ["portfolio_id"]
isOneToOne: false
      referencedRelation: "portfolios"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "viewer_sessions_portfolio_link_id_fkey"
      columns: ["portfolio_link_id"]
isOneToOne: false
      referencedRelation: "portfolio_links"
      referencedColumns: ["id"]
    }
                  ]
                },"visibility_rules": {
                  Row: {
                    "blurred_teaser": string | null,"created_at": string,"id": string,"portfolio_id": string,"requires_interest": boolean,"requires_owner_approval": boolean,"section_key": string,"updated_at": string,"visibility": Database["public"]['Enums']["visibility_level"]
                  }
                  Insert: {
                    "blurred_teaser"?: string | null,"created_at"?: string,"id"?: string,"portfolio_id": string,"requires_interest"?: boolean,"requires_owner_approval"?: boolean,"section_key": string,"updated_at"?: string,"visibility"?: Database["public"]['Enums']["visibility_level"]
                  }
                  Update: {
                    "blurred_teaser"?: string | null,"created_at"?: string,"id"?: string,"portfolio_id"?: string,"requires_interest"?: boolean,"requires_owner_approval"?: boolean,"section_key"?: string,"updated_at"?: string,"visibility"?: Database["public"]['Enums']["visibility_level"]
                  }
                  Relationships: [
                    {
      foreignKeyName: "visibility_rules_portfolio_id_fkey"
      columns: ["portfolio_id"]
isOneToOne: false
      referencedRelation: "portfolios"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "accept_b2c_creator_invite":
{ Args: { "p_token_hash": string }; Returns: Json
                           },
"accept_brokerdesk_team_invitation":
{ Args: { "p_token_hash": string }; Returns: Json
                           },
"accept_family_viewer_invitation":
{ Args: { "p_idempotency_key": string,"p_token_hash": string }; Returns: Json
                           },
"acknowledge_broker_portfolio_update":
{ Args: { "p_notice_ref": string,"p_relationship_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"admin_manage_b2c_creator_invite":
{ Args: { "p_action": string,"p_email": string,"p_token_hash"?: string }; Returns: Json
                           },
"advance_account_deletion_stage":
{ Args: { "p_claim_token": string,"p_request_id": string,"p_stage": string }; Returns: boolean
                           },
"attach_candidate_liveness_provider_session":
{ Args: { "p_attempt_id": string,"p_management_token_hash": string,"p_provider_session_ref": string,"p_workflow_id": string,"p_workflow_version": number }; Returns: undefined
                           },
"attach_candidate_photo_provider_session":
{ Args: { "p_attempt_id": string,"p_management_token_hash": string,"p_provider_session_ref": string,"p_reference_sha256": string,"p_workflow_id": string,"p_workflow_version": number }; Returns: undefined
                           },
"attach_identity_verification_provider_session":
{ Args: { "p_attempt_id": string,"p_management_token_hash": string,"p_provider_session_ref": string }; Returns: undefined
                           },
"begin_brokerdesk_representative_verification":
{ Args: { "p_birth_date_hash": string,"p_management_token_hash": string,"p_proof_hash": string,"p_workspace_ref": string }; Returns: {
              "attempt_id": string,"legal_name": string,"provider_subject_ref": string
            }[]
                           },
"begin_candidate_liveness_verification":
{ Args: { "p_candidate_id": string,"p_invitation_token_hash": string,"p_management_token_hash": string }; Returns: {
              "attempt_id": string,"provider_subject_ref": string
            }[]
                           },
"begin_candidate_photo_verification":
{ Args: { "p_candidate_id": string,"p_invitation_token_hash": string,"p_management_token_hash": string }; Returns: {
              "attempt_id": string,"portfolio_id": string,"provider_subject_ref": string,"reference_media_id": string,"reference_storage_path": string
            }[]
                           },
"begin_guest_interest_verification":
{ Args: { "p_code_digest": string,"p_details": Json,"p_email_subject_hash": string,"p_network_subject_hash": string }; Returns: string
                           },
"begin_guest_portfolio_access_verification":
{ Args: { "p_code_digest": string,"p_email": string,"p_email_subject_hash": string,"p_network_subject_hash": string,"p_share_token": string }; Returns: Json
                           },
"begin_identity_verification":
{ Args: { "p_candidate_id": string,"p_invitation_token_hash": string,"p_management_token_hash": string }; Returns: {
              "attempt_id": string,"birth_date": string,"legal_name": string,"provider_subject_ref": string
            }[]
                           },
"begin_production_maintenance":
{ Args: { "p_dispatch_id"?: string }; Returns: string
                           },
"broker_notification_recipient_is_current":
{ Args: { "p_broker_introduction_id": string,"p_notification_type": string,"p_recipient_user_id": string }; Returns: boolean
                           },
"can_access_brokerdesk_relationship":
{ Args: { "p_capability": string,"p_relationship_ref": string,"p_workspace_ref": string }; Returns: boolean
                           },
"can_manage_organization_member":
{ Args: { "p_organization_id": string,"p_target_role": Database["public"]['Enums']["organization_member_role"] }; Returns: boolean
                           },
"can_manage_portfolio":
{ Args: { "p_portfolio_id": string }; Returns: boolean
                           },
"can_read_approved_photo":
{ Args: { "p_path": string }; Returns: boolean
                           },
"can_read_organization_membership":
{ Args: { "p_member_user_id": string,"p_organization_id": string }; Returns: boolean
                           },
"cancel_account_deletion":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"cancel_candidate_liveness_verification":
{ Args: { "p_attempt_id": string,"p_candidate_id": string }; Returns: Json
                           },
"cancel_guest_interest_verification":
{ Args: { "p_id": string }; Returns: undefined
                           },
"claim_account_deletion_batch":
{ Args: { "p_limit"?: number }; Returns: {
              "claim_token": string,"processing_stage": string,"request_id": string,"user_id": string
            }[]
                           },
"claim_broker_introduction_pass":
{ Args: { "p_claim_token_hash": string,"p_introduction_ref": string,"p_session_token_hash": string }; Returns: Json
                           },
"claim_brokerdesk_customer_invitation":
{ Args: { "p_token_hash": string }; Returns: Json
                           } |
{ Args: { "p_consent_version": string,"p_token_hash": string }; Returns: Json
                           },
"claim_candidate_identity_verification_work":
{ Args: { "p_limit"?: number }; Returns: {
              "attempt_id": string,"birth_date": string,"birth_date_hash": string,"candidate_id": string,"claim_token": string,"legal_name": string,"provider_session_ref": string,"provider_vendor_data": string,"provider_workflow_id": string,"provider_workflow_version": number,"subject_id": string,"subject_type": string,"task_type": string,"verification_method": string,"work_attempts": number
            }[]
                           },
"claim_candidate_liveness_emails":
{ Args: { "p_limit"?: number }; Returns: {
              "claim_token": string,"delivery_id": string,"recipient_email": string
            }[]
                           },
"claim_candidate_liveness_result":
{ Args: { "p_attempt_id": string,"p_candidate_id": string,"p_owner_session_id": string,"p_owner_user_id": string }; Returns: Json
                           },
"claim_deleted_provider_cleanup":
{ Args: { "p_limit"?: number }; Returns: {
              "claim_token": string,"id": string,"provider_session_ref": string,"provider_vendor_data": string,"provider_workflow_id": string,"provider_workflow_version": number
            }[]
                           },
"claim_guest_interest_mail":
{ Args: { "p_limit"?: number }; Returns: {
              "attempt_count": number,"contact_payload": Json,"id": string,"interest_request_id": string,"kind": string,"lease_token": string,"recipient_email": string
            }[]
                           },
"claim_horoscope_cleanup":
{ Args: { "p_limit"?: number }; Returns: {
              "claim_token": string,"storage_path": string
            }[]
                           },
"claim_identity_verification_work":
{ Args: { "p_limit"?: number }; Returns: {
              "attempt_id": string,"birth_date": string,"birth_date_hash": string,"candidate_id": string,"claim_token": string,"legal_name": string,"provider_session_ref": string,"provider_vendor_data": string,"provider_workflow_id": string,"provider_workflow_version": number,"subject_id": string,"subject_type": string,"task_type": string,"verification_method": string,"work_attempts": number
            }[]
                           },
"claim_notification_outbox":
{ Args: { "p_limit"?: number }; Returns: {
              "attempt_count": number,"notification_ref": string,"notification_type": string,"recipient_user_id": string
            }[]
                           },
"claim_notification_outbox_v2":
{ Args: { "p_limit"?: number }; Returns: {
              "attempt_count": number,"grant_id": string,"interest_request_id": string,"notification_ref": string,"notification_type": string,"payload": Json,"recipient_user_id": string
            }[]
                           },
"claim_owner_candidate_liveness_email":
{ Args: { "p_attempt_id": string,"p_candidate_id": string,"p_owner_session_id": string,"p_owner_user_id": string }; Returns: {
              "claim_token": string,"delivery_id": string,"recipient_email": string
            }[]
                           },
"claim_photo_cleanup":
{ Args: { "p_limit"?: number }; Returns: {
              "claim_token": string,"storage_path": string
            }[]
                           },
"claim_relationship_notification_outbox":
{ Args: { "p_limit"?: number }; Returns: {
              "attempt_count": number,"broker_introduction_id": string,"grant_id": string,"interest_request_id": string,"notification_ref": string,"notification_type": string,"payload": Json,"recipient_user_id": string
            }[]
                           },
"complete_account_deletion":
{ Args: { "p_claim_token": string,"p_request_id": string }; Returns: boolean
                           },
"complete_account_deletion_reauth":
{ Args: { "p_challenge_id": string,"p_proof_hash": string }; Returns: string
                           },
"complete_brokerdesk_action_reauth":
{ Args: { "p_challenge_id": string,"p_proof_hash": string }; Returns: string
                           },
"complete_candidate_liveness_email":
{ Args: { "p_claim_token": string,"p_delivery_id": string,"p_error_code"?: string,"p_provider_message_id"?: string,"p_retryable"?: boolean }; Returns: boolean
                           },
"complete_guest_interest_and_remember":
{ Args: { "p_code_digest": string,"p_id": string,"p_network_subject_hash": string,"p_proof_hash": string }; Returns: Json
                           },
"complete_guest_interest_mail":
{ Args: { "p_error_code"?: string,"p_id": string,"p_lease_token": string,"p_retryable"?: boolean,"p_sent": boolean }; Returns: boolean
                           },
"complete_guest_interest_verification":
{ Args: { "p_code_digest": string,"p_id": string,"p_network_subject_hash": string }; Returns: string
                           },
"complete_guest_portfolio_access_verification":
{ Args: { "p_code_digest": string,"p_id": string,"p_proof_hash": string }; Returns: Json
                           },
"complete_identity_verification_provider_absence":
{ Args: { "p_attempt_id": string,"p_claim_token": string }; Returns: boolean
                           },
"complete_identity_verification_provider_recovery":
{ Args: { "p_attempt_id": string,"p_claim_token": string }; Returns: boolean
                           },
"complete_identity_verification_provider_redaction":
{ Args: { "p_attempt_id": string,"p_claim_token": string }; Returns: boolean
                           },
"complete_identity_verification_reconciliation":
{ Args: { "p_attempt_id": string,"p_birth_date_matches": boolean,"p_claim_token": string,"p_face_match_verified": boolean,"p_id_verified": boolean,"p_name_matches": boolean,"p_outcome": string,"p_passive_liveness_verified": boolean }; Returns: boolean
                           } |
{ Args: { "p_attempt_id": string,"p_birth_date_matches": boolean,"p_claim_token": string,"p_face_match_verified": boolean,"p_id_verified": boolean,"p_ip_verified": boolean,"p_name_matches": boolean,"p_outcome": string,"p_passive_liveness_verified": boolean }; Returns: boolean
                           },
"complete_notification_outbox":
{ Args: { "p_error_code"?: string,"p_notification_ref": string,"p_succeeded": boolean }; Returns: string
                           },
"complete_relationship_notification_outbox":
{ Args: { "p_attempt_count": number,"p_error_code"?: string,"p_notification_ref": string,"p_retryable"?: boolean,"p_succeeded": boolean }; Returns: string
                           },
"configure_production_worker_schedule":
{ Args: { "p_enabled"?: boolean,"p_secret": string }; Returns: undefined
                           },
"consume_account_deletion_reauth":
{ Args: { "p_proof_hash": string }; Returns: Json
                           },
"consume_api_rate_limit":
{ Args: { "p_action": string,"p_subject_hash"?: string }; Returns: Json
                           },
"create_broker_introduction":
{ Args: { "p_claim_token_hash": string,"p_detailed_snapshot": Json,"p_idempotency_key": string,"p_recipient_email_hash": string,"p_recipient_email_hint": string,"p_recipient_label": string,"p_relationship_ref": string,"p_version_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"create_brokerdesk_customer_invitation":
{ Args: { "p_email_hash": string,"p_email_hint": string,"p_idempotency_key": string,"p_token_hash": string,"p_workspace_ref": string }; Returns: Json
                           },
"create_brokerdesk_team_invitation":
{ Args: { "p_email_hash": string,"p_email_hint": string,"p_idempotency_key": string,"p_proof_hash": string,"p_role_preset": string,"p_token_hash": string,"p_workspace_ref": string }; Returns: Json
                           },
"create_brokerdesk_workspace":
{ Args: { "p_idempotency_key": string,"p_profile": Json }; Returns: Json
                           },
"create_candidate_family_viewer":
{ Args: { "p_display_name": string,"p_email_hash": string,"p_email_hint": string,"p_idempotency_key": string,"p_preferred_locale": string,"p_relationship_kind": string,"p_relationship_label": string,"p_token_hash": string }; Returns: Json
                           },
"create_identity_bound_broker_introduction":
{ Args: { "p_idempotency_key": string,"p_recipient_relationship_ref": string,"p_source_relationship_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"create_identity_verification_invitation":
{ Args: { "p_candidate_id": string,"p_token_hash": string }; Returns: string
                           },
"create_organization_with_owner":
{ Args: { "p_name": string,"p_slug"?: string,"p_type": Database["public"]['Enums']["organization_type"] }; Returns: Json
                           },
"current_user_can_create_portfolio":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"decide_family_viewer_proposal":
{ Args: { "p_decision": string,"p_email_hash": string,"p_idempotency_key": string,"p_token_hash": string,"p_viewer_ref": string }; Returns: Json
                           },
"decide_interest_contact_reviewed":
{ Args: { "p_interest_request_id": string,"p_revision": string }; Returns: string
                           },
"decide_interest_portfolio_reviewed":
{ Args: { "p_interest_request_id": string,"p_revision": string }; Returns: string
                           },
"decide_interest_relationship":
{ Args: { "p_decision": string,"p_interest_request_id": string,"p_revision"?: string }; Returns: string
                           },
"decide_interest_request":
{ Args: { "p_decision": string,"p_interest_request_id": string }; Returns: string
                           },
"decide_interest_request_reviewed":
{ Args: { "p_interest_request_id": string,"p_revision": string }; Returns: string
                           },
"defer_identity_verification_work":
{ Args: { "p_attempt_id": string,"p_claim_token": string,"p_delay_seconds"?: number,"p_error_code": string,"p_task_type": string }; Returns: boolean
                           },
"delete_owned_horoscope":
{ Args: { "p_id": string }; Returns: {
              "byte_size": number,
"created_at": string,
"file_extension": string,
"id": string,
"language_label": string | null,
"mime_type": string,
"page_count": number | null,
"portfolio_id": string,
"published_at": string | null,
"storage_path": string,
"updated_at": string
            }
                          SetofOptions: {
        from: "*"
        to: "portfolio_horoscopes"
        isOneToOne: true
        isSetofReturn: false
      } },
"email_delivery_health":
{ Args: { "p_daily_limit"?: number,"p_monthly_limit"?: number }; Returns: Json
                           },
"enqueue_due_full_view_expiry_reminders":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"expire_broker_family_viewer_invitations":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"expire_candidate_liveness_attempts":
{ Args: { "p_limit"?: number }; Returns: number
                           },
"export_my_account_data":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"fail_account_deletion":
{ Args: { "p_claim_token": string,"p_error_code": string,"p_request_id": string }; Returns: boolean
                           },
"finish_application_email":
{ Args: { "p_claim_token": string,"p_delivery_id": string,"p_error_code"?: string,"p_provider_message_id"?: string,"p_retryable"?: boolean }; Returns: boolean
                           },
"finish_deleted_provider_cleanup":
{ Args: { "p_claim_token": string,"p_error_code"?: string,"p_id": string }; Returns: boolean
                           },
"finish_horoscope_cleanup":
{ Args: { "p_claim_token": string,"p_error_code"?: string,"p_storage_path": string }; Returns: boolean
                           },
"finish_photo_cleanup":
{ Args: { "p_claim_token": string,"p_error_code"?: string,"p_storage_path": string }; Returns: boolean
                           },
"finish_production_maintenance":
{ Args: { "p_claim_token": string,"p_succeeded": boolean }; Returns: boolean
                           },
"flag_broker_portfolio_update":
{ Args: { "p_notice_ref": string,"p_relationship_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"get_creator_onboarding_feedback":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"get_current_candidate_liveness_verification":
{ Args: { "p_candidate_id": string }; Returns: Json
                           },
"get_current_pilot_access_state":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"get_hierarchical_matches":
{ Args: { "limit_count"?: number,"source_portfolio_id": string }; Returns: {
              "candidate_id": string,"country_code": string,"created_at": string,"district_city": string,"draft_data": Json,"expires_at": string,"id": string,"is_active": boolean,"is_published": boolean,"last_renewed_at": string,"owner_organization_id": string,"pin_zip": string,"privacy_mode": Database["public"]['Enums']["portfolio_privacy_mode"],"proximity_tier": number,"public_slug": string,"published_at": string,"published_data": Json,"share_token": string,"subdivision_code": string,"sun_sign": string,"template_id": number,"theme_color": string,"updated_at": string,"user_id": string,"visibility_settings": Json
            }[]
                           },
"get_identity_verification_link_status":
{ Args: { "p_token_hash": string }; Returns: Json
                           },
"get_interest_details":
{ Args: { "p_request_id": string }; Returns: Json
                           },
"get_owner_dashboard_review_snapshot":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"get_owner_relationship_page":
{ Args: { "p_filter"?: string,"p_offset"?: number,"p_query"?: string,"p_queue"?: string }; Returns: Json
                           },
"get_portfolio_publication_readiness":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"guest_interest_mail_is_current":
{ Args: { "p_id": string,"p_lease_token": string }; Returns: boolean
                           },
"guest_portfolio_delivery_health":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"has_brokerdesk_capability":
{ Args: { "p_capability": string,"p_relationship_ref"?: string,"p_workspace_ref": string }; Returns: boolean
                           },
"has_organization_role":
{ Args: { "p_organization_id": string,"p_roles": (Database["public"]['Enums']["organization_member_role"])[] }; Returns: boolean
                           },
"is_current_identity_reference_storage_object":
{ Args: { "p_bucket_id": string,"p_name": string }; Returns: boolean
                           },
"is_current_session_active":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"is_organization_member":
{ Args: { "p_organization_id": string }; Returns: boolean
                           },
"is_public_portfolio_media_path":
{ Args: { "p_bucket_id": string,"p_object_name": string }; Returns: boolean
                           },
"is_published_portfolio":
{ Args: { "p_portfolio_id": string }; Returns: boolean
                           },
"list_b2c_creator_invites":
{ Args: { "p_limit"?: number }; Returns: {
              "accepted_at": string,"email": string,"expires_at": string,"invited_at": string,"revoked_at": string
            }[]
                           },
"list_creator_onboarding_feedback":
{ Args: { "p_limit"?: number }; Returns: Json
                           },
"list_dashboard_interests":
{ Args: { "p_limit"?: number }; Returns: Json
                           },
"list_interest_history":
{ Args: { "p_limit"?: number,"p_offset"?: number }; Returns: Json
                           },
"list_interest_location_options":
{ Args: { "p_country"?: string,"p_level": string,"p_query"?: string,"p_region"?: string }; Returns: Json
                           },
"list_pilot_access_requests":
{ Args: { "p_limit"?: number,"p_status"?: string }; Returns: {
              "display_name": string,"phone_e164": string,"request_ref": string,"review_note": string,"reviewed_at": string,"status": string,"submitted_at": string,"verified_email": string
            }[]
                           },
"list_portfolio_access":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"manage_b2c_creator_entitlement":
{ Args: { "p_action"?: string,"p_email": string }; Returns: Json
                           },
"manage_customer_broker_consent":
{ Args: { "p_action": string,"p_idempotency_key": string,"p_relationship_ref": string }; Returns: Json
                           },
"manage_pilot_administrator":
{ Args: { "p_action"?: string,"p_email": string }; Returns: Json
                           },
"manage_reveal_grant":
{ Args: { "p_action": string,"p_grant_id": string }; Returns: Json
                           },
"mark_broker_introduction_response_reviewed":
{ Args: { "p_introduction_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"mark_broker_introduction_shared":
{ Args: { "p_expected_version": number,"p_introduction_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"member_interest_context":
{ Args: { "p_share_token": string }; Returns: Json
                           },
"member_interest_notification_link":
{ Args: { "p_recipient_user_id": string,"p_request_id": string }; Returns: string
                           },
"owns_candidate":
{ Args: { "p_candidate_id": string }; Returns: boolean
                           },
"portfolio_expiry_reminder_health":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"prepare_account_deletion":
{ Args: { "p_claim_token": string,"p_request_id": string,"p_user_id": string }; Returns: Json
                           },
"prepare_application_email":
{ Args: { "p_delivery_id": string,"p_message_digest": string,"p_recipient_hash": string }; Returns: Json
                           },
"prepare_broker_introduction":
{ Args: { "p_relationship_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"prepare_full_view_expiry_email":
{ Args: { "p_attempt_count": number,"p_message_digest": string,"p_notification_ref": string,"p_recipient_email_hash": string }; Returns: string
                           },
"production_worker_health":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"propose_candidate_family_viewer":
{ Args: { "p_display_name": string,"p_email_hash": string,"p_email_hint": string,"p_idempotency_key": string,"p_preferred_locale": string,"p_relationship_kind": string,"p_relationship_label": string,"p_relationship_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"publish_owned_horoscope":
{ Args: { "p_portfolio_id": string,"p_published_at": string }; Returns: undefined
                           },
"publish_portfolio_transaction":
{ Args: { "p_approved_data": Json,"p_draft_data": Json,"p_expires_at": string,"p_portfolio_id": string,"p_public_data": Json,"p_share_token": string,"p_sun_sign": string,"p_template_id": number,"p_theme_color": string }; Returns: Json
                           },
"purge_guest_interest_ephemera":
{ Args: { "p_limit"?: number }; Returns: number
                           },
"purge_landing_feedback":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"reconsent_customer_broker_relationship":
{ Args: { "p_consent_version": string,"p_idempotency_key": string,"p_relationship_ref": string }; Returns: Json
                           },
"record_account_deletion_auth_deleted":
{ Args: { "p_claim_token": string,"p_request_id": string }; Returns: boolean
                           },
"record_identity_verification_webhook":
{ Args: { "p_attempt_id": string,"p_payload_digest": string,"p_provider_event_hash": string,"p_provider_session_ref": string,"p_provider_subject_ref": string }; Returns: boolean
                           } |
{ Args: { "p_attempt_id": string,"p_payload_digest": string,"p_provider_event_hash": string,"p_provider_session_ref": string,"p_provider_subject_ref": string,"p_workflow_id": string }; Returns: boolean
                           },
"record_introduction_family_update":
{ Args: { "p_channel": string,"p_comment": string,"p_consent_attested": boolean,"p_expected_version": number,"p_idempotency_key": string,"p_introduction_ref": string,"p_reported_by": string,"p_reported_status": string,"p_side": string,"p_workspace_ref": string }; Returns: Json
                           },
"record_introduction_family_update_with_family_consent":
{ Args: { "p_channel": string,"p_comment": string,"p_consent_attested": boolean,"p_expected_version": number,"p_idempotency_key": string,"p_introduction_ref": string,"p_reported_by": string,"p_reported_status": string,"p_side": string,"p_workspace_ref": string }; Returns: Json
                           },
"record_introduction_share_action":
{ Args: { "p_action": string,"p_expected_version": number,"p_idempotency_key": string,"p_introduction_ref": string,"p_side": string,"p_workspace_ref": string }; Returns: Json
                           },
"record_portfolio_payment_event":
{ Args: { "p_payload_hash": string,"p_payment_expires_at"?: string,"p_payment_reference"?: string,"p_payment_status": string,"p_plan_code": string,"p_portfolio_id": string,"p_provider": string,"p_provider_event_id": string }; Returns: Json
                           },
"record_public_portfolio_view":
{ Args: { "p_share_token": string }; Returns: boolean
                           },
"record_resend_delivery_event":
{ Args: { "p_delivery_id"?: string,"p_event_digest": string,"p_event_id": string,"p_occurred_at": string,"p_provider_message_id": string,"p_status": string }; Returns: boolean
                           },
"register_candidate_liveness_provider_create":
{ Args: { "p_attempt_id": string,"p_management_token_hash": string,"p_workflow_id": string,"p_workflow_version": number }; Returns: undefined
                           },
"register_candidate_photo_provider_create":
{ Args: { "p_attempt_id": string,"p_management_token_hash": string,"p_workflow_id": string,"p_workflow_version": number }; Returns: undefined
                           },
"renew_portfolio_transaction":
{ Args: { "p_expires_at": string }; Returns: Json
                           },
"replace_brokerdesk_team_member_access":
{ Args: { "p_idempotency_key": string,"p_member_ref": string,"p_proof_hash": string,"p_role_preset": string,"p_workspace_ref": string }; Returns: Json
                           },
"replace_candidate_relationships_and_timeline":
{ Args: { "p_candidate_id": string,"p_career": Json,"p_education": Json,"p_family_members": Json }; Returns: string
                           },
"replace_horoscope":
{ Args: { "p_attachment": Json,"p_expected_path": string,"p_portfolio_id": string }; Returns: {
              "byte_size": number,
"created_at": string,
"file_extension": string,
"id": string,
"language_label": string | null,
"mime_type": string,
"page_count": number | null,
"portfolio_id": string,
"published_at": string | null,
"storage_path": string,
"updated_at": string
            }
                          SetofOptions: {
        from: "*"
        to: "portfolio_horoscopes"
        isOneToOne: true
        isSetofReturn: false
      } },
"request_account_deletion":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"request_candidate_liveness_reconciliation":
{ Args: { "p_attempt_id": string,"p_candidate_id": string }; Returns: undefined
                           },
"requeue_failed_relationship_notification":
{ Args: { "p_acknowledge_duplicate_risk"?: boolean,"p_notification_ref": string }; Returns: string
                           },
"requeue_failed_relationship_notifications":
{ Args: { "p_limit"?: number }; Returns: number
                           },
"reserve_horoscope_upload":
{ Args: { "p_portfolio_id": string }; Returns: string
                           },
"resolve_approved_horoscope":
{ Args: { "p_share_token": string }; Returns: Json
                           },
"resolve_approved_portfolio":
{ Args: { "p_share_token": string }; Returns: Json
                           },
"resolve_broker_discovery_photo":
{ Args: { "p_actor": string,"p_session_id": string,"p_source_relationship_ref": string,"p_target_ref": string,"p_workspace_ref": string }; Returns: string
                           },
"resolve_broker_introduction":
{ Args: { "p_introduction_ref": string,"p_session_token_hash"?: string }; Returns: Json
                           },
"resolve_broker_introduction_recipients":
{ Args: { "p_source_relationship_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"resolve_broker_introduction_share_brand":
{ Args: { "p_include_unshared"?: boolean,"p_introduction_ref": string }; Returns: string
                           },
"resolve_broker_introductions":
{ Args: { "p_relationship_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"resolve_broker_portfolio_update_notices":
{ Args: { "p_relationship_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"resolve_brokerdesk_access":
{ Args: { "p_workspace_ref": string }; Returns: Json
                           },
"resolve_brokerdesk_bootstrap":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"resolve_brokerdesk_customer":
{ Args: { "p_relationship_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"resolve_brokerdesk_customer_invitation_consent_version":
{ Args: { "p_token_hash": string }; Returns: string
                           },
"resolve_brokerdesk_customers":
{ Args: { "p_workspace_ref": string }; Returns: Json
                           },
"resolve_brokerdesk_dashboard":
{ Args: { "p_workspace_ref": string }; Returns: Json
                           },
"resolve_brokerdesk_family_setup":
{ Args: { "p_relationship_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"resolve_brokerdesk_introduction_action":
{ Args: { "p_introduction_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"resolve_brokerdesk_introduction_action_with_responses":
{ Args: { "p_introduction_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"resolve_brokerdesk_introduction_actions":
{ Args: { "p_before_created_at"?: string,"p_before_ref"?: string,"p_limit"?: number,"p_workspace_ref": string }; Returns: Json
                           },
"resolve_brokerdesk_onboarding":
{ Args: { "p_workspace_ref": string }; Returns: Json
                           },
"resolve_brokerdesk_team":
{ Args: { "p_workspace_ref": string }; Returns: Json
                           },
"resolve_candidate_family_roster":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"resolve_complete_portfolio_access":
{ Args: { "p_grant_id": string }; Returns: Json
                           },
"resolve_customer_broker_relationships":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"resolve_family_introduction":
{ Args: { "p_introduction_ref": string }; Returns: Json
                           },
"resolve_family_introduction_asset":
{ Args: { "p_actor": string,"p_asset": string,"p_introduction_ref": string,"p_session_id": string }; Returns: Json
                           },
"resolve_family_introductions":
{ Args: { "p_before_created_at"?: string,"p_before_ref"?: string,"p_limit"?: number }; Returns: Json
                           },
"resolve_guest_approved_portfolio":
{ Args: { "p_horoscope"?: boolean,"p_proof_hash": string,"p_share_token": string }; Returns: Json
                           },
"resolve_my_broker_introduction_responses":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"resolve_public_portfolio":
{ Args: { "p_share_token": string }; Returns: Json
                           },
"resolve_public_portfolio_identity_verified":
{ Args: { "p_share_token": string }; Returns: boolean
                           },
"resolve_public_portfolio_status":
{ Args: { "p_share_token": string }; Returns: string
                           },
"resolve_received_broker_introductions":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"respond_to_broker_introduction":
{ Args: { "p_comment": string,"p_confirm_complete_access": boolean,"p_introduction_ref": string,"p_response": string,"p_session_token_hash": string }; Returns: Json
                           },
"respond_to_broker_introduction_with_family_consent":
{ Args: { "p_comment": string,"p_confirm_complete_access": boolean,"p_introduction_ref": string,"p_response": string }; Returns: Json
                           },
"retry_candidate_liveness_verification":
{ Args: { "p_management_token_hash": string,"p_token_hash": string }; Returns: {
              "attempt_id": string,"provider_subject_ref": string
            }[]
                           },
"retry_candidate_photo_verification":
{ Args: { "p_management_token_hash": string,"p_token_hash": string }; Returns: {
              "attempt_id": string,"portfolio_id": string,"provider_subject_ref": string,"reference_media_id": string,"reference_storage_path": string
            }[]
                           },
"retry_identity_verification":
{ Args: { "p_management_token_hash": string,"p_token_hash": string }; Returns: {
              "attempt_id": string,"birth_date": string,"legal_name": string,"provider_subject_ref": string
            }[]
                           },
"review_pilot_access_request":
{ Args: { "p_decision": string,"p_idempotency_key": string,"p_request_ref": string,"p_review_note": string }; Returns: Json
                           },
"revoke_broker_introduction":
{ Args: { "p_expected_version": number,"p_introduction_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"revoke_family_viewer":
{ Args: { "p_expected_row_version": number,"p_idempotency_key": string,"p_viewer_ref": string }; Returns: Json
                           },
"rotate_portfolio_transaction":
{ Args: { "p_share_token": string }; Returns: Json
                           },
"run_broker_introduction_maintenance":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"run_data_retention":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"run_email_delivery_retention":
{ Args: { "p_limit"?: number }; Returns: boolean
                           },
"run_retention_class":
{ Args: { "p_class": string,"p_limit"?: number }; Returns: Json
                           },
"save_brokerdesk_onboarding_profile":
{ Args: { "p_expected_version": number,"p_idempotency_key": string,"p_profile": Json,"p_submit_for_verification": boolean,"p_workspace_ref": string }; Returns: Json
                           },
"save_dashboard_draft_transaction":
{ Args: { "p_payload": Json }; Returns: Json
                           },
"search_broker_introduction_profiles":
{ Args: { "p_after"?: string,"p_filters": Json,"p_source_relationship_ref": string,"p_workspace_ref": string }; Returns: Json
                           },
"send_member_interest_and_share":
{ Args: { "p_message"?: string,"p_revision": string,"p_share_token": string }; Returns: Json
                           },
"service_b2c_invite_matches":
{ Args: { "p_email": string,"p_token_hash": string }; Returns: boolean
                           },
"service_publish_portfolio_transaction":
{ Args: { "p_actor_session_id": string,"p_actor_user_id": string,"p_approved_data": Json,"p_draft_data": Json,"p_expires_at": string,"p_portfolio_id": string,"p_public_data": Json,"p_share_token": string,"p_sun_sign": string,"p_template_id": number,"p_theme_color": string }; Returns: Json
                           },
"set_portfolio_hero":
{ Args: { "p_media_id": string }; Returns: boolean
                           },
"set_primary_family_viewer":
{ Args: { "p_expected_row_version": number,"p_idempotency_key": string,"p_viewer_ref": string }; Returns: Json
                           },
"start_account_deletion_reauth":
{ Args: { "p_initiating_session_id": string }; Returns: Json
                           },
"start_brokerdesk_action_reauth":
{ Args: { "p_initiating_session_id": string,"p_purpose": string,"p_workspace_ref": string }; Returns: Json
                           },
"submit_creator_onboarding_feedback":
{ Args: { "p_comment"?: string,"p_ease_rating": number,"p_hardest_step": string }; Returns: Json
                           },
"submit_creator_onboarding_feedback_v2":
{ Args: { "p_comment"?: string,"p_ease_rating": number,"p_hardest_steps": (string)[],"p_liked_aspects": (string)[] }; Returns: Json
                           },
"submit_existing_interest":
{ Args: { "p_family_context"?: string,"p_message"?: string,"p_share_token": string }; Returns: boolean
                           } |
{ Args: { "p_family_context": string,"p_location": Json,"p_message": string,"p_share_token": string }; Returns: boolean
                           },
"submit_interest_details":
{ Args: { "p_details": Json }; Returns: boolean
                           },
"submit_landing_feedback":
{ Args: { "p_audience": string,"p_contact_email": string,"p_contact_permission": boolean,"p_credit_name": string,"p_experience": string,"p_improvement": string,"p_subject_hash": string }; Returns: Json
                           },
"submit_pilot_access_request":
{ Args: { "p_contact_consent_version": string,"p_display_name": string,"p_idempotency_key": string,"p_phone_e164": string }; Returns: Json
                           },
"submit_public_interest":
{ Args: { "p_city"?: string,"p_country"?: string,"p_email": string,"p_family_context"?: string,"p_location"?: string,"p_message"?: string,"p_name": string,"p_phone": string,"p_portfolio_url"?: string,"p_profile_for": string,"p_share_token": string,"p_state"?: string }; Returns: boolean
                           },
"suppress_failed_relationship_notification":
{ Args: { "p_notification_ref": string }; Returns: boolean
                           },
"suspend_brokerdesk_team_member":
{ Args: { "p_idempotency_key": string,"p_member_ref": string,"p_proof_hash": string,"p_workspace_ref": string }; Returns: Json
                           },
"unpublish_portfolio_transaction":
{ Args: Record<PropertyKey, never>; Returns: Json
                           },
"update_portfolio_onboarding_progress":
{ Args: { "p_action": string,"p_value"?: string }; Returns: Json
                           },
"withdraw_identity_verification_consent":
{ Args: { "p_token_hash": string }; Returns: undefined
                           }
          }
          Enums: {
            "attribution_status": "original"|"duplicate_same_broker"|"conflict_different_broker"|"unattributed","candidate_source": "self_signup"|"broker_invite"|"marketplace_claim"|"admin_created","candidate_status": "draft"|"active"|"paused"|"archived","interest_status": "new"|"pending_review"|"approved"|"rejected"|"revealed"|"closed","lead_claim_status": "requested"|"approved"|"rejected"|"paid"|"assigned"|"withdrawn","link_channel": "whatsapp"|"email"|"manual"|"marketplace"|"social"|"other","marketplace_listing_status": "open"|"claimed"|"closed"|"paused","media_type": "hero"|"gallery"|"family"|"horoscope"|"document"|"verification","member_status": "invited"|"active"|"suspended"|"removed","organization_member_role": "owner"|"admin"|"editor"|"viewer"|"broker_agent","organization_type": "family"|"matchmaker_agency"|"platform","payment_status": "pending"|"paid"|"failed"|"refunded"|"cancelled","portfolio_privacy_mode": "open"|"balanced"|"private","portfolio_version_status": "draft"|"published"|"archived","subscription_status": "trialing"|"active"|"past_due"|"cancelled"|"expired","user_role_hint": "candidate"|"parent"|"broker"|"admin","verification_status": "pending"|"verified"|"failed"|"expired","verification_type": "identity"|"education"|"immigration"|"employment","visibility_level": "public"|"blurred"|"interest_required"|"approved_only"|"owner_only"|"hidden"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "public": {
          Enums: {
            "attribution_status": ["original", "duplicate_same_broker", "conflict_different_broker", "unattributed"],"candidate_source": ["self_signup", "broker_invite", "marketplace_claim", "admin_created"],"candidate_status": ["draft", "active", "paused", "archived"],"interest_status": ["new", "pending_review", "approved", "rejected", "revealed", "closed"],"lead_claim_status": ["requested", "approved", "rejected", "paid", "assigned", "withdrawn"],"link_channel": ["whatsapp", "email", "manual", "marketplace", "social", "other"],"marketplace_listing_status": ["open", "claimed", "closed", "paused"],"media_type": ["hero", "gallery", "family", "horoscope", "document", "verification"],"member_status": ["invited", "active", "suspended", "removed"],"organization_member_role": ["owner", "admin", "editor", "viewer", "broker_agent"],"organization_type": ["family", "matchmaker_agency", "platform"],"payment_status": ["pending", "paid", "failed", "refunded", "cancelled"],"portfolio_privacy_mode": ["open", "balanced", "private"],"portfolio_version_status": ["draft", "published", "archived"],"subscription_status": ["trialing", "active", "past_due", "cancelled", "expired"],"user_role_hint": ["candidate", "parent", "broker", "admin"],"verification_status": ["pending", "verified", "failed", "expired"],"verification_type": ["identity", "education", "immigration", "employment"],"visibility_level": ["public", "blurred", "interest_required", "approved_only", "owner_only", "hidden"]
          }
        }
} as const
