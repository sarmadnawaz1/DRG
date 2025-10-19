# Lead Capture → Routing + Speed-to-Lead Automation

## Overview
**Automation ID**: `DRG_Sales_LeadCaptured__RouteAndRespond_v01`  
**Purpose**: Automatically capture leads from multiple sources, route them to the appropriate agent based on territory and price band, and send immediate auto-reply communications within 60 seconds.  
**Owner**: [To be assigned]  
**Status**: 🟡 In Development  

## Problem Statement
When leads come in from various sources (website forms, Meta Lead Ads, QR codes), the team needs to manually:
- Create Pipedrive lead records
- Determine territory and price band
- Assign to appropriate agent
- Send auto-reply emails and SMS
- Create follow-up tasks
- Notify team members

This manual process can lead to:
- Delayed lead response (missing the 5-minute target)
- Inconsistent lead assignment
- Missed follow-up opportunities
- Poor lead tracking and management

## Solution
Automate the entire lead capture and routing process, ensuring leads are captured, assigned, and responded to within 60 seconds, with human contact within 5 minutes.

## Technical Specification

### Trigger
- **Source**: Multiple webhook endpoints
- **Events**: 
  - Website form submission
  - Meta Lead Ad conversion
  - QR code form submission
  - Referral form submission
- **Webhook URL**: `https://n8n.drg.com/webhook/drg/lead-capture`
- **Authentication**: Webhook secret validation

### Input Data
```json
{
  "first_name": "John",
  "last_name": "Smith",
  "email": "john.smith@example.com",
  "phone": "+1-555-0123",
  "company": "Tech Corp",
  "lead_source": "Website Form",
  "property_interest": "123 Main Street, Santa Cruz",
  "price_range": "1500000",
  "timeline": "immediate",
  "property_type": "single_family",
  "zip_code": "95060",
  "message": "Interested in viewing this property",
  "notes": "First time buyer, looking for family home"
}
```

### Process Flow

#### 1. Validation
- Verify required fields (email or phone)
- Validate email format
- Validate phone number format
- Skip if missing required data

#### 2. Lead Creation
- Create Pipedrive lead record
- Populate all available fields
- Set custom fields for tracking
- Assign unique lead ID

#### 3. Territory Assignment
- Check ZIP code against territory rules
- Determine geographic territory
- Assign to appropriate agent based on location

#### 4. Price Band Assignment
- Analyze price range input
- Determine price band category
- Assign to agent based on price band

#### 5. Auto-Reply Communications
- Send immediate email auto-reply
- Send immediate SMS auto-reply
- Include relevant resources and next steps

#### 6. Task Creation
- Create Asana follow-up task
- Set 5-minute due date
- Assign to appropriate agent
- Include lead details and requirements

#### 7. Team Notification
- Send Slack notification
- Include lead details and assignment
- Provide quick action buttons
- Mention assigned agent

### Outputs

#### Success Response
```json
{
  "success": true,
  "message": "Lead captured and routed successfully",
  "lead_id": "12345",
  "assigned_agent": "Mario Desantis",
  "territory": "Santa Cruz County",
  "price_band": "High-End",
  "response_time": 45
}
```

#### Error Response
```json
{
  "success": false,
  "message": "Invalid lead data - missing required fields",
  "received_data": {
    "first_name": "John",
    "email": "john@example.com"
  }
}
```

## Integration Points

### Pipedrive
- **API**: REST API v1
- **Authentication**: API Key
- **Endpoints**: 
  - `POST /persons` - Create lead
  - `PUT /persons/{id}` - Update lead
- **Custom Fields**: Lead source, property interest, price range, timeline, property type, ZIP code, assigned agent, territory, price band
- **Rate Limits**: 10,000 requests/hour

### Asana
- **API**: REST API v1
- **Authentication**: Personal Access Token
- **Endpoints**:
  - `POST /tasks` - Create follow-up task
- **Project**: Lead Follow-up Project
- **Custom Fields**: Lead ID, priority, timeline
- **Rate Limits**: 1,500 requests/minute

### Email (Gmail SMTP)
- **Protocol**: SMTP
- **Authentication**: OAuth2
- **Endpoints**:
  - SMTP server for sending emails
- **Templates**: HTML email templates
- **Rate Limits**: 500 emails/day

### SMS (Twilio)
- **API**: Twilio REST API
- **Authentication**: Account SID + Auth Token
- **Endpoints**:
  - `POST /Messages` - Send SMS
- **Rate Limits**: 1,000 messages/day

### Slack
- **API**: Web API
- **Authentication**: Bot Token
- **Endpoints**:
  - `POST /chat.postMessage` - Post notification
- **Channels**: #lead-notifications, #automation-alerts
- **Rate Limits**: 1,000 requests/minute

## Error Handling

### Retry Logic
- **Max Retries**: 3
- **Retry Delay**: 1000ms, 2000ms, 4000ms (exponential backoff)
- **Retry Conditions**: Network errors, rate limits, temporary API failures

### Error Scenarios
1. **Pipedrive API Error**: Log error, notify team, retry
2. **Email Send Failed**: Continue with SMS, log error
3. **SMS Send Failed**: Continue workflow, log warning
4. **Asana Task Creation Failed**: Continue workflow, log error
5. **Slack Notification Failed**: Continue workflow, log warning

