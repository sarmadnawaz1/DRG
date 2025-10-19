# Media Draft → Approval Gate Automation

## Overview
**Automation ID**: `DRG_Marketing_MediaDraft__ApprovalGate_v01`  
**Purpose**: Automatically initiate review process when video drafts are uploaded to the Drafts folder, ensuring consistent approval workflow and timely feedback.  
**Owner**: [To be assigned]  
**Status**: 🟡 In Development  

## Problem Statement
When video drafts are completed and uploaded to Google Drive, the team needs to manually:
- Create Asana review tasks
- Notify Hunter for approval
- Track approval status
- Handle revision requests
- Move approved content to Finals folder

This manual process can lead to:
- Delayed reviews and approvals
- Missed draft uploads
- Inconsistent feedback
- Poor tracking of revision cycles

## Solution
Automate the entire media approval workflow when video files are uploaded to the Drafts folder, creating review tasks, notifications, and handling the approval/revision cycle automatically.

## Technical Specification

### Trigger
- **Source**: Google Drive webhook
- **Event**: File uploaded to Drafts folder
- **Webhook URL**: `https://n8n.drg.com/webhook/drg/media-draft-upload`
- **Authentication**: Google Drive webhook validation

### Input Data
```json
{
  "file": {
    "id": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
    "name": "123_Main_Street_Tour_Draft.mp4",
    "mimeType": "video/mp4",
    "size": "52428800",
    "createdTime": "2024-01-15T10:30:00.000Z",
    "webViewLink": "https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/view",
    "parents": ["drafts-folder-id"],
    "owners": [{
      "displayName": "Azmain Rahman",
      "emailAddress": "azmain@desantisrealtygroup.com"
    }]
  }
}
```

### Process Flow

#### 1. Validation
- Verify file is uploaded to Drafts folder
- Check file type is video (mimeType starts with "video/")
- Validate file size and format
- Skip if not a video file or wrong folder

#### 2. Data Enrichment
- Fetch complete file details from Google Drive
- Get parent folder information for property context
- Extract file metadata (size, uploader, creation time)

#### 3. Review Task Creation
- **Asana Task**: Create review task with detailed checklist
- **Assignee**: Hunter (Marketing Manager)
- **Due Date**: 24 hours from upload
- **Custom Fields**: Approval status, media type, property address

#### 4. Team Notification
- **Slack Message**: Post to #media-approvals channel
- **Interactive Buttons**: Approve, Needs Revision, Hold
- **Mention**: @hunter for immediate attention
- **Preview Link**: Direct link to video file

#### 5. Approval Handling
- **Approved**: Move to Finals folder, update status, notify team
- **Needs Revision**: Create revision task for editor, set due date
- **Hold**: Update status, notify for manual review

### Outputs

#### Success Response
```json
{
  "success": true,
  "message": "Media draft review process initiated",
  "file_id": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
  "asana_task_id": "asana-task-id",
  "slack_message_ts": "1642248600.123456"
}
```

#### Skip Response
```json
{
  "success": false,
  "message": "File not uploaded to Drafts folder or not a video file",
  "file_id": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
  "file_type": "application/pdf"
}
```

## Integration Points

### Google Drive
- **API**: Drive API v3
- **Authentication**: Service Account
- **Endpoints**: 
  - `GET /files/{id}` - Get file details
  - `POST /files/{id}/move` - Move file to Finals folder
- **Webhook**: Drive API push notifications
- **Rate Limits**: 1,000 requests/100 seconds

### Asana
- **API**: REST API v1
- **Authentication**: Personal Access Token
- **Endpoints**:
  - `POST /tasks` - Create review task
  - `PUT /tasks/{id}` - Update approval status
- **Custom Fields**: Approval status, media type, property address
- **Rate Limits**: 1,500 requests/minute

### Slack
- **API**: Web API
- **Authentication**: Bot Token
- **Endpoints**:
  - `POST /chat.postMessage` - Post notification
  - `POST /reactions.add` - Add reaction to messages
- **Interactive Components**: Approval buttons
- **Rate Limits**: 1,000 requests/minute

## Error Handling

