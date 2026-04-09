# Frontend-Backend Data Mapping & Gaps Analysis

## ⚠️ Critical Issues Found

After analyzing the frontend components and backend schema, there are several **gaps and mismatches** that need to be addressed for the frontend to work correctly with the backend.

---

## 1. REP DASHBOARD DATA MAPPING

### Current Frontend Display vs Backend Tables

| Frontend Metric | Current Mock Value | Backend Source | Status | Notes |
|----------------|-------------------|----------------|--------|-------|
| **Quota Attainment** | 92%, $460K/$500K | `user_performance_metrics.quota_attainment_percentage`, `revenue_closed`, `quota_target` | ✅ EXISTS | Need to filter by current period |
| **Pipeline Value** | $1.2M, 8 active deals | `user_performance_metrics.pipeline_value`, `deals_active` | ✅ EXISTS | Aggregated from deals table |
| **Early Stage Pipeline** | $485K | `deals` WHERE `owner_id` = user AND `stage` IN ('prospecting', 'qualification', 'discovery') | ❌ MISSING | Need custom query/view |
| **Late Stage Pipeline** | $715K | `deals` WHERE `owner_id` = user AND `stage` IN ('proposal', 'negotiation') | ❌ MISSING | Need custom query/view |
| **Win Rate** | 68% (17 won, 8 lost, 25 total) | `user_performance_metrics.win_rate`, `deals_won`, `deals_lost` | ⚠️ PARTIAL | Need to add total_deals_closed field |
| **Meetings Booked** | 12 of 15 (80%) | `user_performance_metrics.meetings_scheduled` | ⚠️ PARTIAL | Missing weekly_target field |
| **AI Performance Score** | 8.4/10 | `user_performance_metrics.average_ai_call_score` | ✅ EXISTS | - |
| **Calls This Week** | 18 (32 answered, 56%) | `user_performance_metrics.calls_made`, `calls_answered` | ⚠️ PARTIAL | Need weekly period filtering |
| **Avg Deal Size** | $85K | `user_performance_metrics.average_deal_size` | ✅ EXISTS | - |
| **Sales Velocity** | 28 days | `user_performance_metrics.average_sales_cycle_days` | ✅ EXISTS | - |

### Missing Fields Needed for Rep Dashboard

```sql
ALTER TABLE user_performance_metrics ADD COLUMN IF NOT EXISTS total_deals_closed INTEGER DEFAULT 0;
ALTER TABLE user_performance_metrics ADD COLUMN IF NOT EXISTS pipeline_early_stage DECIMAL(12,2) DEFAULT 0;
ALTER TABLE user_performance_metrics ADD COLUMN IF NOT EXISTS pipeline_late_stage DECIMAL(12,2) DEFAULT 0;

ALTER TABLE users ADD COLUMN IF NOT EXISTS weekly_meetings_target INTEGER DEFAULT 15;
```

---

## 2. MANAGER DASHBOARD DATA MAPPING

### Current Frontend Display vs Backend Tables

