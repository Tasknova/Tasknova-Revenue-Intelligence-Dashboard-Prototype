# Tasknova AI - Supabase Backend Architecture

## Database Schema Design

This document outlines the complete database architecture for Tasknova AI, including all tables, columns, relationships, RLS policies, indexes, and functions.

---

## 1. CORE USER & ORGANIZATION TABLES

### `organizations`
Primary table for multi-tenant organization data.

```sql
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  logo_url TEXT,
  industry VARCHAR(100),
  company_size VARCHAR(50), -- 'small', 'medium', 'large', 'enterprise'
  billing_plan VARCHAR(50) DEFAULT 'trial', -- 'trial', 'starter', 'professional', 'enterprise'
  billing_status VARCHAR(50) DEFAULT 'active',
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_organizations_slug ON organizations(slug);
CREATE INDEX idx_organizations_billing_status ON organizations(billing_status);
```

**RLS Policies:**
```sql
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;

-- Users can only see their own organization
CREATE POLICY "Users can view their organization"
  ON organizations FOR SELECT
  USING (id IN (
    SELECT organization_id FROM users WHERE id = auth.uid()
  ));

-- Only admins can update organization
CREATE POLICY "Admins can update their organization"
  ON organizations FOR UPDATE
  USING (
    id IN (
      SELECT organization_id FROM users 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
```

---

### `users`
All system users (reps, managers, admins).

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  avatar_url TEXT,
  role VARCHAR(50) NOT NULL, -- 'admin', 'manager', 'rep'
  department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
  manager_id UUID REFERENCES users(id) ON DELETE SET NULL,
  
  -- Performance Targets
  quota_target DECIMAL(12,2),
  quota_period VARCHAR(20) DEFAULT 'quarter', -- 'month', 'quarter', 'year'
  
  -- Settings
  timezone VARCHAR(100) DEFAULT 'UTC',
  notification_preferences JSONB DEFAULT '{}',
  onboarding_completed BOOLEAN DEFAULT FALSE,
  onboarding_progress JSONB DEFAULT '{}',
  
  -- Status
  is_active BOOLEAN DEFAULT TRUE,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_organization ON users(organization_id);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_department ON users(department_id);
CREATE INDEX idx_users_manager ON users(manager_id);
CREATE INDEX idx_users_email ON users(email);
```

**RLS Policies:**
```sql
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Users can view users in their organization
CREATE POLICY "Users can view organization members"
  ON users FOR SELECT
  USING (organization_id IN (
    SELECT organization_id FROM users WHERE id = auth.uid()
  ));

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  USING (id = auth.uid());

-- Admins can manage all users in their org
CREATE POLICY "Admins can manage users"
  ON users FOR ALL
  USING (
    organization_id IN (
      SELECT organization_id FROM users 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
```

---

### `departments`
Sales departments within an organization.

```sql
CREATE TABLE departments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  manager_id UUID REFERENCES users(id) ON DELETE SET NULL,
  
  -- Department Targets
  quota_target DECIMAL(12,2),
  quota_period VARCHAR(20) DEFAULT 'quarter',
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(organization_id, name)
);

CREATE INDEX idx_departments_organization ON departments(organization_id);
CREATE INDEX idx_departments_manager ON departments(manager_id);
```

**RLS Policies:**
```sql
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their org departments"
  ON departments FOR SELECT
  USING (organization_id IN (
    SELECT organization_id FROM users WHERE id = auth.uid()
  ));
```

---

## 2. ACCOUNTS & CONTACTS

### `accounts`
Companies/organizations being sold to.

```sql
CREATE TABLE accounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Basic Info
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255),
  domain VARCHAR(255),
  website TEXT,
  logo_url TEXT,
  
  -- Classification
  industry VARCHAR(100),
  company_size VARCHAR(50), -- 'small', 'medium', 'large', 'enterprise'
  annual_revenue DECIMAL(15,2),
  
  -- Location
  country VARCHAR(100),
  state VARCHAR(100),
  city VARCHAR(100),
  address TEXT,
  timezone VARCHAR(100),
  
  -- Ownership
  owner_id UUID REFERENCES users(id) ON DELETE SET NULL,
  created_by UUID REFERENCES users(id) ON DELETE SET NULL,
  
  -- Status
  account_status VARCHAR(50) DEFAULT 'active', -- 'active', 'inactive', 'churned'
  health_score INTEGER CHECK (health_score >= 0 AND health_score <= 100),
  
  -- Custom Fields
  custom_fields JSONB DEFAULT '{}',
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_accounts_organization ON accounts(organization_id);
CREATE INDEX idx_accounts_owner ON accounts(owner_id);
CREATE INDEX idx_accounts_name ON accounts(name);
CREATE INDEX idx_accounts_domain ON accounts(domain);
CREATE INDEX idx_accounts_status ON accounts(account_status);
```

**RLS Policies:**
```sql
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view org accounts"
  ON accounts FOR SELECT
  USING (organization_id IN (
    SELECT organization_id FROM users WHERE id = auth.uid()
  ));

