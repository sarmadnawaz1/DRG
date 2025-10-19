# Price Change Watch (MLS) Automation

## Overview
**Automation ID**: `DRG_Operations_PriceChanged__UpdateAssets_v01`  
**Purpose**: Automatically detect price changes in Pipedrive deals and trigger comprehensive asset updates across all marketing channels, ensuring consistent pricing across all touchpoints.  
**Owner**: [To be assigned]  
**Status**: 🟡 In Development  

## Problem Statement
When property prices change in Pipedrive, the team needs to manually:
- Update Google Ads campaigns with new pricing
- Refresh social media posts and content
- Update MLS listings
- Modify marketing materials
- Update website listings
- Notify team members of changes

This manual process can lead to:
- Inconsistent pricing across channels
- Delayed updates and missed opportunities
- Poor client experience
- Wasted ad spend on outdated pricing
- Compliance issues with MLS

## Solution
Automate the entire price change response process, detecting changes in Pipedrive and immediately creating tasks to update all marketing assets across all channels.

## Technical Specification

### Trigger
- **Source**: Pipedrive webhook
- **Event**: Deal price field updated
- **Webhook URL**: `https://n8n.drg.com/webhook/drg/price-change`
- **Authentication**: Pipedrive webhook secret validation

### Input Data
```json
{
  "deal_id": "12345",
  "old_price": "1500000",
  "new_price": "1450000",
  "price_change_date": "2024-01-19T14:30:00.000Z",
  "deal_title": "123 Main Street, Santa Cruz",
  "deal_address": "123 Main Street, Santa Cruz, CA 95060",
  "deal_stage": "Active Listing",
  "deal_owner": "mario@desantisrealtygroup.com"
}
```

### Process Flow

#### 1. Validation
- Verify price change is valid (old price ≠ new price)
- Check new price is greater than 0
- Validate deal exists and is active
- Skip if no valid price change

#### 2. Data Enrichment
- Fetch complete deal details from Pipedrive
- Get associated Google Drive folder information
- Calculate price change percentage and direction
- Determine market position and days on market

#### 3. Alert Generation
- Send Slack alert with price change details
- Include interactive buttons for quick actions
- Provide comprehensive impact analysis
- Include links to all relevant systems

#### 4. Task Creation
- Create asset update task for Hunter
- Create Google Ads update task for Suraj
- Create social media update task for Hunter
- Create MLS update task for Lucio

#### 5. Tracking & Logging
- Log price change to tracking sheet
- Record all created tasks
- Monitor resolution progress

### Outputs

#### Success Response
```json
{
  "success": true,
  "message": "Price change alert sent successfully",
  "deal_id": "12345",
  "property_address": "123 Main Street, Santa Cruz",
  "old_price": "1500000",
  "new_price": "1450000",
  "price_change_percentage": "-3.33",
  "price_change_direction": "decrease",
  "tasks_created": 4
}
```

#### Skip Response
```json
{
  "success": false,
  "message": "No valid price change detected",
  "deal_id": "12345",
  "old_price": "1500000",
  "new_price": "1500000"
}
```

## Integration Points

### Pipedrive
- **API**: REST API v1
- **Authentication**: API Key
- **Endpoints**: 
  - `GET /deals/{id}` - Get deal details
- **Webhook**: Deal field updates
- **Rate Limits**: 10,000 requests/hour

### Google Drive
- **API**: Drive API v3
- **Authentication**: Service Account
- **Endpoints**:
  - `GET /files/{id}` - Get folder details
- **Rate Limits**: 1,000 requests/100 seconds

### Slack
- **API**: Web API
- **Authentication**: Bot Token
- **Endpoints**:
  - `POST /chat.postMessage` - Post price alerts
- **Channels**: #automation-alerts, #operations
- **Rate Limits**: 1,000 requests/minute

### Asana
- **API**: REST API v1
- **Authentication**: Personal Access Token
- **Endpoints**:
  - `POST /tasks` - Create update tasks
- **Projects**: Operations, Marketing, Sales
- **Rate Limits**: 1,500 requests/minute

### Google Sheets
- **API**: Sheets API v4
- **Authentication**: Service Account
- **Endpoints**:
  - `POST /spreadsheets/{id}/values:append` - Log price changes
- **Rate Limits**: 100 requests/100 seconds

## Error Handling

### Retry Logic
- **Max Retries**: 3
- **Retry Delay**: 2000ms, 4000ms, 8000ms (exponential backoff)
- **Retry Conditions**: Network errors, rate limits, temporary API failures

### Error Scenarios
1. **Pipedrive API Error**: Log error, notify team, retry
2. **Slack Notification Failed**: Continue workflow, log warning
3. **Asana Task Creation Failed**: Continue workflow, log error
4. **Google Sheets Logging Failed**: Continue workflow, log warning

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
- **Expected Volume**: 5-10 price changes per week
- **Peak Load**: 3 price changes per day
- **Concurrent Executions**: Up to 2 simultaneous

## Monitoring & Metrics

### Key Metrics
- **Success Rate**: % of successful price change alerts
- **Response Time**: Average time from change to alert
- **Task Creation Rate**: % of successful task creations
- **Resolution Time**: Average time to resolve price changes

