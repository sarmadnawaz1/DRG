# Open House Calendar → Slybroadcast Hype Automation

## Overview
**Automation ID**: `DRG_Marketing_OpenHouseScheduled__BroadcastHype_v01`  
**Purpose**: Automatically send ringless voicemail broadcasts to geo-farm and SOI lists when open house events are scheduled in Google Calendar, with follow-up reminders and comprehensive tracking.  
**Owner**: [To be assigned]  
**Status**: 🟡 In Development  

## Problem Statement
When open house events are scheduled, the team needs to manually:
- Identify open house events in calendar
- Retrieve contact lists for geo-farm and SOI
- Send ringless voicemail broadcasts via slybroadcast
- Schedule follow-up reminders
- Track broadcast performance
- Notify team members

This manual process can lead to:
- Delayed or missed open house promotions
- Inconsistent contact list management
- Poor tracking of broadcast performance
- Missed follow-up opportunities

## Solution
Automate the entire open house promotion process when events are created in Google Calendar, ensuring timely voicemail broadcasts and comprehensive tracking.

## Technical Specification

### Trigger
- **Source**: Google Calendar webhook
- **Event**: Calendar event created with "Open House" in title
- **Webhook URL**: `https://n8n.drg.com/webhook/drg/open-house-calendar`
- **Authentication**: Google Calendar webhook validation

### Input Data
```json
{
  "id": "event-id-12345",
  "summary": "Open House - 123 Main Street, Santa Cruz",
  "description": "Open house for beautiful 3bd/2ba home in Santa Cruz",
  "start": {
    "dateTime": "2024-01-20T14:00:00-08:00",
    "timeZone": "America/Los_Angeles"
  },
  "end": {
    "dateTime": "2024-01-20T17:00:00-08:00",
    "timeZone": "America/Los_Angeles"
  },
  "location": "123 Main Street, Santa Cruz, CA 95060",
  "attendees": [
    {
      "email": "mario@desantisrealtygroup.com",
      "displayName": "Mario Desantis"
    }
  ]
}
```

### Process Flow

#### 1. Validation
- Verify event title contains "Open House"
- Extract property address from title
- Validate event date and time
- Skip if not an open house event

#### 2. Data Enrichment
- Fetch complete event details from Google Calendar
- Extract property information from event details
- Get assigned agent information
- Prepare broadcast content

#### 3. Contact List Retrieval
- Get geo-farm contact list from Google Sheets
- Get SOI (Sphere of Influence) contact list
- Filter contacts by location and preferences
- Prepare phone number list for broadcast

#### 4. Voicemail Broadcast
- Send initial voicemail via slybroadcast API
- Use property-specific script template
- Include key property details and event information
- Set appropriate voice and timing options

#### 5. Follow-up Scheduling
- Schedule 24-hour reminder voicemail
- Use follow-up script template
- Target same contact list
- Set appropriate timing

#### 6. Tracking & Notification
- Log broadcast details to tracking sheet
- Send Slack notification to team
- Create follow-up task in Asana
- Monitor for inbound responses

### Outputs

#### Success Response
```json
{
  "success": true,
  "message": "Open house voicemail broadcast sent successfully",
  "property_address": "123 Main Street, Santa Cruz",
  "event_date": "2024-01-20",
  "contact_count": 150,
  "slybroadcast_id": "sb-12345",
  "follow_up_scheduled": "2024-01-19 14:00:00"
}
```

#### Skip Response
```json
{
  "success": false,
  "message": "Event is not an open house",
  "event_title": "Team Meeting",
  "event_id": "event-id-12345"
}
```

## Integration Points

### Google Calendar
- **API**: Calendar API v3
- **Authentication**: Service Account
- **Endpoints**: 
  - `GET /events/{eventId}` - Get event details
- **Webhook**: Calendar API push notifications
- **Rate Limits**: 1,000 requests/100 seconds

### Slybroadcast
- **API**: REST API
- **Authentication**: Basic Auth (Username/Password)
- **Endpoints**:
  - `POST /api/send` - Send voicemail broadcast
  - `POST /api/schedule` - Schedule voicemail
- **Rate Limits**: 1,000 requests/day
- **Content Types**: Voicemail broadcasts, Scheduled messages

### Google Sheets
- **API**: Sheets API v4
- **Authentication**: Service Account
- **Endpoints**:
  - `GET /spreadsheets/{id}/values` - Get contact lists
  - `POST /spreadsheets/{id}/values:append` - Log broadcasts
- **Rate Limits**: 100 requests/100 seconds
- **Content Types**: Contact lists, Broadcast tracking

### Slack
- **API**: Web API
- **Authentication**: Bot Token
- **Endpoints**:
  - `POST /chat.postMessage` - Post notification
- **Channels**: #open-house-notifications, #automation-alerts
- **Rate Limits**: 1,000 requests/minute

### Asana
- **API**: REST API v1
- **Authentication**: Personal Access Token
- **Endpoints**:
  - `POST /tasks` - Create follow-up task
- **Project**: Open House Follow-up Project
- **Rate Limits**: 1,500 requests/minute

## Error Handling

### Retry Logic
- **Max Retries**: 3
- **Retry Delay**: 5000ms, 10000ms, 20000ms (exponential backoff)
- **Retry Conditions**: Network errors, rate limits, temporary API failures

