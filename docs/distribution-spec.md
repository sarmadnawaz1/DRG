# Final Approval → Multi-Channel Distribution Automation

## Overview
**Automation ID**: `DRG_Marketing_FinalApproved__DistributeContent_v01`  
**Purpose**: Automatically distribute approved video content across all marketing channels (YouTube, Instagram, Facebook, Google My Business, MLS) when final approval is given in Asana.  
**Owner**: [To be assigned]  
**Status**: 🟡 In Development  

## Problem Statement
When video content is finally approved, the team needs to manually:
- Upload to YouTube (main video and Shorts)
- Queue Instagram and Facebook posts
- Create Google My Business post
- Copy to MLS bucket
- Update Media Tracker spreadsheet
- Notify team of successful distribution

This manual process is time-consuming, error-prone, and can lead to:
- Delayed content distribution
- Inconsistent posting across platforms
- Missed platform updates
- Poor tracking of distribution status

## Solution
Automate the entire content distribution process when Asana custom field "Final Approved" is set to "Yes", distributing content across all channels simultaneously and updating tracking systems.

## Technical Specification

### Trigger
- **Source**: Asana webhook
- **Event**: Custom field "Final Approved" = "Yes"
- **Webhook URL**: `https://n8n.drg.com/webhook/drg/content-approval`
- **Authentication**: Asana webhook validation

### Input Data
```json
{
  "id": "asana-task-id",
  "name": "Video Draft Review - 123_Main_Street_Tour_Draft.mp4",
  "custom_fields": {
    "approval_status": "approved",
    "media_type": "video_draft",
    "property_address": "123 Main Street, Santa Cruz",
    "file_id": "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
    "preview_url": "https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/view"
  },
  "approved_by": "hunter@desantisrealtygroup.com",
  "approved_date": "2024-01-15T14:30:00.000Z"
}
```

### Process Flow

#### 1. Validation
- Verify approval status is "approved"
- Check media type is "video_draft"
- Validate required custom fields
- Skip if not approved or wrong media type

#### 2. Content Preparation
- Fetch approved file from Google Drive
- Get file metadata and properties
- Prepare platform-specific content variations
- Generate distribution URLs

#### 3. Multi-Channel Distribution
- **YouTube Main**: Upload with full description and tags
- **YouTube Shorts**: Upload with condensed description
- **Instagram**: Queue post with caption and hashtags
- **Facebook**: Queue post with caption and hashtags
- **Google My Business**: Create post with local focus
- **MLS Bucket**: Copy unbranded version

#### 4. Tracking & Notification
- Update Media Tracker spreadsheet
- Send Slack notification with all links
- Log distribution success
- Monitor for errors

### Outputs

#### Success Response
```json
{
  "success": true,
  "message": "Content distributed successfully across all channels",
  "property_address": "123 Main Street, Santa Cruz",
  "youtube_main_url": "https://youtube.com/watch?v=abc123",
  "youtube_shorts_url": "https://youtube.com/shorts/def456",
  "instagram_post_url": "https://instagram.com/p/ghi789",
  "facebook_post_url": "https://facebook.com/posts/jkl012",
  "gmb_post_url": "https://business.google.com/posts/mno345",
  "mls_file_url": "https://drive.google.com/file/d/pqr678"
}
```

#### Skip Response
```json
{
  "success": false,
  "message": "Content not approved or not a video draft",
  "task_id": "asana-task-id",
  "approval_status": "pending",
  "media_type": "image_draft"
}
```

## Integration Points

### YouTube
- **API**: YouTube Data API v3
- **Authentication**: OAuth2
- **Endpoints**:
  - `POST /v3/videos` - Upload video
  - `POST /v3/videos/insert` - Insert video metadata
- **Rate Limits**: 10,000 requests/day
- **Content Types**: Main videos, Shorts

### Instagram
- **API**: Instagram Graph API
- **Authentication**: App Access Token
- **Endpoints**:
  - `POST /{ig-user-id}/media` - Create media container
  - `POST /{ig-user-id}/media_publish` - Publish media
- **Rate Limits**: 200 requests/hour
- **Content Types**: Video posts, Stories

### Facebook
- **API**: Facebook Graph API
- **Authentication**: Page Access Token
- **Endpoints**:
  - `POST /{page-id}/videos` - Upload video
  - `POST /{page-id}/feed` - Create post
- **Rate Limits**: 200 requests/hour
- **Content Types**: Video posts, Page posts

### Google My Business
- **API**: My Business API v4
- **Authentication**: OAuth2
- **Endpoints**:
  - `POST /v4/accounts/{accountId}/locations/{locationId}/localPosts` - Create post
- **Rate Limits**: 1,000 requests/day
- **Content Types**: Local posts, Updates

### Google Drive
- **API**: Drive API v3
- **Authentication**: Service Account
- **Endpoints**:
  - `POST /v3/files/{fileId}/copy` - Copy file
  - `GET /v3/files/{fileId}` - Get file details