| Frontend Metric | Current Mock Value | Backend Source | Status | Notes |
|----------------|-------------------|----------------|--------|-------|
| **Team Quota** | 84%, $5.9M/$7.0M | `team_performance_metrics.team_quota_attainment`, `team_revenue_closed`, `team_quota_target` | ✅ EXISTS | - |
| **Team Pipeline** | $4.2M, 41 active deals | `team_performance_metrics.team_pipeline_value` | ⚠️ PARTIAL | Missing active_deals count |
| **Early Stage** | $1.8M | Custom aggregation from deals | ❌ MISSING | Need view/query |
| **Late Stage** | $2.4M | Custom aggregation from deals | ❌ MISSING | Need view/query |
| **Forecast Accuracy** | 91% (34 accurate, 3 missed) | `forecast_snapshots.forecast_accuracy_percentage` | ⚠️ PARTIAL | Missing accurate/missed counts |
| **Team Size** | 14 active reps | `team_performance_metrics.active_reps` | ✅ EXISTS | - |
| **Top Performers** | 3 | Custom query | ❌ MISSING | Need view |
| **At Risk Deals** | 7 deals, $842K | Custom query from deals WHERE risk_level IN ('high', 'critical') | ⚠️ PARTIAL | Missing dollar amount aggregation |
| **Coaching Sessions** | 28 this week | `coaching_sessions` COUNT WHERE week | ❌ MISSING | Need period filtering |
| **Coaching Impact** | +42% | `team_performance_metrics.coaching_impact_score` | ✅ EXISTS | - |
| **Team Win Rate** | 58% (34/59) | `team_performance_metrics.team_win_rate` | ⚠️ PARTIAL | Missing won/total breakdown |
| **Avg Sales Cycle** | 32 days | `team_performance_metrics.average_sales_cycle_days` | ✅ EXISTS | - |
| **Talk-Listen Ratio** | 42:58 | `team_performance_metrics.average_talk_listen_ratio` | ✅ EXISTS | - |
| **Questions Per Call** | 16 avg | `team_performance_metrics.average_questions_per_call` | ✅ EXISTS | - |
| **Engagement Score** | 87% | `team_performance_metrics.average_engagement_score` | ✅ EXISTS | - |

### Missing Fields for Manager Dashboard

```sql
ALTER TABLE team_performance_metrics ADD COLUMN IF NOT EXISTS team_active_deals INTEGER DEFAULT 0;
ALTER TABLE team_performance_metrics ADD COLUMN IF NOT EXISTS pipeline_early_stage DECIMAL(12,2) DEFAULT 0;
ALTER TABLE team_performance_metrics ADD COLUMN IF NOT EXISTS pipeline_late_stage DECIMAL(12,2) DEFAULT 0;
ALTER TABLE team_performance_metrics ADD COLUMN IF NOT EXISTS top_performers_count INTEGER DEFAULT 0;
ALTER TABLE team_performance_metrics ADD COLUMN IF NOT EXISTS at_risk_deals_count INTEGER DEFAULT 0;
ALTER TABLE team_performance_metrics ADD COLUMN IF NOT EXISTS at_risk_deals_value DECIMAL(12,2) DEFAULT 0;
ALTER TABLE team_performance_metrics ADD COLUMN IF NOT EXISTS total_deals_closed INTEGER DEFAULT 0;

ALTER TABLE forecast_snapshots ADD COLUMN IF NOT EXISTS accurate_forecasts INTEGER DEFAULT 0;
ALTER TABLE forecast_snapshots ADD COLUMN IF NOT EXISTS missed_forecasts INTEGER DEFAULT 0;
```

---

## 3. ADMIN DASHBOARD DATA MAPPING

### Current Frontend Display vs Backend Tables

| Frontend Metric | Current Mock Value | Backend Source | Status | Notes |
|----------------|-------------------|----------------|--------|-------|
| **Total Revenue** | $14.0M (Q1 2026) | Aggregate all `team_performance_metrics.team_revenue_closed` | ⚠️ PARTIAL | Need org-level aggregation |
| **Target** | $15M (93%) | Sum of all department quotas | ❌ MISSING | Need org quota table/field |
| **Above 100% Reps** | 42 reps | Custom query | ❌ MISSING | Need view |
| **Below 80% Reps** | 8 reps | Custom query | ❌ MISSING | Need view |
| **Avg Quota Attainment** | 94% | Average of all active reps | ⚠️ PARTIAL | Need calculation |
| **Platform Adoption** | 89% (119 active, 15 inactive) | `platform_usage_logs` aggregation | ⚠️ PARTIAL | Need daily active users calc |
| **Organization Size** | 134 users, 5 departments | `users` COUNT, `departments` COUNT | ✅ EXISTS | - |
| **System Health** | 99.98% | External monitoring system | ❌ EXTERNAL | Not in database |
| **AI ROI** | $4.8M (34% of total) | Custom calculation | ❌ MISSING | Need tracking mechanism |
| **Conversation Quality** | 92% | Average of all `meetings.ai_score` | ⚠️ PARTIAL | Need aggregation |
| **Compliance Score** | 98.5% (2,847 calls) | Custom compliance tracking | ❌ MISSING | Need compliance_scores table |

