# Listing Intake → Project Scaffold Automation

## Overview
**Automation ID**: `DRG_Listings_NewDeal__ScaffoldProject_v01`  
**Purpose**: Automatically create project infrastructure when a new listing deal is moved to "Listing Prep" stage in Pipedrive.  
**Owner**: [To be assigned]  
**Status**: 🟡 In Development  

## Problem Statement
When a new property listing comes in, the team needs to manually:
- Create Google Drive folder structure
- Set up Asana project with checklists
- Create Slack channel for communication
- Assign team members and due dates
- Coordinate staging, photography, video, and publishing

This manual process is time-consuming, error-prone, and can lead to missed steps or inconsistent project setup.

## Solution
Automate the entire project scaffolding process when a Pipedrive deal is moved to "Listing Prep" stage, creating all necessary infrastructure and team assignments automatically.

## Technical Specification

### Trigger
- **Source**: Pipedrive webhook
- **Event**: Deal stage changed to "Listing Prep"
- **Webhook URL**: `https://n8n.drg.com/webhook/drg/listing-intake`
- **Authentication**: Pipedrive webhook secret validation

### Input Data
```json
{
  "deal": {
    "id": "12345",
    "title": "123 Main Street, Santa Cruz",
    "value": "1500000",
    "stage_id": "listing-prep-stage-id",
    "person_id": "67890"
  },
  "person": {
    "name": "John Smith",
    "email": "john@example.com",
    "phone": "+1-555-0123"
  }
}
```

### Process Flow

#### 1. Validation
- Verify deal stage is "Listing Prep"
- Validate required deal data (title, value, person_id)
- Skip if stage doesn't match

#### 2. Data Enrichment
- Fetch complete deal details from Pipedrive
- Fetch person details for client information
- Prepare standardized naming conventions

#### 3. Project Creation
- **Asana Project**: Create from template with checklists
- **Google Drive**: Create main folder with standardized structure
- **Slack Channel**: Create dedicated channel for the listing

#### 4. Folder Structure Creation
Create complete Google Drive folder hierarchy:
```
YYYY-MM-DD_[Address]/
├── Photos/
├── 16x9_Guided/
├── 16x9_Unbranded/
├── 9x16_Branded/
├── 9x16_Unbranded/
├── 3D/
├── Thumbnails/
├── Drafts/
├── Finals/
└── Editor Notes/
```

#### 5. Team Assignment
Create Asana tasks with due dates:
- **Staging**: Stone (3 days)
- **Photography**: Stone (7 days)
- **Video Production**: Azmain (10 days)
- **Publishing**: Hunter (14 days)

### Outputs

#### Success Response
```json
{
  "success": true,
  "message": "Listing project scaffolded successfully",
  "deal_id": "12345",
  "asana_project_id": "asana-project-id",
  "drive_folder_id": "drive-folder-id",
  "slack_channel": "listing-123mainstreet"
}
```

#### Skip Response
```json
{
  "success": false,
  "message": "Deal stage not set to Listing Prep",
  "deal_id": "12345",
  "current_stage": "other-stage-id"
}
```

## Integration Points

### Pipedrive
- **API**: REST API v1
- **Authentication**: API Key
- **Endpoints**: 
  - `GET /deals/{id}` - Fetch deal details
  - `GET /persons/{id}` - Fetch person details
- **Rate Limits**: 10,000 requests/hour

### Asana
- **API**: REST API v1
- **Authentication**: Personal Access Token
- **Endpoints**:
  - `POST /projects` - Create project
  - `POST /tasks` - Create tasks
- **Template**: Pre-configured project template with checklists

### Google Drive
- **API**: Drive API v3
- **Authentication**: Service Account
- **Endpoints**:
  - `POST /files` - Create folders
  - `GET /files/{id}` - Get folder details
- **Permissions**: Shared drive access required