- **Rate Limits**: 1,000 requests/100 seconds
- **Content Types**: File copying, Metadata

### Google Sheets
- **API**: Sheets API v4
- **Authentication**: Service Account
- **Endpoints**:
  - `POST /v4/spreadsheets/{spreadsheetId}/values:append` - Append values
- **Rate Limits**: 100 requests/100 seconds
- **Content Types**: Data tracking, Analytics

### Slack
- **API**: Web API
- **Authentication**: Bot Token
- **Endpoints**:
  - `POST /chat.postMessage` - Post message
- **Rate Limits**: 1,000 requests/minute
- **Content Types**: Notifications, Alerts

## Error Handling

### Retry Logic
- **Max Retries**: 3
- **Retry Delay**: 5000ms, 10000ms, 20000ms (exponential backoff)
- **Retry Conditions**: Network errors, rate limits, temporary API failures

### Error Scenarios
1. **YouTube Upload Failed**: Continue with other platforms, log error
2. **Instagram API Error**: Continue with other platforms, log error
3. **Facebook API Error**: Continue with other platforms, log error
4. **GMB API Error**: Continue with other platforms, log error
5. **Drive Copy Failed**: Alert admin, manual intervention required
6. **Sheets Update Failed**: Continue workflow, log warning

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
- **Expected Volume**: 5-10 approved videos per week
- **Peak Load**: 3 videos per day
- **Concurrent Executions**: Up to 2 simultaneous

## Monitoring & Metrics

### Key Metrics
- **Success Rate**: % of successful distributions
- **Response Time**: Average time from approval to distribution
- **Platform Coverage**: % of platforms successfully updated
- **Error Rate**: % of failed platform updates

### Monitoring Tools
- **n8n Execution Logs**: Built-in workflow monitoring
- **Slack Notifications**: Real-time error alerts
- **Google Sheets**: Distribution tracking dashboard

## Testing Strategy

### Unit Tests
- Test individual platform integrations
- Validate content formatting
- Test error handling scenarios

### Integration Tests
- End-to-end workflow testing
- Cross-platform data consistency
- API credential validation

### User Acceptance Tests
- Team member workflow validation
- Content quality verification
- Platform-specific formatting

## Deployment

### Prerequisites
- Asana webhook configured
- All platform API credentials set up
- Media Tracker spreadsheet created
- Content templates prepared

### Deployment Steps
1. Import workflow to n8n
2. Configure API credentials
3. Test with sample approved content
4. Enable Asana webhook
5. Monitor initial executions

### Rollback Plan
- Disable Asana webhook
- Revert to manual distribution
- Investigate and fix issues
- Re-deploy after fixes

## Maintenance

### Regular Tasks
- **Daily**: Review distribution logs
- **Weekly**: Analyze platform performance
- **Monthly**: Update content templates
- **Quarterly**: Optimize distribution timing

### Updates Required
- **Platform Changes**: Update API endpoints
- **Template Changes**: Modify content templates
- **Process Changes**: Adjust workflow logic

## Security Considerations

### Data Privacy
- No sensitive content stored in logs
- API credentials encrypted
- Access logging enabled

### Compliance
- Content review compliance
- Platform-specific guidelines
- Intellectual property protection

## Change Log

### Version 1.0 - 2024-01-15
- Initial automation implementation
- Multi-platform distribution
- Media tracker integration
- Error handling framework

### Future Enhancements
- **v1.1**: Add LinkedIn distribution
- **v1.2**: Implement scheduling optimization
- **v1.3**: Add performance analytics
- **v2.0**: AI-powered content optimization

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

## Distribution Details

### YouTube Distribution
- **Main Video**: Full property tour with detailed description
- **Shorts**: Condensed version for mobile viewing
- **Titles**: SEO-optimized with property details
- **Tags**: Relevant keywords for discoverability

### Social Media Distribution
- **Instagram**: Visual-focused with engaging captions
- **Facebook**: Community-focused with local appeal
- **Google My Business**: Local search optimized

### MLS Distribution
- **Unbranded Version**: Clean version for MLS listing
- **File Naming**: Standardized naming convention
- **Metadata**: Property-specific information

## Content Templates

### YouTube Descriptions
- Property details and features
- Location highlights
- Contact information
- Relevant hashtags
- SEO-optimized content

### Social Media Captions
- Engaging property descriptions
- Local market context
- Clear call-to-action
- Relevant hashtags
- Brand consistency

### Google My Business Posts
- Local market focus
- Community appeal
- Clear contact information
- Local hashtags
- Business-specific content

## Performance Optimization

### Distribution Timing
- **YouTube**: Immediate upload
- **Instagram**: 2 hours delay
- **Facebook**: 3 hours delay
- **GMB**: Immediate post
- **MLS**: Immediate copy

### Content Optimization
- Platform-specific formatting
- SEO optimization
- Engagement optimization
- Brand consistency
- Quality standards