CREATE POLICY "Reps can manage their accounts"
  ON accounts FOR ALL
  USING (
    owner_id = auth.uid() OR
    organization_id IN (
      SELECT organization_id FROM users 
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );
```

---

### `contacts`
Individual people at accounts.

```sql
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  account_id UUID REFERENCES accounts(id) ON DELETE CASCADE,
  
  -- Basic Info
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(50),
  mobile VARCHAR(50),
  avatar_url TEXT,
  
  -- Professional Info
  title VARCHAR(255),
  department VARCHAR(100),
  role_type VARCHAR(50), -- 'champion', 'decision_maker', 'influencer', 'blocker', 'user'
  seniority_level VARCHAR(50), -- 'c_level', 'vp', 'director', 'manager', 'individual'
  
  -- Social
  linkedin_url TEXT,
  twitter_url TEXT,
  
  -- Engagement
  engagement_score INTEGER CHECK (engagement_score >= 0 AND engagement_score <= 100),
  last_contacted_at TIMESTAMPTZ,
  
  -- Ownership
  owner_id UUID REFERENCES users(id) ON DELETE SET NULL,
  
  -- Status
  is_primary BOOLEAN DEFAULT FALSE,
  status VARCHAR(50) DEFAULT 'active', -- 'active', 'inactive', 'bounced'
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_contacts_organization ON contacts(organization_id);
CREATE INDEX idx_contacts_account ON contacts(account_id);
CREATE INDEX idx_contacts_owner ON contacts(owner_id);
CREATE INDEX idx_contacts_email ON contacts(email);
CREATE INDEX idx_contacts_full_name ON contacts(full_name);
```

**RLS Policies:**
```sql
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view org contacts"
  ON contacts FOR SELECT
  USING (organization_id IN (
    SELECT organization_id FROM users WHERE id = auth.uid()
  ));
```

---

## 3. DEALS & PIPELINE

### `deals`
Sales opportunities/deals.

```sql
CREATE TABLE deals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  
  -- Basic Info
  name VARCHAR(255) NOT NULL,
  description TEXT,
  
  -- Financial
  amount DECIMAL(12,2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'USD',
  
  -- Pipeline
  stage VARCHAR(100) NOT NULL, -- 'prospecting', 'qualification', 'discovery', 'proposal', 'negotiation', 'closed_won', 'closed_lost'
  stage_changed_at TIMESTAMPTZ DEFAULT NOW(),
  probability INTEGER CHECK (probability >= 0 AND probability <= 100),
  
  -- Timeline
  expected_close_date DATE,
  actual_close_date DATE,
  days_in_stage INTEGER DEFAULT 0,
  
  -- Ownership
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- AI Insights
  ai_deal_score INTEGER CHECK (ai_deal_score >= 0 AND ai_deal_score <= 100),
  ai_win_probability DECIMAL(5,2),
  ai_insights JSONB DEFAULT '{}',
  risk_level VARCHAR(50), -- 'low', 'medium', 'high', 'critical'
  risk_factors JSONB DEFAULT '[]',
  
  -- SPICED Framework
  spiced_situation BOOLEAN DEFAULT FALSE,
  spiced_pain BOOLEAN DEFAULT FALSE,
  spiced_impact BOOLEAN DEFAULT FALSE,
  spiced_critical_event BOOLEAN DEFAULT FALSE,
  spiced_decision_process BOOLEAN DEFAULT FALSE,
  spiced_decision_criteria BOOLEAN DEFAULT FALSE,
  spiced_score INTEGER CHECK (spiced_score >= 0 AND spiced_score <= 100),
  
  -- Engagement
  last_activity_at TIMESTAMPTZ,
  next_step TEXT,
  next_step_due_date DATE,
  
  -- Competition
  competitors JSONB DEFAULT '[]',
  
  -- Status
  is_active BOOLEAN DEFAULT TRUE,
  lost_reason VARCHAR(255),
  
  -- Custom Fields
  custom_fields JSONB DEFAULT '{}',
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_deals_organization ON deals(organization_id);
CREATE INDEX idx_deals_account ON deals(account_id);
CREATE INDEX idx_deals_owner ON deals(owner_id);
CREATE INDEX idx_deals_stage ON deals(stage);
CREATE INDEX idx_deals_expected_close_date ON deals(expected_close_date);
CREATE INDEX idx_deals_is_active ON deals(is_active);
CREATE INDEX idx_deals_created_at ON deals(created_at DESC);
```

**RLS Policies:**
```sql
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view org deals"
  ON deals FOR SELECT
  USING (organization_id IN (
    SELECT organization_id FROM users WHERE id = auth.uid()
  ));

CREATE POLICY "Reps can manage their deals"
  ON deals FOR ALL
  USING (
    owner_id = auth.uid() OR
    organization_id IN (
      SELECT organization_id FROM users 
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );
```

---

### `deal_stakeholders`
People involved in deals.

```sql
CREATE TABLE deal_stakeholders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
  contact_id UUID NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  
  role VARCHAR(100), -- 'champion', 'decision_maker', 'influencer', 'blocker', 'coach'
  influence_level VARCHAR(50), -- 'high', 'medium', 'low'
  engagement_level VARCHAR(50), -- 'high', 'medium', 'low', 'none'
  sentiment VARCHAR(50), -- 'positive', 'neutral', 'negative'
  
  notes TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(deal_id, contact_id)
);

CREATE INDEX idx_deal_stakeholders_deal ON deal_stakeholders(deal_id);
CREATE INDEX idx_deal_stakeholders_contact ON deal_stakeholders(contact_id);
```

**RLS Policies:**
```sql
ALTER TABLE deal_stakeholders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view stakeholders via deals"
  ON deal_stakeholders FOR SELECT
  USING (deal_id IN (
    SELECT id FROM deals 
    WHERE organization_id IN (
      SELECT organization_id FROM users WHERE id = auth.uid()
    )
  ));
```

---

### `deal_stage_history`
Track deal progression through stages.

```sql
CREATE TABLE deal_stage_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  deal_id UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
  
  from_stage VARCHAR(100),
  to_stage VARCHAR(100) NOT NULL,
  duration_days INTEGER,
  
  changed_by UUID REFERENCES users(id) ON DELETE SET NULL,
  notes TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_deal_stage_history_deal ON deal_stage_history(deal_id);
CREATE INDEX idx_deal_stage_history_created_at ON deal_stage_history(created_at DESC);
```

---

## 4. MEETINGS & CALENDAR

### `meetings`
All scheduled meetings/calls.

```sql
CREATE TABLE meetings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Basic Info
  title VARCHAR(255) NOT NULL,
  description TEXT,
  meeting_type VARCHAR(100), -- 'discovery', 'demo', 'follow_up', 'negotiation', 'closing', 'internal'
  
  -- Timing
  scheduled_start_time TIMESTAMPTZ NOT NULL,
  scheduled_end_time TIMESTAMPTZ NOT NULL,
  actual_start_time TIMESTAMPTZ,
  actual_end_time TIMESTAMPTZ,
  duration_minutes INTEGER,
  timezone VARCHAR(100),
  
  -- Location/Platform
  location TEXT,
  meeting_platform VARCHAR(50), -- 'zoom', 'google_meet', 'teams', 'phone', 'in_person'
  meeting_url TEXT,
  dial_in_number VARCHAR(50),
  
  -- Relationships
  account_id UUID REFERENCES accounts(id) ON DELETE SET NULL,
  deal_id UUID REFERENCES deals(id) ON DELETE SET NULL,
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Recording & Analysis
  recording_url TEXT,
  transcript_id UUID REFERENCES transcripts(id) ON DELETE SET NULL,
  has_recording BOOLEAN DEFAULT FALSE,
  has_transcript BOOLEAN DEFAULT FALSE,
  
  -- AI Analysis
  ai_score INTEGER CHECK (ai_score >= 0 AND ai_score <= 100),
  sentiment VARCHAR(50), -- 'very_positive', 'positive', 'neutral', 'negative', 'very_negative'
  engagement_score INTEGER CHECK (engagement_score >= 0 AND engagement_score <= 100),
  talk_listen_ratio DECIMAL(5,2), -- Rep talk percentage (e.g., 42.5 means rep talked 42.5%)
  questions_asked INTEGER,
  longest_monologue_seconds INTEGER,
  
  -- Key Insights
  key_topics JSONB DEFAULT '[]',
  action_items JSONB DEFAULT '[]',
  pain_points JSONB DEFAULT '[]',
  buying_signals JSONB DEFAULT '[]',
  objections JSONB DEFAULT '[]',
  competitors_mentioned JSONB DEFAULT '[]',
  next_steps TEXT,
  
  -- Status
  status VARCHAR(50) DEFAULT 'scheduled', -- 'scheduled', 'completed', 'cancelled', 'no_show'
  outcome VARCHAR(100), -- 'positive', 'neutral', 'negative', 'unclear'
  cancellation_reason TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_meetings_organization ON meetings(organization_id);
CREATE INDEX idx_meetings_owner ON meetings(owner_id);
CREATE INDEX idx_meetings_account ON meetings(account_id);
CREATE INDEX idx_meetings_deal ON meetings(deal_id);
CREATE INDEX idx_meetings_scheduled_start ON meetings(scheduled_start_time);
CREATE INDEX idx_meetings_status ON meetings(status);
CREATE INDEX idx_meetings_has_recording ON meetings(has_recording);
```

**RLS Policies:**
```sql
ALTER TABLE meetings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view org meetings"
  ON meetings FOR SELECT
  USING (organization_id IN (
    SELECT organization_id FROM users WHERE id = auth.uid()
  ));

CREATE POLICY "Users can manage their meetings"
  ON meetings FOR ALL
  USING (
    owner_id = auth.uid() OR
    organization_id IN (
      SELECT organization_id FROM users 
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );
```

---

### `meeting_participants`
People attending meetings.

```sql
CREATE TABLE meeting_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  meeting_id UUID NOT NULL REFERENCES meetings(id) ON DELETE CASCADE,
  
  -- Can be internal user or external contact
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  contact_id UUID REFERENCES contacts(id) ON DELETE SET NULL,
  
  -- Participant Info
  email VARCHAR(255),
  name VARCHAR(255),
  participant_type VARCHAR(50), -- 'organizer', 'required', 'optional', 'external'
  
  -- Attendance
  attendance_status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'accepted', 'declined', 'tentative', 'attended', 'no_show'
  join_time TIMESTAMPTZ,
  leave_time TIMESTAMPTZ,
  
  -- Engagement (for recorded calls)
  talk_time_seconds INTEGER,
  talk_time_percentage DECIMAL(5,2),
  questions_asked INTEGER,
  engagement_score INTEGER,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  CHECK (user_id IS NOT NULL OR contact_id IS NOT NULL)
);

CREATE INDEX idx_meeting_participants_meeting ON meeting_participants(meeting_id);
CREATE INDEX idx_meeting_participants_user ON meeting_participants(user_id);
CREATE INDEX idx_meeting_participants_contact ON meeting_participants(contact_id);
```

---

### `transcripts`
Call/meeting transcripts.

```sql
CREATE TABLE transcripts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  meeting_id UUID NOT NULL REFERENCES meetings(id) ON DELETE CASCADE,
  
  -- Transcript Data
  full_transcript TEXT,
  transcript_json JSONB, -- Structured transcript with timestamps, speakers, etc.
  
  -- Processing
  processing_status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'processing', 'completed', 'failed'
  language VARCHAR(10) DEFAULT 'en',
  confidence_score DECIMAL(5,2),
  
  -- Summary
  ai_summary TEXT,
  executive_summary TEXT,
  
  -- Processing Metadata
  processed_at TIMESTAMPTZ,
  processing_duration_seconds INTEGER,
  word_count INTEGER,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_transcripts_organization ON transcripts(organization_id);
CREATE INDEX idx_transcripts_meeting ON transcripts(meeting_id);
CREATE INDEX idx_transcripts_status ON transcripts(processing_status);
```

**RLS Policies:**
```sql
ALTER TABLE transcripts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view org transcripts"
  ON transcripts FOR SELECT
  USING (organization_id IN (
    SELECT organization_id FROM users WHERE id = auth.uid()
  ));
```

---

### `transcript_moments`
Key moments/snippets from transcripts.

```sql
CREATE TABLE transcript_moments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  transcript_id UUID NOT NULL REFERENCES transcripts(id) ON DELETE CASCADE,
  meeting_id UUID NOT NULL REFERENCES meetings(id) ON DELETE CASCADE,
  
  -- Moment Details
  moment_type VARCHAR(100), -- 'objection', 'buying_signal', 'pain_point', 'next_step', 'competitor_mention', 'pricing_discussion', 'question'
  title VARCHAR(255),
  content TEXT NOT NULL,
  
  -- Timing
  start_time_seconds INTEGER,
  end_time_seconds INTEGER,
  
  -- Context
  speaker_name VARCHAR(255),
  speaker_type VARCHAR(50), -- 'rep', 'prospect', 'unknown'
  
  -- AI Classification
  sentiment VARCHAR(50),
  importance_score INTEGER CHECK (importance_score >= 0 AND importance_score <= 100),
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_transcript_moments_transcript ON transcript_moments(transcript_id);
CREATE INDEX idx_transcript_moments_meeting ON transcript_moments(meeting_id);
CREATE INDEX idx_transcript_moments_type ON transcript_moments(moment_type);
```

---

## 5. ACTIVITIES & TASKS

### `activities`
All sales activities (calls, emails, tasks, notes).

```sql
CREATE TABLE activities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Activity Type
  activity_type VARCHAR(100) NOT NULL, -- 'call', 'email', 'meeting', 'note', 'task', 'linkedin_message', 'demo'
  
  -- Basic Info
  title VARCHAR(255),
  description TEXT,
  
  -- Relationships
  account_id UUID REFERENCES accounts(id) ON DELETE CASCADE,
  deal_id UUID REFERENCES deals(id) ON DELETE SET NULL,
  contact_id UUID REFERENCES contacts(id) ON DELETE SET NULL,
  meeting_id UUID REFERENCES meetings(id) ON DELETE SET NULL,
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Timing
  due_date TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  activity_date TIMESTAMPTZ DEFAULT NOW(),
  
  -- Status
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'completed', 'cancelled', 'overdue'
  priority VARCHAR(50), -- 'high', 'medium', 'low'
  
  -- Email Specific
  email_subject VARCHAR(500),
  email_body TEXT,
  email_sent_at TIMESTAMPTZ,
  email_opened_at TIMESTAMPTZ,
  email_clicked_at TIMESTAMPTZ,
  email_replied_at TIMESTAMPTZ,
  
  -- Call Specific
  call_duration_seconds INTEGER,
  call_outcome VARCHAR(100),
  call_recording_url TEXT,
  
  -- AI Insights
  ai_summary TEXT,
  ai_sentiment VARCHAR(50),
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_activities_organization ON activities(organization_id);
CREATE INDEX idx_activities_owner ON activities(owner_id);
CREATE INDEX idx_activities_account ON activities(account_id);
CREATE INDEX idx_activities_deal ON activities(deal_id);
CREATE INDEX idx_activities_contact ON activities(contact_id);
CREATE INDEX idx_activities_type ON activities(activity_type);
CREATE INDEX idx_activities_status ON activities(status);
CREATE INDEX idx_activities_due_date ON activities(due_date);
CREATE INDEX idx_activities_activity_date ON activities(activity_date DESC);
```

**RLS Policies:**
```sql
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view org activities"
  ON activities FOR SELECT
  USING (organization_id IN (
    SELECT organization_id FROM users WHERE id = auth.uid()
  ));

CREATE POLICY "Users can manage their activities"
  ON activities FOR ALL
  USING (
    owner_id = auth.uid() OR
    organization_id IN (
      SELECT organization_id FROM users 
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );
```

---

### `tasks`
Dedicated tasks table for better task management.

```sql
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Basic Info
  title VARCHAR(255) NOT NULL,
  description TEXT,
  
  -- Relationships
  account_id UUID REFERENCES accounts(id) ON DELETE CASCADE,
  deal_id UUID REFERENCES deals(id) ON DELETE SET NULL,
  contact_id UUID REFERENCES contacts(id) ON DELETE SET NULL,
  assigned_to UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_by UUID REFERENCES users(id) ON DELETE SET NULL,
  
  -- Task Details
  priority VARCHAR(50), -- 'high', 'medium', 'low'
  status VARCHAR(50) DEFAULT 'todo', -- 'todo', 'in_progress', 'completed', 'cancelled'
  
  -- Timing
  due_date TIMESTAMPTZ,
  due_time VARCHAR(20), -- e.g., "5:00 PM", "EOD"
  completed_at TIMESTAMPTZ,
  
  -- AI Generated
  is_ai_generated BOOLEAN DEFAULT FALSE,
  ai_reasoning TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_tasks_organization ON tasks(organization_id);
CREATE INDEX idx_tasks_assigned_to ON tasks(assigned_to);
CREATE INDEX idx_tasks_account ON tasks(account_id);
CREATE INDEX idx_tasks_deal ON tasks(deal_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_due_date ON tasks(due_date);
CREATE INDEX idx_tasks_priority ON tasks(priority);
```

---

## 6. AI & COACHING

### `ai_recommendations`
AI-generated action recommendations.

```sql
CREATE TABLE ai_recommendations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Target
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  deal_id UUID REFERENCES deals(id) ON DELETE CASCADE,
  account_id UUID REFERENCES accounts(id) ON DELETE CASCADE,
  meeting_id UUID REFERENCES meetings(id) ON DELETE SET NULL,
  
  -- Recommendation Details
  recommendation_type VARCHAR(100), -- 'follow_up', 'multi_thread', 'send_content', 'schedule_meeting', 'address_objection'
  priority VARCHAR(50), -- 'urgent', 'high', 'medium', 'low'
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  
  -- AI Context
  ai_reasoning TEXT,
  ai_confidence_score INTEGER CHECK (ai_confidence_score >= 0 AND ai_confidence_score <= 100),
  signals_detected JSONB DEFAULT '[]',
  
  -- Actionable Items
  suggested_actions JSONB DEFAULT '[]',
  timeframe VARCHAR(100), -- 'Within 2 hours', 'Today', 'This week'
  
  -- Status
  status VARCHAR(50) DEFAULT 'active', -- 'active', 'completed', 'dismissed', 'snoozed'
  completed_at TIMESTAMPTZ,
  dismissed_at TIMESTAMPTZ,
  dismissed_reason TEXT,
  
  -- Expiry
  expires_at TIMESTAMPTZ,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_ai_recommendations_user ON ai_recommendations(user_id);
CREATE INDEX idx_ai_recommendations_deal ON ai_recommendations(deal_id);
CREATE INDEX idx_ai_recommendations_account ON ai_recommendations(account_id);
CREATE INDEX idx_ai_recommendations_status ON ai_recommendations(status);
CREATE INDEX idx_ai_recommendations_priority ON ai_recommendations(priority);
CREATE INDEX idx_ai_recommendations_created_at ON ai_recommendations(created_at DESC);
```

**RLS Policies:**
```sql
ALTER TABLE ai_recommendations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their recommendations"
  ON ai_recommendations FOR SELECT
  USING (
    user_id = auth.uid() OR
    user_id IN (
      SELECT id FROM users 
      WHERE manager_id = auth.uid()
    ) OR
    organization_id IN (
      SELECT organization_id FROM users 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Users can update their recommendations"
  ON ai_recommendations FOR UPDATE
  USING (user_id = auth.uid());
```

---

### `coaching_sessions`
Manager-rep coaching sessions.

```sql
CREATE TABLE coaching_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Participants
  manager_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rep_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Session Details
  title VARCHAR(255),
  session_type VARCHAR(100), -- '1-on-1', 'deal_review', 'skill_coaching', 'performance_review'
  
  -- Timing
  scheduled_date TIMESTAMPTZ,
  actual_date TIMESTAMPTZ,
  duration_minutes INTEGER,
  
  -- Content
  agenda TEXT,
  notes TEXT,
  action_items JSONB DEFAULT '[]',
  
  -- Focus Areas
  focus_areas JSONB DEFAULT '[]', -- e.g., ['discovery', 'objection_handling', 'closing']
  skills_reviewed JSONB DEFAULT '[]',
  
  -- Metrics Review
  deals_reviewed JSONB DEFAULT '[]', -- Array of deal IDs
  calls_reviewed JSONB DEFAULT '[]', -- Array of meeting IDs
  
  -- AI Insights
  ai_insights TEXT,
  improvement_areas JSONB DEFAULT '[]',
  strengths JSONB DEFAULT '[]',
  
  -- Status
  status VARCHAR(50) DEFAULT 'scheduled', -- 'scheduled', 'completed', 'cancelled'
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_coaching_sessions_manager ON coaching_sessions(manager_id);
CREATE INDEX idx_coaching_sessions_rep ON coaching_sessions(rep_id);
CREATE INDEX idx_coaching_sessions_scheduled_date ON coaching_sessions(scheduled_date);
CREATE INDEX idx_coaching_sessions_status ON coaching_sessions(status);
```

**RLS Policies:**
```sql
ALTER TABLE coaching_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Managers and reps can view their sessions"
  ON coaching_sessions FOR SELECT
  USING (
    manager_id = auth.uid() OR 
    rep_id = auth.uid() OR
    organization_id IN (
      SELECT organization_id FROM users 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
```

---

### `coaching_insights`
Ongoing coaching insights for reps.

```sql
CREATE TABLE coaching_insights (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Insight Details
  insight_category VARCHAR(100), -- 'discovery', 'objection_handling', 'closing', 'talk_time', 'questions'
  insight_type VARCHAR(50), -- 'strength', 'improvement_area', 'tip'
  
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  
  -- Metrics
  metric_name VARCHAR(100),
  current_value DECIMAL(10,2),
  target_value DECIMAL(10,2),
  trend VARCHAR(20), -- 'improving', 'declining', 'stable'
  change_percentage DECIMAL(5,2),
  
  -- Data Source
  based_on_meetings INTEGER, -- Number of meetings analyzed
  date_range_start DATE,
  date_range_end DATE,
  
  -- AI Generated
  ai_generated BOOLEAN DEFAULT TRUE,
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_coaching_insights_user ON coaching_insights(user_id);
CREATE INDEX idx_coaching_insights_category ON coaching_insights(insight_category);
CREATE INDEX idx_coaching_insights_created_at ON coaching_insights(created_at DESC);
```

---

## 7. PERFORMANCE & ANALYTICS

### `user_performance_metrics`
Daily/weekly/monthly performance snapshots.

```sql
CREATE TABLE user_performance_metrics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Period
  period_type VARCHAR(20) NOT NULL, -- 'day', 'week', 'month', 'quarter', 'year'
  period_start_date DATE NOT NULL,
  period_end_date DATE NOT NULL,
  
  -- Quota & Revenue
  quota_target DECIMAL(12,2),
  revenue_closed DECIMAL(12,2) DEFAULT 0,
  quota_attainment_percentage DECIMAL(5,2),
  pipeline_value DECIMAL(12,2) DEFAULT 0,
  
  -- Deal Metrics
  deals_created INTEGER DEFAULT 0,
  deals_won INTEGER DEFAULT 0,
  deals_lost INTEGER DEFAULT 0,
  deals_active INTEGER DEFAULT 0,
  win_rate DECIMAL(5,2),
  average_deal_size DECIMAL(12,2),
  average_sales_cycle_days INTEGER,
  
  -- Activity Metrics
  calls_made INTEGER DEFAULT 0,
  calls_answered INTEGER DEFAULT 0,
  calls_not_answered INTEGER DEFAULT 0,
  call_answer_rate DECIMAL(5,2),
  emails_sent INTEGER DEFAULT 0,
  meetings_held INTEGER DEFAULT 0,
  meetings_scheduled INTEGER DEFAULT 0,
  
  -- Talk Time
  total_talk_time_seconds INTEGER DEFAULT 0,
  total_talk_time_hours DECIMAL(6,2),
  
  -- Conversation Quality
  average_talk_listen_ratio DECIMAL(5,2),
  average_questions_per_call DECIMAL(5,2),
  average_engagement_score DECIMAL(5,2),
  average_ai_call_score DECIMAL(5,2),
  
  -- Velocity
  deals_advanced INTEGER DEFAULT 0,
  average_time_in_stage_days DECIMAL(5,2),
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(user_id, period_type, period_start_date)
);

CREATE INDEX idx_user_performance_user ON user_performance_metrics(user_id);
CREATE INDEX idx_user_performance_period ON user_performance_metrics(period_type, period_start_date DESC);
CREATE INDEX idx_user_performance_organization ON user_performance_metrics(organization_id);
```

**RLS Policies:**
```sql
ALTER TABLE user_performance_metrics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own metrics"
  ON user_performance_metrics FOR SELECT
  USING (
    user_id = auth.uid() OR
    user_id IN (
      SELECT id FROM users WHERE manager_id = auth.uid()
    ) OR
    organization_id IN (
      SELECT organization_id FROM users 
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );
```

---

### `team_performance_metrics`
Team-level performance aggregations.

```sql
CREATE TABLE team_performance_metrics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
  manager_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Period
  period_type VARCHAR(20) NOT NULL,
  period_start_date DATE NOT NULL,
  period_end_date DATE NOT NULL,
  
  -- Team Size
  team_size INTEGER,
  active_reps INTEGER,
  
  -- Quota & Revenue
  team_quota_target DECIMAL(12,2),
  team_revenue_closed DECIMAL(12,2) DEFAULT 0,
  team_quota_attainment DECIMAL(5,2),
  team_pipeline_value DECIMAL(12,2) DEFAULT 0,
  
  -- Aggregated Deal Metrics
  total_deals_won INTEGER DEFAULT 0,
  total_deals_lost INTEGER DEFAULT 0,
  team_win_rate DECIMAL(5,2),
  average_deal_size DECIMAL(12,2),
  average_sales_cycle_days INTEGER,
  
  -- Aggregated Activity
  total_calls_made INTEGER DEFAULT 0,
  total_calls_answered INTEGER DEFAULT 0,
  team_call_answer_rate DECIMAL(5,2),
  total_meetings_held INTEGER DEFAULT 0,
  
  -- Quality Metrics
  average_talk_listen_ratio DECIMAL(5,2),
  average_questions_per_call DECIMAL(5,2),
  average_engagement_score DECIMAL(5,2),
  
  -- Coaching
  coaching_sessions_held INTEGER DEFAULT 0,
  coaching_impact_score DECIMAL(5,2),
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(organization_id, department_id, manager_id, period_type, period_start_date)
);

CREATE INDEX idx_team_performance_org ON team_performance_metrics(organization_id);
CREATE INDEX idx_team_performance_dept ON team_performance_metrics(department_id);
CREATE INDEX idx_team_performance_manager ON team_performance_metrics(manager_id);
CREATE INDEX idx_team_performance_period ON team_performance_metrics(period_type, period_start_date DESC);
```

---

### `forecast_snapshots`
Historical forecast accuracy tracking.

```sql
CREATE TABLE forecast_snapshots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
  
  -- Forecast Period
  forecast_period VARCHAR(20), -- 'quarter', 'month'
  forecast_period_start DATE NOT NULL,
  forecast_period_end DATE NOT NULL,
  
  -- Snapshot Date (when forecast was made)
  snapshot_date DATE NOT NULL,
  
  -- Forecast Categories
  commit_amount DECIMAL(12,2) DEFAULT 0,
  best_case_amount DECIMAL(12,2) DEFAULT 0,
  pipeline_amount DECIMAL(12,2) DEFAULT 0,
  total_forecast DECIMAL(12,2) DEFAULT 0,
  
  -- Actual Results (filled in after period)
  actual_closed DECIMAL(12,2),
  forecast_accuracy_percentage DECIMAL(5,2),
  
  -- Deal Breakdown
  commit_deal_ids JSONB DEFAULT '[]',
  best_case_deal_ids JSONB DEFAULT '[]',
  pipeline_deal_ids JSONB DEFAULT '[]',
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_forecast_snapshots_org ON forecast_snapshots(organization_id);
CREATE INDEX idx_forecast_snapshots_user ON forecast_snapshots(user_id);
CREATE INDEX idx_forecast_snapshots_period ON forecast_snapshots(forecast_period_start, snapshot_date DESC);
```

---

## 8. PLATFORM USAGE & ANALYTICS

### `platform_usage_logs`
Track feature usage for adoption metrics.

```sql
CREATE TABLE platform_usage_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Event Details
  event_type VARCHAR(100) NOT NULL, -- 'page_view', 'feature_used', 'export', 'search', etc.
  feature_name VARCHAR(100), -- 'dashboard', 'deals', 'calls', 'coaching', etc.
  action VARCHAR(100), -- 'view', 'create', 'update', 'delete', 'export'
  
  -- Context
  page_url TEXT,
  resource_type VARCHAR(100), -- 'deal', 'meeting', 'task', etc.
  resource_id UUID,
  
  -- Metadata
  metadata JSONB DEFAULT '{}',
  
  -- Session
  session_id UUID,
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_platform_usage_org ON platform_usage_logs(organization_id);
CREATE INDEX idx_platform_usage_user ON platform_usage_logs(user_id);
CREATE INDEX idx_platform_usage_event ON platform_usage_logs(event_type);
CREATE INDEX idx_platform_usage_created_at ON platform_usage_logs(created_at DESC);
```

---

### `ai_feature_adoption`
Track AI feature usage.

```sql
CREATE TABLE ai_feature_adoption (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Feature
  feature_name VARCHAR(100) NOT NULL, -- 'ai_recommendations', 'call_analysis', 'deal_insights', etc.
  
  -- Period
  period_date DATE NOT NULL,
  
  -- Adoption Metrics
  total_users_in_org INTEGER,
  users_using_feature INTEGER,
  adoption_rate DECIMAL(5,2),
  
  -- Usage Metrics
  total_feature_uses INTEGER DEFAULT 0,
  avg_uses_per_user DECIMAL(8,2),
  
  -- Value Metrics
  value_generated DECIMAL(12,2), -- Revenue attributed to this feature
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(organization_id, feature_name, period_date)
);

CREATE INDEX idx_ai_feature_adoption_org ON ai_feature_adoption(organization_id);
CREATE INDEX idx_ai_feature_adoption_period ON ai_feature_adoption(period_date DESC);
```

---

## 9. INTEGRATIONS & EXTERNAL DATA

### `integrations`
Connected third-party integrations.

```sql
CREATE TABLE integrations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Integration Details
  integration_type VARCHAR(100) NOT NULL, -- 'calendar', 'crm', 'email', 'video_conferencing'
  provider VARCHAR(100) NOT NULL, -- 'google', 'outlook', 'salesforce', 'hubspot', 'zoom', etc.
  
  -- Connection
  is_active BOOLEAN DEFAULT TRUE,
  connected_by UUID REFERENCES users(id) ON DELETE SET NULL,
  
  -- Auth
  access_token_encrypted TEXT,
  refresh_token_encrypted TEXT,
  token_expires_at TIMESTAMPTZ,
  
  -- Sync Status
  last_sync_at TIMESTAMPTZ,
  sync_status VARCHAR(50), -- 'active', 'error', 'paused'
  sync_error TEXT,
  
  -- Configuration
  config JSONB DEFAULT '{}',
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(organization_id, integration_type, provider)
);

CREATE INDEX idx_integrations_org ON integrations(organization_id);
CREATE INDEX idx_integrations_type ON integrations(integration_type);
```

---

### `calendar_sync_events`
Synced calendar events (not user-created meetings).

```sql
CREATE TABLE calendar_sync_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- External IDs
  external_event_id VARCHAR(500) UNIQUE,
  external_calendar_id VARCHAR(500),
  integration_id UUID REFERENCES integrations(id) ON DELETE CASCADE,
  
  -- Event Data
  title VARCHAR(500),
  description TEXT,
  start_time TIMESTAMPTZ,
  end_time TIMESTAMPTZ,
  timezone VARCHAR(100),
  location TEXT,
  meeting_url TEXT,
  
  -- Linked Meeting (if converted)
  meeting_id UUID REFERENCES meetings(id) ON DELETE SET NULL,
  
  -- Sync
  last_synced_at TIMESTAMPTZ DEFAULT NOW(),
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_calendar_sync_user ON calendar_sync_events(user_id);
CREATE INDEX idx_calendar_sync_external_id ON calendar_sync_events(external_event_id);
CREATE INDEX idx_calendar_sync_start_time ON calendar_sync_events(start_time);
```

---

## 10. NOTIFICATIONS & ALERTS

### `notifications`
In-app notifications.

```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Notification Details
  notification_type VARCHAR(100), -- 'deal_at_risk', 'task_due', 'meeting_reminder', 'ai_recommendation', etc.
  priority VARCHAR(50), -- 'high', 'medium', 'low'
  
  title VARCHAR(255) NOT NULL,
  message TEXT,
  
  -- Links
  action_url TEXT,
  resource_type VARCHAR(100),
  resource_id UUID,
  
  -- Status
  is_read BOOLEAN DEFAULT FALSE,
  read_at TIMESTAMPTZ,
  
  -- Metadata
  metadata JSONB DEFAULT '{}',
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);
```

**RLS Policies:**
```sql
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their notifications"
  ON notifications FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can update their notifications"
  ON notifications FOR UPDATE
  USING (user_id = auth.uid());
```

---

## 11. HELPER FUNCTIONS

### Update `updated_at` timestamp automatically

```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables with updated_at
CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON organizations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_accounts_updated_at BEFORE UPDATE ON accounts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contacts_updated_at BEFORE UPDATE ON contacts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_deals_updated_at BEFORE UPDATE ON deals
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_meetings_updated_at BEFORE UPDATE ON meetings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_activities_updated_at BEFORE UPDATE ON activities
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_tasks_updated_at BEFORE UPDATE ON tasks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
-- Add for other tables as needed
```

---

### Calculate deal stage duration

```sql
CREATE OR REPLACE FUNCTION calculate_deal_stage_duration()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.stage != OLD.stage THEN
    NEW.days_in_stage = 0;
    NEW.stage_changed_at = NOW();
    
    -- Insert into stage history
    INSERT INTO deal_stage_history (deal_id, from_stage, to_stage, duration_days, changed_by)
    VALUES (
      NEW.id,
      OLD.stage,
      NEW.stage,
      EXTRACT(DAY FROM (NOW() - OLD.stage_changed_at)),
      auth.uid()
    );
  ELSE
    NEW.days_in_stage = EXTRACT(DAY FROM (NOW() - NEW.stage_changed_at));
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_deal_stage_duration BEFORE UPDATE ON deals
  FOR EACH ROW EXECUTE FUNCTION calculate_deal_stage_duration();
```

---

### Auto-calculate SPICED score

```sql
CREATE OR REPLACE FUNCTION calculate_spiced_score()
RETURNS TRIGGER AS $$
DECLARE
  score INTEGER := 0;
BEGIN
  IF NEW.spiced_situation THEN score := score + 16; END IF;
  IF NEW.spiced_pain THEN score := score + 17; END IF;
  IF NEW.spiced_impact THEN score := score + 17; END IF;
  IF NEW.spiced_critical_event THEN score := score + 17; END IF;
  IF NEW.spiced_decision_process THEN score := score + 17; END IF;
  IF NEW.spiced_decision_criteria THEN score := score + 16; END IF;
  
  NEW.spiced_score := score;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_deal_spiced_score BEFORE INSERT OR UPDATE ON deals
  FOR EACH ROW EXECUTE FUNCTION calculate_spiced_score();
```

---

## 12. VIEWS FOR COMMON QUERIES

### Active deals pipeline view

```sql
CREATE VIEW v_active_deals_pipeline AS
SELECT 
  d.id,
  d.organization_id,
  d.name as deal_name,
  d.amount,
  d.stage,
  d.probability,
  d.expected_close_date,
  d.days_in_stage,
  d.owner_id,
  u.full_name as owner_name,
  u.email as owner_email,
  a.name as account_name,
  a.id as account_id,
  d.ai_deal_score,
  d.risk_level,
  d.spiced_score,
  d.created_at,
  d.updated_at
FROM deals d
LEFT JOIN users u ON d.owner_id = u.id
LEFT JOIN accounts a ON d.account_id = a.id
WHERE d.is_active = TRUE
  AND d.stage NOT IN ('closed_won', 'closed_lost');
```

---

### User performance dashboard view

```sql
CREATE VIEW v_user_performance_current_quarter AS
SELECT 
  u.id as user_id,
  u.full_name,
  u.email,
  u.role,
  u.quota_target,
  COALESCE(SUM(CASE WHEN d.stage = 'closed_won' THEN d.amount ELSE 0 END), 0) as revenue_closed,
  ROUND(
    (COALESCE(SUM(CASE WHEN d.stage = 'closed_won' THEN d.amount ELSE 0 END), 0) / NULLIF(u.quota_target, 0) * 100),
    2
  ) as quota_attainment,
  COALESCE(SUM(CASE WHEN d.is_active = TRUE THEN d.amount ELSE 0 END), 0) as pipeline_value,
  COUNT(CASE WHEN d.stage = 'closed_won' THEN 1 END) as deals_won,
  COUNT(CASE WHEN d.stage = 'closed_lost' THEN 1 END) as deals_lost,
  ROUND(
    COUNT(CASE WHEN d.stage = 'closed_won' THEN 1 END)::DECIMAL / 
    NULLIF(COUNT(CASE WHEN d.stage IN ('closed_won', 'closed_lost') THEN 1 END), 0) * 100,
    2
  ) as win_rate
FROM users u
LEFT JOIN deals d ON u.id = d.owner_id 
  AND d.created_at >= DATE_TRUNC('quarter', CURRENT_DATE)
WHERE u.role IN ('rep', 'manager')
GROUP BY u.id, u.full_name, u.email, u.role, u.quota_target;
```

---

### Upcoming meetings view

```sql
CREATE VIEW v_upcoming_meetings AS
SELECT 
  m.id,
  m.title,
  m.meeting_type,
  m.scheduled_start_time,
  m.scheduled_end_time,
  m.duration_minutes,
  m.owner_id,
  u.full_name as owner_name,
  a.name as account_name,
  a.id as account_id,
  d.name as deal_name,
  d.id as deal_id,
  d.amount as deal_value,
  m.status,
  ARRAY_AGG(DISTINCT c.full_name) as participants
FROM meetings m
LEFT JOIN users u ON m.owner_id = u.id
LEFT JOIN accounts a ON m.account_id = a.id
LEFT JOIN deals d ON m.deal_id = d.id
LEFT JOIN meeting_participants mp ON m.id = mp.meeting_id
LEFT JOIN contacts c ON mp.contact_id = c.id
WHERE m.scheduled_start_time >= NOW()
  AND m.status = 'scheduled'
GROUP BY m.id, u.full_name, a.name, a.id, d.name, d.id, d.amount;
```

---

## 13. STORAGE BUCKETS

Create Supabase storage buckets for files:

```sql
-- Call recordings
INSERT INTO storage.buckets (id, name, public)
VALUES ('call-recordings', 'call-recordings', false);

-- Call transcripts
INSERT INTO storage.buckets (id, name, public)
VALUES ('call-transcripts', 'call-transcripts', false);

-- User avatars
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true);

-- Organization logos
INSERT INTO storage.buckets (id, name, public)
VALUES ('org-logos', 'org-logos', true);

-- Account logos
INSERT INTO storage.buckets (id, name, public)
VALUES ('account-logos', 'account-logos', true);

-- Document attachments
INSERT INTO storage.buckets (id, name, public)
VALUES ('documents', 'documents', false);
```

**Storage RLS Policies:**

```sql
-- Call recordings - only accessible by org members
CREATE POLICY "Org members can view call recordings"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'call-recordings' AND
  auth.uid() IN (
    SELECT id FROM users WHERE organization_id IN (
      SELECT organization_id FROM users WHERE id = auth.uid()
    )
  )
);

-- Avatars - publicly readable
CREATE POLICY "Avatars are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'avatars');

-- Users can upload their own avatar
CREATE POLICY "Users can upload own avatar"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'avatars' AND
  (storage.foldername(name))[1] = auth.uid()::text
);
```

---

## 14. REAL-TIME SUBSCRIPTIONS

Enable real-time for key tables:

```sql
-- Enable real-time for notifications
ALTER PUBLICATION supabase_realtime ADD TABLE notifications;

-- Enable real-time for AI recommendations
ALTER PUBLICATION supabase_realtime ADD TABLE ai_recommendations;

-- Enable real-time for tasks
ALTER PUBLICATION supabase_realtime ADD TABLE tasks;

-- Enable real-time for activities
ALTER PUBLICATION supabase_realtime ADD TABLE activities;

-- Enable real-time for meetings
ALTER PUBLICATION supabase_realtime ADD TABLE meetings;
```

---

## 15. PERFORMANCE OPTIMIZATION

### Materialized views for heavy aggregations

```sql
CREATE MATERIALIZED VIEW mv_organization_analytics AS
SELECT 
  o.id as organization_id,
  o.name as organization_name,
  COUNT(DISTINCT u.id) as total_users,
  COUNT(DISTINCT CASE WHEN u.role = 'rep' THEN u.id END) as total_reps,
  COUNT(DISTINCT CASE WHEN u.role = 'manager' THEN u.id END) as total_managers,
  COUNT(DISTINCT a.id) as total_accounts,
  COUNT(DISTINCT d.id) as total_deals,
  COUNT(DISTINCT m.id) as total_meetings,
  COALESCE(SUM(CASE WHEN d.stage = 'closed_won' AND d.actual_close_date >= DATE_TRUNC('quarter', CURRENT_DATE) THEN d.amount ELSE 0 END), 0) as current_quarter_revenue,
  COALESCE(SUM(CASE WHEN d.is_active = TRUE THEN d.amount ELSE 0 END), 0) as total_pipeline
FROM organizations o
LEFT JOIN users u ON o.id = u.organization_id AND u.is_active = TRUE
LEFT JOIN accounts a ON o.id = a.organization_id
LEFT JOIN deals d ON o.id = d.organization_id
LEFT JOIN meetings m ON o.id = m.organization_id
GROUP BY o.id, o.name;

CREATE UNIQUE INDEX idx_mv_org_analytics_org_id ON mv_organization_analytics(organization_id);

-- Refresh function
CREATE OR REPLACE FUNCTION refresh_organization_analytics()
RETURNS void AS $$
BEGIN
  REFRESH MATERIALIZED VIEW CONCURRENTLY mv_organization_analytics;
END;
$$ LANGUAGE plpgsql;

-- Schedule refresh (use pg_cron extension)
SELECT cron.schedule('refresh-org-analytics', '0 * * * *', 'SELECT refresh_organization_analytics()');
```

---

## 16. AUDIT LOGGING

```sql
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  
  -- Action
  table_name VARCHAR(100) NOT NULL,
  record_id UUID,
  action VARCHAR(50) NOT NULL, -- 'INSERT', 'UPDATE', 'DELETE'
  
  -- Changes
  old_values JSONB,
  new_values JSONB,
  changed_fields TEXT[],
  
  -- Context
  ip_address INET,
  user_agent TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_audit_logs_org ON audit_logs(organization_id);
CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_table ON audit_logs(table_name);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at DESC);
```

---

## 17. EDGE FUNCTIONS

Key Supabase Edge Functions needed:

1. **`process-call-recording`** - Process uploaded call recordings
2. **`generate-transcript`** - Generate transcripts from audio
3. **`analyze-call`** - AI analysis of calls for insights
4. **`generate-ai-recommendations`** - Generate daily AI recommendations
5. **`calculate-daily-metrics`** - Calculate performance metrics
6. **`send-notifications`** - Send email/slack notifications
7. **`sync-calendar`** - Sync calendar events
8. **`forecast-update`** - Update forecast snapshots
9. **`deal-scoring`** - Calculate AI deal scores
10. **`coaching-insights`** - Generate coaching insights

---

## 18. MIGRATION ORDER

When setting up the database, create tables in this order to respect dependencies:

1. `organizations`
2. `departments`
3. `users`
4. `accounts`
5. `contacts`
6. `deals`
7. `deal_stakeholders`
8. `deal_stage_history`
9. `meetings`
10. `meeting_participants`
11. `transcripts`
12. `transcript_moments`
13. `activities`
14. `tasks`
15. `ai_recommendations`
16. `coaching_sessions`
17. `coaching_insights`
18. `user_performance_metrics`
19. `team_performance_metrics`
20. `forecast_snapshots`
21. `platform_usage_logs`
22. `ai_feature_adoption`
23. `integrations`
24. `calendar_sync_events`
25. `notifications`
26. `audit_logs`

---

## Summary

This architecture provides:

- ✅ **Multi-tenant support** with organization-based isolation
- ✅ **Comprehensive RLS policies** for data security
- ✅ **Optimized indexes** for query performance
- ✅ **Automated triggers** for common calculations
- ✅ **Materialized views** for analytics
- ✅ **Real-time subscriptions** for live updates
- ✅ **Audit logging** for compliance
- ✅ **Storage buckets** for file management
- ✅ **Edge function hooks** for AI processing

Total Tables: **27 core tables** + helper tables for features as needed.