### Error Scenarios
1. **Google Calendar API Error**: Log error, notify team, retry
2. **Slybroadcast API Error**: Continue with tracking, log error
3. **Google Sheets Error**: Continue workflow, log warning
4. **Slack Notification Failed**: Continue workflow, log warning
5. **Asana Task Creation Failed**: Continue workflow, log error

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
- **Expected Volume**: 2-5 open houses per week
- **Peak Load**: 2 open houses per day
- **Concurrent Executions**: Up to 2 simultaneous

## Monitoring & Metrics

### Key Metrics
- **Success Rate**: % of successful broadcasts
- **Response Time**: Average time from event creation to broadcast
- **Contact Reach**: Number of contacts reached per broadcast
- **Follow-up Rate**: % of broadcasts with scheduled follow-ups

### Monitoring Tools
- **n8n Execution Logs**: Built-in workflow monitoring
- **Slack Notifications**: Real-time error alerts
- **Google Sheets**: Broadcast tracking dashboard

## Testing Strategy

### Unit Tests
- Test event validation logic
- Test contact list retrieval
- Test voicemail script generation
- Test error handling scenarios

### Integration Tests
- End-to-end workflow testing
- API credential validation
- Cross-platform data consistency

### User Acceptance Tests
- Team member workflow validation
- Broadcast quality verification
- Tracking accuracy validation

## Deployment

### Prerequisites
- Google Calendar webhook configured
- Slybroadcast API credentials set up
- Google Sheets with contact lists created
- Slack bot permissions configured
- Asana project and custom fields set up

### Deployment Steps
1. Import workflow to n8n
2. Configure API credentials
3. Test with sample open house events
4. Enable Google Calendar webhook
5. Monitor initial executions

### Rollback Plan
- Disable Google Calendar webhook
- Revert to manual broadcast process
- Investigate and fix issues
- Re-deploy after fixes

## Maintenance

### Regular Tasks
- **Daily**: Review broadcast logs
- **Weekly**: Analyze contact list performance
- **Monthly**: Update voicemail scripts
- **Quarterly**: Optimize contact targeting

### Updates Required
- **Script Changes**: Update voicemail templates
- **Contact List Changes**: Update Google Sheets
- **Process Changes**: Modify workflow logic

## Security Considerations

### Data Privacy
- No sensitive contact data stored in logs
- API credentials encrypted
- Access logging enabled

### Compliance
- TCPA compliance for voicemail broadcasts
- Do-not-call list management
- Contact consent verification
- Opt-out mechanisms

## Change Log

### Version 1.0 - 2024-01-15
- Initial automation implementation
- Basic voicemail broadcast functionality
- Follow-up scheduling
- Tracking and notifications

### Future Enhancements
- **v1.1**: Add contact segmentation
- **v1.2**: Implement A/B testing for scripts
- **v1.3**: Add performance analytics
- **v2.0**: AI-powered script optimization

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

## Broadcast Details

### Voicemail Scripts
- **Primary Script**: 30-45 seconds, property-focused
- **Follow-up Script**: 25-35 seconds, reminder-focused
- **Customization**: Property type, price range, location-specific

### Contact Targeting
- **Geo-farm Lists**: Location-based contact lists
- **SOI Lists**: Sphere of influence contacts
- **Segmentation**: By location, price range, property type
- **Opt-out Management**: Respect do-not-call preferences

### Timing Optimization
- **Initial Broadcast**: Immediate upon event creation
- **Follow-up Reminder**: 24 hours before event
- **Business Hours**: Respect time zone and business hours
- **Weekend Considerations**: Adjust timing for weekends

## Performance Tracking

### Broadcast Metrics
- **Send Count**: Number of voicemails sent
- **Delivery Rate**: % of successful deliveries
- **Response Rate**: % of contacts who respond
- **Attendance Rate**: % of contacts who attend

### Contact List Performance
- **List Size**: Number of contacts per list
- **Engagement Rate**: % of contacts who engage
- **Conversion Rate**: % of contacts who convert
- **Retention Rate**: % of contacts who remain active

## Quality Assurance

### Script Quality
- **Content Review**: Regular script updates
- **Voice Quality**: Professional voice selection
- **Timing Optimization**: Optimal message length
- **Compliance Check**: Legal and regulatory compliance

### Contact List Quality
- **Data Accuracy**: Regular contact verification
- **Opt-out Management**: Respect preferences
- **Segmentation Accuracy**: Proper targeting
- **Performance Monitoring**: Track engagement

## Compliance & Legal

### TCPA Compliance
- **Consent Requirements**: Verify contact consent
- **Opt-out Mechanisms**: Provide clear opt-out options
- **Time Restrictions**: Respect calling hours
- **Content Guidelines**: Follow regulatory requirements

### Do-Not-Call Management
- **List Maintenance**: Regular DNC list updates
- **Compliance Monitoring**: Track compliance status
- **Violation Prevention**: Prevent DNC violations
- **Documentation**: Maintain compliance records

## Optimization Strategies

### Contact List Optimization
- **Segmentation**: Improve targeting accuracy
- **Engagement Analysis**: Focus on engaged contacts
- **Performance Tracking**: Monitor list performance
- **Continuous Improvement**: Regular optimization

### Script Optimization
- **A/B Testing**: Test different script versions
- **Performance Analysis**: Monitor script effectiveness
- **Content Updates**: Regular content refresh
- **Personalization**: Increase personalization

### Timing Optimization
- **Best Times**: Identify optimal broadcast times
- **Frequency Management**: Optimize broadcast frequency
- **Seasonal Adjustments**: Adapt to seasonal patterns
- **Event-Specific Timing**: Customize for event types