### Monitoring Tools
- **n8n Execution Logs**: Built-in workflow monitoring
- **Slack Notifications**: Real-time error alerts
- **Google Sheets**: Price change tracking dashboard

## Testing Strategy

### Unit Tests
- Test price change validation logic
- Test task creation logic
- Test alert generation
- Test error handling scenarios

### Integration Tests
- End-to-end workflow testing
- API credential validation
- Cross-platform data consistency

### User Acceptance Tests
- Team member workflow validation
- Alert quality verification
- Task assignment accuracy

## Deployment

### Prerequisites
- Pipedrive webhook configured
- Google Drive access configured
- Slack bot permissions configured
- Asana projects and custom fields set up

### Deployment Steps
1. Import workflow to n8n
2. Configure API credentials
3. Test with sample price changes
4. Enable Pipedrive webhook
5. Monitor initial executions

### Rollback Plan
- Disable Pipedrive webhook
- Revert to manual price change process
- Investigate and fix issues
- Re-deploy after fixes

## Maintenance

### Regular Tasks
- **Daily**: Review price change alerts
- **Weekly**: Analyze price change patterns
- **Monthly**: Update task templates
- **Quarterly**: Optimize alert logic

### Updates Required
- **Team Changes**: Update task assignees
- **Process Changes**: Modify task templates
- **System Changes**: Update integration endpoints

## Security Considerations

### Data Privacy
- No sensitive pricing data stored in logs
- API credentials encrypted
- Access logging enabled

### Compliance
- MLS compliance requirements
- Client confidentiality
- Professional standards

## Change Log

### Version 1.0 - 2024-01-15
- Initial automation implementation
- Basic price change detection
- Task creation and assignment
- Team notifications

### Future Enhancements
- **v1.1**: Add price change analytics
- **v1.2**: Implement automated asset updates
- **v1.3**: Add client notification system
- **v2.0**: AI-powered price optimization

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

## Price Change Details

### Detection Logic
- **Trigger**: Pipedrive deal price field update
- **Validation**: Old price ≠ new price, new price > 0
- **Threshold**: Any price change detected
- **Frequency**: Real-time via webhook

### Impact Analysis
- **Price Change Percentage**: Calculate percentage change
- **Price Change Direction**: Increase or decrease
- **Market Position**: Compare to market averages
- **Days on Market**: Track listing duration

### Asset Update Requirements
- **Google Ads**: Campaign updates, ad copy changes
- **Social Media**: Post updates, content refresh
- **MLS**: Listing updates, description changes
- **Marketing Materials**: Brochure updates, flyer changes
- **Website**: Listing page updates

## Task Assignment Logic

### Asset Update Task (Hunter)
- **Priority**: High
- **Due Date**: 4 hours
- **Scope**: Overall asset coordination
- **Dependencies**: None

### Google Ads Task (Suraj)
- **Priority**: High
- **Due Date**: 2 hours
- **Scope**: Campaign and ad updates
- **Dependencies**: Price change confirmation

### Social Media Task (Hunter)
- **Priority**: High
- **Due Date**: 3 hours
- **Scope**: Social media content updates
- **Dependencies**: Price change confirmation

### MLS Task (Lucio)
- **Priority**: High
- **Due Date**: 1 hour
- **Scope**: MLS listing updates
- **Dependencies**: Price change confirmation

## Quality Assurance

### Price Change Validation
- **Accuracy Check**: Verify price change calculations
- **Completeness**: Ensure all required data present
- **Consistency**: Standardize data formats
- **Timeliness**: Ensure real-time detection

### Task Quality
- **Assignment Accuracy**: Verify correct assignees
- **Due Date Logic**: Ensure appropriate timelines
- **Content Quality**: Maintain professional standards
- **Completeness**: Include all required information

## Optimization Strategies

### Performance Optimization
- **Response Time**: Minimize alert generation time
- **Task Creation**: Optimize task creation process
- **Data Processing**: Efficient data handling
- **Resource Management**: Monitor system resources

### Process Optimization
- **Task Templates**: Improve task descriptions
- **Assignment Logic**: Optimize task assignments
- **Alert Content**: Enhance alert information
- **Workflow Efficiency**: Streamline processes

## Compliance & Legal

### MLS Compliance
- **Update Requirements**: Meet MLS update deadlines
- **Accuracy Standards**: Ensure pricing accuracy
- **Documentation**: Maintain update records
- **Audit Trails**: Track all changes

### Client Communication
- **Notification Requirements**: Inform clients of changes
- **Timing Standards**: Meet communication deadlines
- **Content Standards**: Maintain professional quality
- **Confidentiality**: Protect client information

## Performance Tracking

### Price Change Metrics
- **Detection Time**: Time from change to alert
- **Task Creation Time**: Time to create all tasks
- **Resolution Time**: Time to complete all updates
- **Accuracy Rate**: % of accurate price changes

### Business Impact
- **Client Satisfaction**: Impact on client experience
- **Team Efficiency**: Time saved on manual tasks
- **Compliance Rate**: % of compliant updates
- **Revenue Impact**: Effect on sales performance

