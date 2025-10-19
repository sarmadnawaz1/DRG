# DRG Automations Index

## Master Tracking Spreadsheet

This document serves as the master index for all DRG automation workflows, tracking their status, ownership, and key details.

## Quick Reference

| Status | Count |
|--------|-------|
| 🟢 Active | 0 |
| 🟡 In Development | 0 |
| 🔴 Planned | 8 |
| ⚠️ Issues | 0 |
| 📊 Total | 8 |

## Automation Inventory

### Phase 1: Quick Wins (Days 4-14)

#### 1. Listing Intake → Project Scaffold
- **ID**: `DRG_Listings_NewDeal__ScaffoldProject_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: Pipedrive deal stage = "Listing Prep"
- **Actions**: 
  - Create Google Drive folder structure
  - Create Asana project from template
  - Create Slack channel
  - Assign team members and dates
- **Files**:
  - Workflow: `/automations/listing-intake-scaffold.json`
  - Spec: `/docs/listing-intake-spec.md`
- **Last Updated**: [Date]
- **Notes**: Priority automation for new listing workflow

#### 2. Media Draft → Approval Gate
- **ID**: `DRG_Marketing_MediaDraft__ApprovalGate_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: New file in `/Drafts` folder
- **Actions**:
  - Create/update Asana task
  - Post in Slack #media-approvals
  - Mention Hunter for approval
  - Handle revision workflow
- **Files**:
  - Workflow: `/automations/media-approval-workflow.json`
  - Spec: `/docs/media-approval-spec.md`
- **Last Updated**: [Date]
- **Notes**: Critical for content approval process

#### 3. Final Approval → Multi-Channel Distribution
- **ID**: `DRG_Marketing_FinalApproved__DistributeContent_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: Asana field "Final Approved" = Yes
- **Actions**:
  - Upload to YouTube (main + Shorts)
  - Queue Instagram/Facebook posts
  - Move to MLS bucket
  - Update Media Tracker
- **Files**:
  - Workflow: `/automations/content-distribution.json`
  - Spec: `/docs/distribution-spec.md`
  - Templates: `/templates/youtube-title-template.txt`, `/templates/social-caption-template.txt`
- **Last Updated**: [Date]
- **Notes**: High-impact automation for content distribution

#### 4. Lead Capture → Routing + Speed-to-Lead
- **ID**: `DRG_Sales_LeadCaptured__RouteAndRespond_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: New lead from web form/Meta Lead Ad/QR code
- **Actions**:
  - Create Pipedrive lead
  - Assign by ZIP/price band
  - Send auto-reply (email + SMS)
  - Create follow-up task
- **Files**:
  - Workflow: `/automations/lead-routing.json`
  - Config: `/config/territory-assignment-rules.json`
  - Templates: `/templates/lead-auto-reply-email.html`, `/templates/lead-auto-reply-sms.txt`
  - Spec: `/docs/lead-routing-spec.md`
- **Last Updated**: [Date]
- **Notes**: Critical for lead response time KPI

#### 5. Open House Calendar → Slybroadcast Hype
- **ID**: `DRG_Marketing_OpenHouseScheduled__BroadcastHype_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: Google Calendar event with "Open House – [Address]"
- **Actions**:
  - Send ringless voicemail via slybroadcast
  - Log send count
  - Schedule follow-up voicemail
  - Track replies
- **Files**:
  - Workflow: `/automations/open-house-broadcast.json`
  - Template: `/templates/open-house-voicemail-script.txt`
  - Spec: `/docs/slybroadcast-spec.md`
- **Last Updated**: [Date]
- **Notes**: Unique automation for open house marketing

#### 6. Weekly Seller Ad Report (Auto-Draft)
- **ID**: `DRG_Marketing_WeeklySchedule__GenerateSellerReport_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: Every Friday 1:00 PM
- **Actions**:
  - Pull Google Ads, YouTube, Instagram metrics
  - Aggregate data in Google Sheet
  - Generate email draft
  - Notify Hunter via Slack
- **Files**:
  - Workflow: `/automations/weekly-seller-report.json`
  - Template: `/templates/seller-report-email-template.html`
  - Script: `/scripts/metrics-aggregator.js` (if needed)
  - Spec: `/docs/seller-report-spec.md`
- **Last Updated**: [Date]
- **Notes**: Automated reporting for client communication

#### 7. Content Calendar Gap Watcher
- **ID**: `DRG_Marketing_DailySchedule__ContentGapWatcher_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: Daily at 8:00 AM
- **Actions**:
  - Check next 48 hours for scheduled posts
  - If <1 post → ping #weekly-content
  - Pull 3 suggested ideas from calendar
- **Files**:
  - Workflow: `/automations/content-gap-watcher.json`
  - Spec: `/docs/content-monitoring-spec.md`
- **Last Updated**: [Date]
- **Notes**: Prevents content gaps in publishing schedule

#### 8. Price Change Watch (MLS)
- **ID**: `DRG_Operations_PriceChanged__UpdateAssets_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: Price field updated in Pipedrive/Sheet
- **Actions**:
  - Send Slack alert with buttons
  - Create tasks to refresh assets
  - Update marketing materials
- **Files**:
  - Workflow: `/automations/price-change-alert.json`
  - Spec: `/docs/price-change-spec.md`
- **Last Updated**: [Date]
- **Notes**: Ensures marketing materials stay current