### Missing Tables/Fields for Admin Dashboard

```sql
-- Organization-level targets and goals
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS quarterly_revenue_target DECIMAL(12,2);
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS current_quarter_start DATE;
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS current_quarter_end DATE;

-- AI ROI tracking
CREATE TABLE IF NOT EXISTS ai_roi_tracking (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  period_start_date DATE NOT NULL,
  period_end_date DATE NOT NULL,
  ai_attributed_revenue DECIMAL(12,2) DEFAULT 0,
  total_revenue DECIMAL(12,2) DEFAULT 0,
  attribution_percentage DECIMAL(5,2),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Compliance tracking
CREATE TABLE IF NOT EXISTS compliance_scores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  period_date DATE NOT NULL,
  total_calls_reviewed INTEGER DEFAULT 0,
  compliant_calls INTEGER DEFAULT 0,
  compliance_percentage DECIMAL(5,2),
  violations JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- System health metrics (if tracking internally)
CREATE TABLE IF NOT EXISTS system_health_metrics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  metric_date DATE NOT NULL,
  uptime_percentage DECIMAL(5,2),
  total_downtime_minutes INTEGER DEFAULT 0,
  incidents_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 4. MEETINGS/CALLS PAGE DATA MAPPING

Based on the Calls section that was previously implemented:

| Frontend Data | Backend Source | Status | Notes |
|--------------|----------------|--------|-------|
| **Meeting List** | `meetings` table | ✅ EXISTS | - |
| **Participants** | `meeting_participants` + `contacts` | ✅ EXISTS | - |
| **Recording URL** | `meetings.recording_url` | ✅ EXISTS | - |
| **Transcript** | `transcripts` table | ✅ EXISTS | - |
| **AI Score** | `meetings.ai_score` | ✅ EXISTS | - |
| **Sentiment** | `meetings.sentiment` | ✅ EXISTS | - |
| **Talk-Listen Ratio** | `meetings.talk_listen_ratio` | ✅ EXISTS | - |
| **Key Topics** | `meetings.key_topics` JSONB | ✅ EXISTS | - |
| **Action Items** | `meetings.action_items` JSONB | ✅ EXISTS | - |
| **Transcript Moments** | `transcript_moments` table | ✅ EXISTS | - |

---

## 5. DEALS PAGE DATA MAPPING

| Frontend Data | Backend Source | Status | Notes |
|--------------|----------------|--------|-------|
| **Deal List** | `deals` table | ✅ EXISTS | - |
| **Deal Value** | `deals.amount` | ✅ EXISTS | - |
| **Stage** | `deals.stage` | ✅ EXISTS | - |
| **Probability** | `deals.probability` | ✅ EXISTS | - |
| **AI Deal Score** | `deals.ai_deal_score` | ✅ EXISTS | - |
| **SPICED Framework** | `deals.spiced_*` fields | ✅ EXISTS | All 6 SPICED fields exist |
| **Risk Level** | `deals.risk_level` | ✅ EXISTS | - |
| **Stakeholders** | `deal_stakeholders` + `contacts` | ✅ EXISTS | - |
| **Stage History** | `deal_stage_history` | ✅ EXISTS | - |
| **Next Step** | `deals.next_step` | ✅ EXISTS | - |

---

## 6. AI RECOMMENDATIONS DATA MAPPING

| Frontend Data | Backend Source | Status | Notes |
|--------------|----------------|--------|-------|
| **Recommendation Title** | `ai_recommendations.title` | ✅ EXISTS | - |
| **Priority** | `ai_recommendations.priority` | ✅ EXISTS | - |
| **Insight** | `ai_recommendations.description` | ✅ EXISTS | - |
| **AI Reasoning** | `ai_recommendations.ai_reasoning` | ✅ EXISTS | - |
| **Confidence Score** | `ai_recommendations.ai_confidence_score` | ✅ EXISTS | - |
| **Timeframe** | `ai_recommendations.timeframe` | ✅ EXISTS | - |
| **Suggested Actions** | `ai_recommendations.suggested_actions` JSONB | ✅ EXISTS | - |

---

## 7. COACHING DATA MAPPING

| Frontend Data | Backend Source | Status | Notes |
|--------------|----------------|--------|-------|
| **Top Learnings** | `coaching_insights` | ✅ EXISTS | - |
| **Coaching Sessions** | `coaching_sessions` | ✅ EXISTS | - |
| **Skills Reviewed** | `coaching_sessions.skills_reviewed` JSONB | ✅ EXISTS | - |
| **Improvement Areas** | `coaching_insights` WHERE `insight_type` = 'improvement_area' | ✅ EXISTS | - |
| **Performance Trends** | `coaching_insights.trend` | ✅ EXISTS | - |

---

## 8. REQUIRED VIEWS FOR FRONTEND

Create these views to simplify frontend queries:

### View 1: Rep Dashboard Summary

```sql
CREATE OR REPLACE VIEW v_rep_dashboard_summary AS
SELECT 
  u.id as user_id,
  u.full_name,
  
  -- Quota Metrics
  m.quota_target,
  m.revenue_closed,
  m.quota_attainment_percentage,
  
  -- Pipeline
  m.pipeline_value,
  m.deals_active,
  (SELECT COALESCE(SUM(d.amount), 0) FROM deals d 
   WHERE d.owner_id = u.id AND d.is_active = TRUE 
   AND d.stage IN ('prospecting', 'qualification', 'discovery')) as pipeline_early_stage,
  (SELECT COALESCE(SUM(d.amount), 0) FROM deals d 
   WHERE d.owner_id = u.id AND d.is_active = TRUE 
   AND d.stage IN ('proposal', 'negotiation')) as pipeline_late_stage,
  
  -- Win Rate
  m.win_rate,
  m.deals_won,
  m.deals_lost,
  (m.deals_won + m.deals_lost) as total_deals_closed,
  
  -- Activity
  m.meetings_scheduled,
  u.weekly_meetings_target,
  m.calls_made,
  m.calls_answered,
  m.call_answer_rate,
  
  -- Performance
  m.average_ai_call_score,
  m.average_deal_size,
  m.average_sales_cycle_days
  
