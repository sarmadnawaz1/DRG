# DRG System Architecture

## Overview
This document outlines the technical architecture for DRG's business automation system, showing how all platforms integrate and data flows between systems.

## System Components

### Core Platforms
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Pipedrive     │    │     Asana       │    │ Google Workspace│
│   (CRM/Deals)   │◄──►│ (Project Mgmt)  │◄──►│ (Drive/Sheets)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────────────────────────────────────────────────────┐
│                    n8n Automation Engine                        │
│              (Workflow Orchestration Hub)                       │
└─────────────────────────────────────────────────────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│     Slack       │    │  Marketing      │    │   Content       │
│ (Communication) │    │   Platforms     │    │   Platforms     │
│                 │    │ (Ads/YouTube)   │    │ (IG/FB/GMB)     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Data Flow Architecture

### 1. Lead Capture Flow
```
Web Form/Meta Lead → n8n → Pipedrive Lead Creation
                           ↓
                    Territory Assignment Logic
                           ↓
                    Auto-Reply (Email + SMS)
                           ↓
                    Slack Notification
                           ↓
                    Asana Task Creation
```

### 2. Listing Management Flow
```
Pipedrive Deal Stage Change → n8n → Google Drive Folder Creation
                                      ↓
                               Asana Project Creation
                                      ↓
                               Slack Channel Creation
                                      ↓
                               Team Assignment & Scheduling
```

### 3. Media Approval Flow
```
Google Drive File Upload → n8n → Asana Task Creation
                                  ↓
                           Slack Approval Request
                                  ↓
                           Hunter Review Process
                                  ↓
                           Final Approval → Multi-Platform Distribution
```

### 4. Content Distribution Flow
```
Asana Approval → n8n → YouTube Upload
                        ↓
                 Instagram/Facebook Queue
                        ↓
                 MLS Asset Upload
                        ↓
                 Media Tracker Update
                        ↓
                 Slack Success Notification
```

## Integration Points

### API Connections
| Platform | Integration Type | Authentication | Rate Limits |
|----------|------------------|----------------|-------------|
| Pipedrive | REST API | API Key | 10,000/hour |
| Asana | REST API | Personal Access Token | 1,500/minute |
| Google Workspace | REST API | Service Account | 1,000/minute |
| Slack | Web API | Bot Token | 1,000/minute |
| YouTube | REST API | OAuth2 | 10,000/day |
| Instagram/Facebook | Graph API | App Access Token | 200/hour |
| slybroadcast | REST API | API Key | 1,000/day |

### Webhook Endpoints
| Trigger Source | Webhook URL | Purpose |
|----------------|-------------|---------|
| Pipedrive | `/webhook/drg/pipedrive` | Deal stage changes |
| Google Drive | `/webhook/drg/drive` | File uploads |
| Google Calendar | `/webhook/drg/calendar` | Event creation |
| Web Forms | `/webhook/drg/leads` | Lead capture |
| Asana | `/webhook/drg/asana` | Task updates |

## Database Schema

### Core Data Models

#### Properties
```json
{
  "id": "string",
  "address": "string",
  "listing_date": "date",
  "price": "number",
  "status": "string",
  "pipedrive_deal_id": "string",
  "asana_project_id": "string",
  "drive_folder_id": "string",
  "slack_channel_id": "string"
}
```

#### Media Assets
```json
{
  "id": "string",
  "property_id": "string",
  "type": "string",
  "status": "string",
  "file_path": "string",
  "approval_status": "string",
  "published_urls": "object",
  "created_date": "date"
}
```

#### Leads
```json
{
  "id": "string",
  "source": "string",
  "contact_info": "object",
  "territory": "string",
  "assigned_agent": "string",
  "status": "string",
  "response_time": "number",
  "created_date": "date"
}
```

## Security Architecture

### Authentication Flow
```
User/System → OAuth2/API Key → n8n → Platform API
     ↓
Access Token Storage (Encrypted)
     ↓
Request Authentication
     ↓
Rate Limiting & Monitoring
```

### Data Security
- **Encryption**: All API keys stored encrypted
- **Access Control**: Role-based permissions
- **Audit Logging**: All API calls logged
- **Data Retention**: Automated cleanup policies

## Error Handling

### Retry Logic
```javascript
{
  "maxRetries": 3,
  "retryDelay": 1000,
  "backoffMultiplier": 2,
  "retryConditions": ["timeout", "rate_limit", "server_error"]
}
```

### Error Notification Flow
```
Error Occurs → n8n Error Handler → Slack Alert
                                      ↓
                               Error Logging
                                      ↓
                               Auto-Retry Logic
                                      ↓
                               Manual Escalation (if needed)
```

## Monitoring & Analytics

### Key Metrics
- **Automation Success Rate**: % of successful workflow executions
- **Response Time**: Average time from trigger to action
- **Error Rate**: % of failed executions
- **Lead Response Time**: Time from lead capture to first contact
- **Content Publishing Speed**: Time from approval to live content

### Monitoring Tools
- **n8n Execution Logs**: Built-in workflow monitoring
- **Google Analytics**: Web traffic and conversion tracking
- **Slack Notifications**: Real-time error alerts
- **Custom Dashboard**: KPI tracking in Google Sheets

## Scalability Considerations

### Performance Optimization
- **Parallel Processing**: Multiple workflows run simultaneously
- **Caching**: Frequently accessed data cached
- **Queue Management**: High-volume operations queued
- **Resource Monitoring**: CPU, memory, and API usage tracking

### Growth Planning
- **Horizontal Scaling**: Additional n8n instances
- **Database Optimization**: Indexing and query optimization
- **API Rate Management**: Intelligent request throttling
- **Load Balancing**: Distribute traffic across instances

## Disaster Recovery

### Backup Strategy
- **Workflow Configurations**: Version controlled in Git
- **API Credentials**: Encrypted backup storage
- **Database Backups**: Daily automated backups
- **Documentation**: Cloud-based version control

### Recovery Procedures
1. **System Failure**: Automated failover to backup instance
2. **Data Loss**: Restore from latest backup
3. **API Outage**: Graceful degradation with retry logic
4. **Security Breach**: Immediate credential rotation

## Compliance & Governance

### Data Privacy
- **GDPR Compliance**: EU data handling procedures
- **CCPA Compliance**: California privacy requirements
- **Data Minimization**: Only collect necessary data
- **Consent Management**: Track user permissions

### Audit Requirements
- **Access Logs**: Who accessed what and when
- **Change Tracking**: All configuration modifications logged
- **Performance Metrics**: Regular system health reports
- **Security Reviews**: Quarterly security assessments

## Future Enhancements

### Planned Integrations
- **MLS Direct Integration**: Real-time property data sync
- **AI-Powered Lead Scoring**: Automated lead qualification
- **Advanced Analytics**: Predictive market insights
- **Mobile App**: Team access via mobile devices

### Technology Roadmap
- **Q1 2024**: Core automation implementation
- **Q2 2024**: Advanced analytics and reporting
- **Q3 2024**: AI-powered features
- **Q4 2024**: Mobile app and advanced integrations