### Error Notifications
- **Slack Alert**: Post to `#automation-alerts` channel
- **Email Notification**: Send to automation lead
- **Logging**: Store in n8n execution logs

## Performance Requirements

### Response Time
- **Target**: <60 seconds end-to-end
- **Timeout**: 120 seconds maximum
- **SLA**: 99.5% uptime

### Throughput
- **Expected Volume**: 20-50 leads per week
- **Peak Load**: 10 leads per day
- **Concurrent Executions**: Up to 5 simultaneous

## Monitoring & Metrics

### Key Metrics
- **Success Rate**: % of successful lead captures
- **Response Time**: Average time from capture to auto-reply
- **Assignment Accuracy**: % of leads assigned to correct agent
- **Follow-up Rate**: % of leads with successful follow-up

### Monitoring Tools
- **n8n Execution Logs**: Built-in workflow monitoring
- **Slack Notifications**: Real-time error alerts
- **Google Sheets**: Lead tracking dashboard

## Testing Strategy

### Unit Tests
- Test lead validation logic
- Test territory assignment rules
- Test price band assignment
- Test email/SMS templates

### Integration Tests
- End-to-end workflow testing
- API credential validation
- Cross-platform data consistency

### User Acceptance Tests
- Team member workflow validation
- Lead assignment accuracy
- Communication quality

## Deployment

### Prerequisites
- Webhook endpoints configured
- Pipedrive custom fields created
- Asana project and custom fields set up
- Email and SMS credentials configured
- Slack bot permissions configured

### Deployment Steps
1. Import workflow to n8n
2. Configure API credentials
3. Test with sample lead data
4. Enable webhook endpoints
5. Monitor initial executions

### Rollback Plan
- Disable webhook endpoints
- Revert to manual lead capture
- Investigate and fix issues
- Re-deploy after fixes

## Maintenance

### Regular Tasks
- **Daily**: Review lead assignment accuracy
- **Weekly**: Analyze response times
- **Monthly**: Update territory rules
- **Quarterly**: Optimize assignment logic

### Updates Required
- **Team Changes**: Update agent assignments
- **Territory Changes**: Update ZIP code rules
- **Process Changes**: Modify workflow logic

## Security Considerations

### Data Privacy
- No sensitive lead data stored in logs
- API credentials encrypted
- Access logging enabled

### Compliance
- TCPA compliance for SMS
- CAN-SPAM compliance for email
- GDPR compliance for EU leads
- CCPA compliance for California leads

## Change Log

### Version 1.0 - 2024-01-15
- Initial automation implementation
- Basic lead capture and routing
- Auto-reply communications
- Team notifications

### Future Enhancements
- **v1.1**: Add lead scoring
- **v1.2**: Implement lead nurturing sequences
- **v1.3**: Add lead source optimization
- **v2.0**: AI-powered lead qualification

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

## Territory Assignment Rules

### Santa Cruz County
- **ZIP Codes**: 95060, 95061, 95062, 95063, 95064, 95065, 95066, 95067
- **Price Bands**:
  - Entry-Level (Under $750K): Stone
  - Mid-Range ($750K - $1.5M): Hunter
  - High-End (Over $1.5M): Mario

### Los Gatos/Saratoga
- **ZIP Codes**: 95030, 95031, 95032, 95070, 95071
- **Price Bands**:
  - Mid-Range (Under $2M): Hunter
  - High-End (Over $2M): Mario

### San Jose
- **ZIP Codes**: 95110-95148 (selected areas)
- **Price Bands**:
  - Entry-Level (Under $1M): Stone
  - Mid-Range ($1M - $2.5M): Hunter
  - High-End (Over $2.5M): Mario

## Lead Source Prioritization

### Priority 1 (Immediate Response)
- Website forms
- Meta Lead Ads
- Referrals

### Priority 2 (Quick Response)
- QR codes
- Open houses

### Priority 3 (Standard Response)
- Social media
- General inquiries

## Follow-up Sequences

### Immediate Timeline (30 days)
- 5-minute call task
- 30-minute follow-up email
- 24-hour market update
- Weekly new listings

### Short-term Timeline (90 days)
- 5-minute call task
- 2-hour property info
- 24-hour market update
- Weekly new listings

### Medium-term Timeline (6 months)
- 5-minute call task
- 2-hour property info
- 24-hour market update
- Monthly market updates

## Quality Assurance

### Lead Validation
- Required fields: email OR phone
- Email format validation
- Phone number format validation
- Duplicate lead detection

### Assignment Accuracy
- Territory rule validation
- Price band accuracy
- Agent availability check
- Backup assignment logic

### Communication Quality
- Template personalization
- Variable substitution
- Link validation
- Content accuracy

## Performance Optimization

### Response Time Optimization
- Parallel processing
- Caching frequently used data
- Optimized API calls
- Efficient data structures

### Throughput Optimization
- Queue management
- Load balancing
- Resource monitoring
- Scalability planning

## Compliance & Legal

### TCPA Compliance
- Opt-in requirements
- Opt-out mechanisms
- Time restrictions
- Content guidelines

### CAN-SPAM Compliance
- Clear sender identification
- Unsubscribe options
- Content requirements
- Header compliance

### GDPR Compliance
- Data minimization
- Consent management
- Right to deletion
- Data portability

### CCPA Compliance
- Privacy notices
- Opt-out rights
- Data categories
- Consumer rights