FROM users u
LEFT JOIN LATERAL (
  SELECT * FROM user_performance_metrics 
  WHERE user_id = u.id 
  AND period_type = 'week'
  AND period_start_date = DATE_TRUNC('week', CURRENT_DATE)
  LIMIT 1
) m ON TRUE
WHERE u.role = 'rep' AND u.is_active = TRUE;
```

### View 2: Manager Dashboard Summary

```sql
CREATE OR REPLACE VIEW v_manager_dashboard_summary AS
SELECT 
  u.id as manager_id,
  u.full_name as manager_name,
  u.department_id,
  
  -- Team Metrics
  tm.team_size,
  tm.active_reps,
  tm.team_quota_target,
  tm.team_revenue_closed,
  tm.team_quota_attainment,
  
  -- Pipeline
  tm.team_pipeline_value,
  (SELECT COUNT(*) FROM deals d 
   JOIN users rep ON d.owner_id = rep.id 
   WHERE rep.manager_id = u.id AND d.is_active = TRUE) as team_active_deals,
  (SELECT COALESCE(SUM(d.amount), 0) FROM deals d 
   JOIN users rep ON d.owner_id = rep.id 
   WHERE rep.manager_id = u.id AND d.is_active = TRUE 
   AND d.stage IN ('prospecting', 'qualification', 'discovery')) as pipeline_early_stage,
  (SELECT COALESCE(SUM(d.amount), 0) FROM deals d 
   JOIN users rep ON d.owner_id = rep.id 
   WHERE rep.manager_id = u.id AND d.is_active = TRUE 
   AND d.stage IN ('proposal', 'negotiation')) as pipeline_late_stage,
  
  -- Risk
  (SELECT COUNT(*) FROM deals d 
   JOIN users rep ON d.owner_id = rep.id 
   WHERE rep.manager_id = u.id AND d.risk_level IN ('high', 'critical') AND d.is_active = TRUE) as at_risk_deals_count,
  (SELECT COALESCE(SUM(d.amount), 0) FROM deals d 
   JOIN users rep ON d.owner_id = rep.id 
   WHERE rep.manager_id = u.id AND d.risk_level IN ('high', 'critical') AND d.is_active = TRUE) as at_risk_deals_value,
  
  -- Performance
  tm.team_win_rate,
  tm.total_deals_won,
  tm.total_deals_lost,
  tm.average_sales_cycle_days,
  
  -- Quality
  tm.average_talk_listen_ratio,
  tm.average_questions_per_call,
  tm.average_engagement_score,
  
  -- Coaching
  (SELECT COUNT(*) FROM coaching_sessions cs 
   WHERE cs.manager_id = u.id 
   AND cs.scheduled_date >= DATE_TRUNC('week', CURRENT_DATE)) as coaching_sessions_this_week,
  tm.coaching_impact_score,
  
  -- Top Performers
  (SELECT COUNT(*) FROM user_performance_metrics upm
   JOIN users rep ON upm.user_id = rep.id
   WHERE rep.manager_id = u.id 
   AND upm.quota_attainment_percentage >= 100
   AND upm.period_type = 'quarter'
   AND upm.period_start_date = DATE_TRUNC('quarter', CURRENT_DATE)) as top_performers_count
  