### Phase 2: Level-Up Automations (Days 15-45)

#### 9. YouTube → GMB & IG Repurposing
- **ID**: `DRG_Marketing_YouTubeLive__RepurposeContent_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: YouTube video goes live
- **Actions**:
  - Prepare GMB post draft
  - Create IG Reel draft
  - Trim hook for social media
- **Files**: [To be created]
- **Last Updated**: [Date]
- **Notes**: Content repurposing automation

#### 10. Buyer/Seller Nurture Sequences
- **ID**: `DRG_Sales_FirstContact__NurtureSequence_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: First contact with lead
- **Actions**:
  - Start time-based email sequence
  - Send value content
  - Track engagement
- **Files**: [To be created]
- **Last Updated**: [Date]
- **Notes**: Automated follow-up sequences

#### 11. Event → Postcard/Email Stack
- **ID**: `DRG_Marketing_EventCreated__GenerateMarketing_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: Broker Tour or Community Event created
- **Actions**:
  - Generate print-ready postcard
  - Create email invitation
  - Queue for print and email
- **Files**: [To be created]
- **Last Updated**: [Date]
- **Notes**: Event marketing automation

#### 12. Thumbnail Request Gate
- **ID**: `DRG_Marketing_DraftReceived__RequestThumbnails_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: Video draft received
- **Actions**:
  - Create ticket for Rizal/Asran
  - Request 3 thumbnail variations
  - Set 24h due date
- **Files**: [To be created]
- **Last Updated**: [Date]
- **Notes**: Design team workflow automation

#### 13. KPI Roll-Up Dashboard
- **ID**: `DRG_Operations_WeeklySchedule__KPIRollup_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: Every Friday 2:00 PM
- **Actions**:
  - Aggregate campaign metrics
  - Update KPI Dashboard
  - Send Slack snapshot
- **Files**: [To be created]
- **Last Updated**: [Date]
- **Notes**: Performance tracking automation

### Phase 3: Advanced Reliability (Days 46-90)

#### 14. Error Handling Framework
- **ID**: `DRG_Operations_ErrorOccurred__HandleAndNotify_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: Any automation error
- **Actions**:
  - Standardize retry logic
  - Send error notifications
  - Log for analysis
- **Files**: [To be created]
- **Last Updated**: [Date]
- **Notes**: System reliability automation

#### 15. Lead Magnet Funnel
- **ID**: `DRG_Sales_LeadEngaged__DeliverMagnet_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: Lead engagement threshold
- **Actions**:
  - Auto-deliver Seller Guide
  - Score engagement
  - Notify agent
- **Files**: [To be created]
- **Last Updated**: [Date]
- **Notes**: Lead nurturing automation

#### 16. Dynamic Geo Remarketing
- **ID**: `DRG_Marketing_WeeklySchedule__UpdateAudiences_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: Weekly schedule
- **Actions**:
  - Update custom audiences
  - Sync open house lists
  - Update inquiry lists
- **Files**: [To be created]
- **Last Updated**: [Date]
- **Notes**: Advanced marketing automation

#### 17. Quarterly Audit Bots
- **ID**: `DRG_Operations_QuarterlySchedule__AuditAssets_v01`
- **Status**: 🔴 Planned
- **Owner**: [To be assigned]
- **Trigger**: Quarterly schedule
- **Actions**:
  - Check for missing assets
  - Verify naming conventions
  - Report issues
- **Files**: [To be created]
- **Last Updated**: [Date]
- **Notes**: Quality assurance automation

## Status Legend

- 🟢 **Active**: Live and functioning
- 🟡 **In Development**: Currently being built
- 🔴 **Planned**: Scheduled for development
- ⚠️ **Issues**: Has known problems
- 🔧 **Maintenance**: Being updated/fixed
- 📊 **Monitoring**: Under performance review

## Key Performance Indicators

### Automation Metrics
- **Success Rate**: Target 95%+
- **Response Time**: Target <5 minutes
- **Error Rate**: Target <2%
- **Uptime**: Target 99.5%+

### Business Impact
- **Lead Response Time**: <1 minute auto-acknowledge
- **Content Publishing Speed**: <24 hours from approval
- **Data Cleanliness**: 100% naming convention compliance
- **Team Efficiency**: 80% reduction in manual tasks

## Maintenance Schedule

### Daily
- [ ] Check error logs
- [ ] Monitor performance metrics
- [ ] Review failed executions

### Weekly
- [ ] Update automation status
- [ ] Review KPI performance
- [ ] Plan upcoming automations

### Monthly
- [ ] Full system health check
- [ ] Update documentation
- [ ] Review and optimize workflows

### Quarterly
- [ ] Security audit
- [ ] Performance optimization
- [ ] Technology updates

## Contact Information

### Primary Contacts
- **Automation Lead**: [Name] - [Email] - [Slack]
- **Technical Support**: [Name] - [Email] - [Slack]
- **Business Owner**: Hunter - [Email] - [Slack]

### Escalation Path
1. **Level 1**: Automation Lead
2. **Level 2**: Technical Support
3. **Level 3**: Business Owner (Hunter)
4. **Level 4**: External Consultant

## Change Log

### Version 1.0 - 2024-01-XX
- Initial automation index created
- All Phase 1 automations planned
- Documentation structure established
- Team access and ownership defined