### Slack
- **API**: Web API
- **Authentication**: Bot Token
- **Endpoints**:
  - `POST /conversations.create` - Create channel
  - `POST /chat.postMessage` - Post message
- **Permissions**: Create channels, post messages

## Error Handling

### Retry Logic
- **Max Retries**: 3
- **Retry Delay**: 1000ms, 2000ms, 4000ms (exponential backoff)
- **Retry Conditions**: Network errors, rate limits, temporary API failures

### Error Scenarios
1. **Pipedrive API Error**: Log error, notify team, retry
2. **Asana Project Creation Failed**: Continue with other tasks, log error
3. **Google Drive Permission Error**: Stop workflow, alert admin
4. **Slack Channel Creation Failed**: Continue workflow, log warning

### Error Notifications
- **Slack Alert**: Post to `#automation-alerts` channel
- **Email Notification**: Send to automation lead
- **Logging**: Store in n8n execution logs

## Performance Requirements

### Response Time
- **Target**: <30 seconds end-to-end
- **Timeout**: 60 seconds maximum
- **SLA**: 99.5% uptime

### Throughput
- **Expected Volume**: 5-10 listings per week
- **Peak Load**: 3 listings per day
- **Concurrent Executions**: Up to 5 simultaneous

## Monitoring & Metrics

### Key Metrics
- **Success Rate**: % of successful project creations
- **Response Time**: Average time from trigger to completion
- **Error Rate**: % of failed executions
- **Team Adoption**: % of projects using automated setup

### Monitoring Tools
- **n8n Execution Logs**: Built-in workflow monitoring
- **Slack Notifications**: Real-time error alerts
- **Google Sheets**: KPI tracking dashboard

## Testing Strategy

### Unit Tests
- Test individual API calls
- Validate data transformations
- Test error handling scenarios

### Integration Tests
- End-to-end workflow testing
- API credential validation
- Cross-platform data consistency

### User Acceptance Tests
- Team member workflow validation
- Project template accuracy
- Folder structure completeness

## Deployment

### Prerequisites
- Pipedrive webhook configured
- Asana project template created
- Google Drive service account setup
- Slack bot permissions configured

### Deployment Steps
1. Import workflow to n8n
2. Configure API credentials
3. Test with sandbox data
4. Enable webhook endpoint
5. Monitor initial executions

### Rollback Plan
- Disable webhook endpoint
- Revert to manual process
- Investigate and fix issues
- Re-deploy after fixes

## Maintenance

### Regular Tasks
- **Weekly**: Review execution logs
- **Monthly**: Update team assignments
- **Quarterly**: Review and optimize workflow

### Updates Required
- **Team Changes**: Update email assignments
- **Template Changes**: Update Asana project template
- **Process Changes**: Modify workflow logic

## Security Considerations

### Data Privacy
- No sensitive client data stored in logs
- API credentials encrypted
- Access logging enabled

### Compliance
- GDPR compliance for EU clients
- CCPA compliance for California clients
- Real estate licensing requirements

## Change Log

### Version 1.0 - 2024-01-15
- Initial automation implementation
- Basic project scaffolding
- Team assignment logic
- Error handling framework

### Future Enhancements
- **v1.1**: Add custom field mapping
- **v1.2**: Integrate with MLS system
- **v1.3**: Add client notification emails
- **v2.0**: AI-powered timeline optimization

## Support & Escalation

### Level 1 Support
- **Automation Lead**: [Name] - [Email] - [Slack]
- **Response Time**: 2 hours during business hours

### Level 2 Support
- **Technical Lead**: [Name] - [Email] - [Slack]
- **Response Time**: 4 hours

### Level 3 Support
- **Business Owner**: Hunter - [Email] - [Slack]
- **Response Time**: 8 hours

### Emergency Escalation
- **Critical Issues**: Immediate Slack notification
- **Business Impact**: Direct call to Hunter
- **System Down**: 24/7 on-call rotation