FROM users u
LEFT JOIN LATERAL (
  SELECT * FROM team_performance_metrics 
  WHERE manager_id = u.id 
  AND period_type = 'week'
  AND period_start_date = DATE_TRUNC('week', CURRENT_DATE)
  LIMIT 1
) tm ON TRUE
WHERE u.role = 'manager' AND u.is_active = TRUE;
```

### View 3: Admin Dashboard Summary

```sql
CREATE OR REPLACE VIEW v_admin_dashboard_summary AS
SELECT 
  o.id as organization_id,
  o.name as organization_name,
  
  -- Organization Size
  (SELECT COUNT(*) FROM users WHERE organization_id = o.id AND is_active = TRUE) as total_users,
  (SELECT COUNT(*) FROM users WHERE organization_id = o.id AND is_active = TRUE AND role = 'rep') as total_reps,
  (SELECT COUNT(*) FROM departments WHERE organization_id = o.id) as total_departments,
  
  -- Revenue
  o.quarterly_revenue_target,
  (SELECT COALESCE(SUM(team_revenue_closed), 0) FROM team_performance_metrics tm
   WHERE tm.organization_id = o.id 
   AND tm.period_type = 'quarter'
   AND tm.period_start_date = o.current_quarter_start) as total_revenue_current_quarter,
  
  -- Quota Attainment
  (SELECT AVG(quota_attainment_percentage) FROM user_performance_metrics upm
   JOIN users u ON upm.user_id = u.id
   WHERE u.organization_id = o.id AND u.role = 'rep' AND u.is_active = TRUE
   AND upm.period_type = 'quarter'
   AND upm.period_start_date = o.current_quarter_start) as avg_quota_attainment,
  
  (SELECT COUNT(*) FROM user_performance_metrics upm
   JOIN users u ON upm.user_id = u.id
   WHERE u.organization_id = o.id AND u.role = 'rep'
   AND upm.quota_attainment_percentage >= 100
   AND upm.period_type = 'quarter'
   AND upm.period_start_date = o.current_quarter_start) as reps_above_100_percent,
  
  (SELECT COUNT(*) FROM user_performance_metrics upm
   JOIN users u ON upm.user_id = u.id
   WHERE u.organization_id = o.id AND u.role = 'rep'
   AND upm.quota_attainment_percentage < 80
   AND upm.period_type = 'quarter'
   AND upm.period_start_date = o.current_quarter_start) as reps_below_80_percent,
  
  -- Platform Adoption (users active in last 7 days)
  (SELECT COUNT(DISTINCT user_id) FROM platform_usage_logs
   WHERE organization_id = o.id 
   AND created_at >= CURRENT_DATE - INTERVAL '7 days') as daily_active_users,
  
  -- AI ROI
  (SELECT ai_attributed_revenue FROM ai_roi_tracking
   WHERE organization_id = o.id
   AND period_start_date = o.current_quarter_start
   LIMIT 1) as ai_attributed_revenue,
  
  -- Conversation Quality
  (SELECT AVG(ai_score) FROM meetings
   WHERE organization_id = o.id
   AND scheduled_start_time >= o.current_quarter_start
   AND ai_score IS NOT NULL) as avg_conversation_quality,
  
  -- Compliance
  (SELECT compliance_percentage FROM compliance_scores
   WHERE organization_id = o.id
   ORDER BY period_date DESC
   LIMIT 1) as compliance_percentage,
  (SELECT total_calls_reviewed FROM compliance_scores
   WHERE organization_id = o.id
   ORDER BY period_date DESC
   LIMIT 1) as total_calls_reviewed
  