### Retry Logic
- **Max Retries**: 3
- **Retry Delay**: 2000ms, 4000ms, 8000ms (exponential backoff)
- **Retry Conditions**: Network errors, rate limits, temporary API failures

### Error Scenarios
1. **Google Drive API Error**: Log error, notify team, retry
2. **Asana Task Creation Failed**: Continue with Slack notification, log error
3. **Slack Notification Failed**: Continue workflow, log warning
4. **File Move Failed**: Alert admin, manual intervention required

### Error Notifications
- **Slack Alert**: Post to `#automation-alerts` channel
- **Email Notification**: Send to automation lead
- **Logging**: Store in n8n execution logs

## Performance Requirements

### Response Time
- **Target**: <15 seconds end-to-end
- **Timeout**: 30 seconds maximum
- **SLA**: 99.5% uptime

### Throughput
- **Expected Volume**: 10-20 video drafts per week
- **Peak Load**: 5 drafts per day
- **Concurrent Executions**: Up to 3 simultaneous

## Monitoring & Metrics

### Key Metrics
- **Success Rate**: % of successful review process initiations
- **Response Time**: Average time from upload to notification
- **Approval Time**: Average time from upload to approval
- **Revision Rate**: % of drafts requiring revisions

### Monitoring Tools
- **n8n Execution Logs**: Built-in workflow monitoring
- **Slack Notifications**: Real-time error alerts
- **Google Sheets**: Media approval tracking dashboard

## Testing Strategy

### Unit Tests
- Test file validation logic
- Test API integrations
- Test error handling scenarios

### Integration Tests
- End-to-end workflow testing
- Cross-platform data consistency
- Interactive button functionality

### User Acceptance Tests
- Team member workflow validation
- Approval process efficiency
- Notification clarity and usefulness

## Deployment

### Prerequisites
- Google Drive webhook configured
- Asana custom fields created
- Slack bot permissions configured
- Drafts and Finals folders created

### Deployment Steps
1. Import workflow to n8n
2. Configure API credentials
3. Test with sample video files
4. Enable Google Drive webhook
5. Monitor initial executions

### Rollback Plan
- Disable Google Drive webhook
- Revert to manual approval process
- Investigate and fix issues
- Re-deploy after fixes

## Maintenance

### Regular Tasks
- **Daily**: Review approval queue
- **Weekly**: Analyze approval times
- **Monthly**: Update review checklist
- **Quarterly**: Optimize workflow efficiency

### Updates Required
- **Team Changes**: Update assignee emails
- **Process Changes**: Modify review checklist
- **Tool Changes**: Update integration endpoints

## Security Considerations

### Data Privacy
- No sensitive content stored in logs
- API credentials encrypted
- Access logging enabled

### Compliance
- Content review compliance
- Intellectual property protection
- Team communication standards

## Change Log

### Version 1.0 - 2024-01-15
- Initial automation implementation
- Basic approval workflow
- Interactive Slack buttons
- Revision handling

### Future Enhancements
- **v1.1**: Add thumbnail generation
- **v1.2**: Integrate with video editing tools
- **v1.3**: Add automated quality checks
- **v2.0**: AI-powered content analysis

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

## Approval Workflow Details

### Review Checklist
- [ ] Video quality and clarity
- [ ] Branding consistency
- [ ] Content accuracy
- [ ] Length appropriate
- [ ] Audio quality
- [ ] Color correction
- [ ] Transitions smooth

### Approval Actions
1. **Approve**: Move to Finals, update status, notify team
2. **Needs Revision**: Create revision task, set due date, notify editor
3. **Hold**: Update status, flag for manual review

### Revision Process
1. Editor receives revision task with feedback
2. 24-48 hour turnaround time
3. Upload revised version to Drafts folder
4. Triggers new review cycle
5. Track revision count and timeline

## Team Responsibilities

### Hunter (Marketing Manager)
- Primary approver for all video content
- Provides detailed feedback for revisions
- Maintains brand consistency standards
- Approves final distribution

### Azmain (Video Editor)
- Receives revision requests
- Implements feedback and improvements
- Maintains video quality standards
- Communicates timeline updates

### Stone (Operations)
- Monitors approval queue
- Escalates delayed approvals
- Coordinates with other team members
- Tracks overall process efficiency
