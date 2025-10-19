# DRG Business Automation Implementation

Welcome to the Desantis Realty Group (DRG) automation project! This repository contains all the workflows, documentation, and configurations needed to automate DRG's business processes.

## 🏠 About DRG

Desantis Realty Group is a Santa Cruz County-based residential real estate team operating under Coldwell Banker, serving the Central Coast and Silicon Valley. We blend high-touch client service with serious marketing horsepower through cinematic property media, weekly content, geo-targeted ads, and tight SOPs.

## 🎯 Project Overview

This automation system connects Pipedrive, Asana, Google Workspace, Slack, and marketing platforms to create seamless workflows that eliminate manual tasks, reduce errors, and speed up processes.

### Key Goals
- **Speed-to-lead**: Auto-acknowledge < 1 minute; human touch < 5 minutes
- **Zero dropped balls**: Automated task management and follow-ups
- **Weekly content cadence**: Consistent publishing schedule
- **Cleaner hand-offs**: Streamlined team communication
- **Trust-building updates**: Automated seller/buyer communications

## 📁 Project Structure

```
DRG workflows/
├── automations/          # Workflow definitions and configurations
├── docs/                 # Documentation and specifications
│   ├── access-checklist.md
│   ├── automations-index.md
│   ├── naming-conventions.md
│   └── system-architecture.md
├── config/               # Configuration files and templates
│   └── environment-template.env
├── templates/            # Email, SMS, and content templates
│   ├── content-templates.md
│   ├── email-template.html
│   └── sms-template.txt
├── scripts/              # Setup and utility scripts
│   └── setup-n8n.sh
└── n8n/                  # n8n automation platform (created by setup script)
```

## 🚀 Quick Start

### 1. Prerequisites
- Docker and Docker Compose installed
- Access to all DRG platforms (Pipedrive, Asana, Google Workspace, etc.)
- API credentials for all integrated platforms

### 2. Setup n8n Platform
```bash
# Make setup script executable and run it
chmod +x scripts/setup-n8n.sh
./scripts/setup-n8n.sh

# Navigate to n8n directory and start the platform
cd n8n
./start.sh
```

### 3. Access n8n
- URL: http://localhost:5678
- Username: admin
- Password: drg_automation_2024

### 4. Configure Environment
1. Copy `config/environment-template.env` to `.env`
2. Fill in all API credentials and configuration values
3. Import workflow templates from `automations/` directory

## 📋 Implementation Phases

### Phase 1: Foundation & Documentation (Days 0-3) ✅
- [x] Project structure setup
- [x] Documentation templates created
- [x] System architecture defined
- [x] Access checklist prepared
- [x] n8n platform configured

### Phase 2: Quick Wins (Days 4-14)
- [ ] Listing Intake → Project Scaffold
- [ ] Media Draft → Approval Gate
- [ ] Final Approval → Multi-Channel Distribution
- [ ] Lead Capture → Routing + Speed-to-Lead
- [ ] Open House Calendar → Slybroadcast Hype
- [ ] Weekly Seller Ad Report (Auto-Draft)
- [ ] Content Calendar Gap Watcher
- [ ] Price Change Watch (MLS)

### Phase 3: Level-Up Automations (Days 15-45)
- [ ] YouTube → GMB & IG Repurposing
- [ ] Buyer/Seller Nurture Sequences
- [ ] Event → Postcard/Email Stack
- [ ] Thumbnail Request Gate
- [ ] KPI Roll-Up Dashboard

### Phase 4: Advanced Reliability (Days 46-90)
- [ ] Error Handling Framework
- [ ] Lead Magnet Funnel
- [ ] Dynamic Geo Remarketing
- [ ] Quarterly Audit Bots

## 🔧 Core Automations

### 1. Listing Intake → Project Scaffold
**Trigger**: Pipedrive deal moved to "Listing Prep"
**Actions**:
- Create Google Drive folder structure
- Create Asana project from template
- Create Slack channel
- Assign team members and dates

### 2. Lead Capture → Routing + Speed-to-Lead
**Trigger**: New lead from web form/Meta Lead Ad/QR code
**Actions**:
- Create Pipedrive lead
- Assign owner by ZIP/price band
- Send auto-reply (email + SMS)
- Create follow-up task

### 3. Media Approval → Distribution
**Trigger**: Asana field "Final Approved" = Yes
**Actions**:
- Upload to YouTube (main + Shorts)
- Queue Instagram/Facebook posts
- Move to MLS bucket
- Update Media Tracker

## 📊 Success Metrics

- **Lead Response Time**: <1 minute auto-acknowledge, <5 minute human touch
- **Content Publishing Speed**: <24 hours from approval to live
- **Data Cleanliness**: 100% naming convention compliance
- **Team Efficiency**: 80% reduction in manual tasks
- **Automation Success Rate**: 95%+ uptime

## 🛠️ Technology Stack

- **Automation Platform**: n8n (self-hosted)
- **CRM**: Pipedrive
- **Project Management**: Asana
- **Communication**: Slack
- **Productivity**: Google Workspace (Drive, Sheets, Gmail, Calendar)
- **Marketing**: Google Ads, YouTube, Instagram/Facebook, Google My Business
- **Specialized Tools**: slybroadcast, MLS integration

## 📚 Documentation

### Core Documents
- [Access Checklist](docs/access-checklist.md) - Track API access and credentials
- [System Architecture](docs/system-architecture.md) - Technical overview and data flows
- [Naming Conventions](docs/naming-conventions.md) - Standardized naming rules
- [Automations Index](docs/automations-index.md) - Master tracking spreadsheet

### Templates
- [Email Templates](templates/email-template.html) - Professional email layouts
- [SMS Templates](templates/sms-template.txt) - Text message templates
- [Content Templates](templates/content-templates.md) - Social media and marketing content

## 🔐 Security & Compliance

- All API keys stored encrypted
- Role-based access controls
- Audit logging for all operations
- GDPR and CCPA compliance
- Regular security reviews

## 👥 Team Members

### Primary Contacts
- **Mario** - Founder/Lead Realtor
- **Hunter** - Marketing Manager (Primary Partner)
- **Stone** - Operations
- **Automation Lead** - [To be assigned]

### Content Team
- **Azmain** - Property videos
- **Toan & Aziz** - YouTube editing
- **Rizal & Asran** - Graphics/thumbnails
- **Mehedi** - SEO/content strategy
- **Suraj** - Google Ads
- **Lucio** - Transaction coordinator

## 🆘 Support & Troubleshooting

### Common Issues
1. **n8n not accessible**: Check Docker containers and port 5678
2. **API connection errors**: Verify credentials in environment file
3. **Workflow failures**: Check logs and error handling

### Getting Help
1. Check the [Automations Index](docs/automations-index.md) for workflow status
2. Review error logs in n8n interface
3. Contact the automation lead for technical issues
4. Escalate to Hunter for business process questions

## 📈 Monitoring & Maintenance

### Daily
- Check error logs
- Monitor performance metrics
- Review failed executions

### Weekly
- Update automation status
- Review KPI performance
- Plan upcoming automations

### Monthly
- Full system health check
- Update documentation
- Review and optimize workflows

## 🔄 Backup & Recovery

- Automated daily backups of workflows and data
- Version control for all configurations
- Disaster recovery procedures documented
- Regular testing of backup restoration

## 📞 Contact Information

- **Project Lead**: [To be assigned]
- **Business Owner**: Hunter - [Email]
- **Technical Support**: [To be assigned]

---

**Last Updated**: [Date]
**Version**: 1.0
**Status**: Phase 1 Complete ✅