FROM organizations o;
```

### View 4: At-Risk Deals

```sql
CREATE OR REPLACE VIEW v_at_risk_deals AS
SELECT 
  d.id as deal_id,
  d.name as deal_name,
  d.amount,
  d.stage,
  d.risk_level,
  d.risk_factors,
  d.days_in_stage,
  d.owner_id,
  u.full_name as owner_name,
  u.manager_id,
  a.name as account_name,
  d.last_activity_at,
  d.next_step,
  d.ai_deal_score
FROM deals d
LEFT JOIN users u ON d.owner_id = u.id
LEFT JOIN accounts a ON d.account_id = a.id
WHERE d.is_active = TRUE
  AND d.risk_level IN ('high', 'critical')
ORDER BY d.amount DESC;
```

---

## 9. CRITICAL MISSING CALCULATIONS

These need to be implemented in your backend API layer or via database functions:

### Calculate Pipeline Stages Breakdown

```sql
CREATE OR REPLACE FUNCTION get_pipeline_stages_breakdown(p_user_id UUID)
RETURNS TABLE (
  early_stage_value DECIMAL(12,2),
  late_stage_value DECIMAL(12,2)
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    COALESCE(SUM(CASE WHEN stage IN ('prospecting', 'qualification', 'discovery') THEN amount ELSE 0 END), 0) as early_stage_value,
    COALESCE(SUM(CASE WHEN stage IN ('proposal', 'negotiation') THEN amount ELSE 0 END), 0) as late_stage_value
  FROM deals
  WHERE owner_id = p_user_id AND is_active = TRUE;
END;
$$ LANGUAGE plpgsql;
```

### Calculate Weekly Metrics

```sql
CREATE OR REPLACE FUNCTION calculate_weekly_metrics(p_user_id UUID)
RETURNS JSON AS $$
DECLARE
  result JSON;
BEGIN
  SELECT json_build_object(
    'calls_made', COUNT(*) FILTER (WHERE activity_type = 'call'),
    'calls_answered', COUNT(*) FILTER (WHERE activity_type = 'call' AND call_outcome = 'answered'),
    'meetings_held', COUNT(*) FILTER (WHERE activity_type = 'meeting' AND status = 'completed'),
    'emails_sent', COUNT(*) FILTER (WHERE activity_type = 'email')
  ) INTO result
  FROM activities
  WHERE owner_id = p_user_id
    AND activity_date >= DATE_TRUNC('week', CURRENT_DATE)
    AND activity_date < DATE_TRUNC('week', CURRENT_DATE) + INTERVAL '1 week';
  
  RETURN result;
END;
$$ LANGUAGE plpgsql;
```

---

## 10. API ENDPOINTS NEEDED

Your Supabase Edge Functions or API layer should provide these endpoints:

### Rep Dashboard
```
GET /api/rep/dashboard-summary?user_id={id}
GET /api/rep/todays-meetings?user_id={id}
GET /api/rep/todays-tasks?user_id={id}
GET /api/rep/ai-recommendations?user_id={id}
GET /api/rep/performance-metrics?user_id={id}&period=week
```

### Manager Dashboard
```
GET /api/manager/dashboard-summary?manager_id={id}
GET /api/manager/team-performance?manager_id={id}&period=week
GET /api/manager/at-risk-deals?manager_id={id}
GET /api/manager/coaching-sessions?manager_id={id}&period=week
GET /api/manager/team-intelligence?manager_id={id}
```

### Admin Dashboard
```
GET /api/admin/org-summary?organization_id={id}
GET /api/admin/department-performance?organization_id={id}&period=quarter
GET /api/admin/platform-adoption?organization_id={id}
GET /api/admin/ai-roi?organization_id={id}&period=quarter
```

---

## 11. DATA SYNC/CALCULATION REQUIREMENTS

### Daily Jobs (Run via pg_cron or Edge Functions)

1. **Calculate Daily Metrics** - Update `user_performance_metrics` and `team_performance_metrics` for 'day' period
2. **Update Platform Adoption** - Aggregate `platform_usage_logs` into `ai_feature_adoption`
3. **Generate AI Recommendations** - Analyze deals/activities and create `ai_recommendations`
4. **Update Deal Risk Levels** - Recalculate `deals.risk_level` and `ai_deal_score`
5. **Calculate Forecast Accuracy** - Update `forecast_snapshots.actual_closed` after period ends

### Weekly Jobs

1. **Calculate Weekly Metrics** - Aggregate for 'week' period
2. **Generate Coaching Insights** - Analyze call performance and create `coaching_insights`
3. **Update Team Performance** - Aggregate team-level metrics

### Monthly/Quarterly Jobs

1. **Calculate Period Metrics** - Aggregate for 'month' and 'quarter' periods
2. **Generate Performance Reports**
3. **Update Forecast Snapshots**

---

## ✅ SUMMARY & ACTION ITEMS

### What Works Out of the Box:
- ✅ Deals pipeline and SPICED framework
- ✅ Meetings and transcripts
- ✅ Basic user/account/contact relationships
- ✅ AI recommendations structure
- ✅ Coaching sessions

### What Needs Additional Work:

1. **Add Missing Database Fields** (see sections 1-3)
2. **Create Required Views** (see section 8)
3. **Implement Calculation Functions** (see section 9)
4. **Set Up API Endpoints** (see section 10)
5. **Configure Scheduled Jobs** (see section 11)
6. **Add Missing Tables**: `ai_roi_tracking`, `compliance_scores`, `system_health_metrics`

### Estimated Work to Bridge Gap:

- **Database Schema Updates**: 2-3 hours
- **View Creation**: 2-3 hours
- **API Endpoints**: 8-12 hours (depends on complexity)
- **Scheduled Jobs**: 4-6 hours
- **Testing & Integration**: 8-12 hours

**Total**: ~24-36 hours of development work to fully bridge frontend and backend.

---

## 🎯 RECOMMENDED APPROACH

1. **Phase 1**: Implement missing database fields and views
2. **Phase 2**: Create basic API endpoints that use the views
3. **Phase 3**: Connect frontend to API endpoints
4. **Phase 4**: Implement calculation jobs and real-time updates
5. **Phase 5**: Test and optimize performance

Once complete, the frontend will seamlessly display real data from the backend!
