# DRG Naming Conventions Guide

## Overview
This document establishes standardized naming conventions for all DRG automation workflows, files, folders, and data structures to ensure consistency, clarity, and maintainability across the organization.

## Folder Structure Standards

### Property Listing Folders
**Format**: `YYYY-MM-DD_[StreetNumberStreetName]`

**Examples**:
- `2024-01-15_123MainSt`
- `2024-02-03_456OakAvenue`
- `2024-03-10_789PineStreet`

**Subfolder Structure**:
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

### Google Drive Organization
**Main Folders**:
- `DRG_Listings/` - All property listings
- `DRG_Media/` - Marketing materials and content
- `DRG_Operations/` - Business process documents
- `DRG_Automations/` - Workflow configurations and logs

## Automation Naming Standards

### Workflow Names
**Format**: `DRG_[Department]_[Trigger]__[Action]_v##`

**Components**:
- `DRG` - Company prefix
- `[Department]` - Listings, Marketing, Operations, Sales
- `[Trigger]` - What starts the automation
- `[Action]` - What the automation does
- `v##` - Version number (v01, v02, etc.)

**Examples**:
- `DRG_Listings_NewDeal__ScaffoldProject_v01`
- `DRG_Marketing_MediaApproved__DistributeContent_v01`
- `DRG_Sales_LeadCaptured__RouteAndRespond_v01`
- `DRG_Operations_PriceChanged__UpdateAssets_v01`

### File Naming Conventions

#### Automation Workflows
- **n8n Workflows**: `[workflow-name].json`
- **Zapier Zaps**: `[workflow-name]_zap.json`
- **Make Scenarios**: `[workflow-name]_scenario.json`

#### Documentation Files
- **Specifications**: `[automation-name]-spec.md`
- **User Guides**: `[automation-name]-guide.md`
- **Troubleshooting**: `[automation-name]-troubleshooting.md`

#### Template Files
- **Email Templates**: `[template-type]-template.html`
- **SMS Templates**: `[template-type]-template.txt`
- **Content Templates**: `[content-type]-template.txt`

## Data Field Standards

### Pipedrive Custom Fields
**Format**: `[Category]_[FieldName]`

**Examples**:
- `Media_FinalApproved`
- `Marketing_AdSpend`
- `Operations_LastPriceChange`
- `Sales_LeadSource`

### Asana Custom Fields
**Format**: `[Category] - [FieldName]`

**Examples**:
- `Media - Final Approved`
- `Marketing - Ad Spend`
- `Operations - Last Price Change`
- `Sales - Lead Source`

### Google Sheets Columns
**Format**: `[Category]_[FieldName]` (snake_case)

**Examples**:
- `media_final_approved`
- `marketing_ad_spend`
- `operations_last_price_change`
- `sales_lead_source`

## Slack Channel Standards

### Channel Naming
**Format**: `[category]-[identifier]`

**Examples**:
- `listing-123mainst`
- `media-approvals`
- `weekly-content`
- `automation-alerts`

### Message Formatting
**Automation Notifications**:
```
🤖 [AUTOMATION] [Workflow Name]
📍 [Location/Context]
📊 [Status/Result]
🔗 [Links if applicable]
```

**Example**:
```
🤖 [AUTOMATION] Listing Intake Scaffold
📍 123 Main Street
📊 Project created successfully
🔗 [Asana Project](link) | [Drive Folder](link)
```

## API Integration Standards

### Webhook URLs
**Format**: `https://[domain]/webhook/drg/[workflow-name]`

**Examples**:
- `https://n8n.drg.com/webhook/drg/listing-intake`
- `https://n8n.drg.com/webhook/drg/lead-capture`
- `https://n8n.drg.com/webhook/drg/media-approval`

### Environment Variables
**Format**: `DRG_[PLATFORM]_[TYPE]`

**Examples**:
- `DRG_PIPEDRIVE_API_KEY`
- `DRG_ASANA_ACCESS_TOKEN`
- `DRG_SLACK_BOT_TOKEN`
- `DRG_GOOGLE_SERVICE_ACCOUNT`

## Content Standards

### Email Subject Lines
**Format**: `[Category] - [Property/Context] - [Action]`

**Examples**:
- `Listing - 123 Main St - Media Ready for Review`
- `Lead - New Inquiry - Santa Cruz Property`
- `Marketing - Weekly Report - Q1 2024`

### Social Media Captions
**Format**: `[Hook] | [Property Details] | [Call to Action] | [Hashtags]`

**Template**:
```
🏡 [Property Hook/Feature]
📍 [Address, City]
💰 [Price]
📞 [Contact Info]
#SantaCruzRealEstate #DRG #PropertyTour
```

## Quality Assurance

### Validation Rules
1. **No Spaces** in folder names (use underscores or hyphens)
2. **Consistent Date Format** (YYYY-MM-DD)
3. **Lowercase** for URLs and technical identifiers
4. **PascalCase** for workflow names
5. **snake_case** for database fields and variables

### Review Process
- [ ] All new automations follow naming conventions
- [ ] Documentation includes naming examples
- [ ] Team training on standards completed
- [ ] Regular audits for compliance

## Version Control

### Workflow Versions
- **v01** - Initial version
- **v02** - First major update
- **v03** - Second major update
- **v01.1** - Minor bug fix
- **v01.2** - Additional minor fix

### Change Log Format
```markdown
## Version v02 - 2024-01-15
### Added
- New trigger for price changes
- Enhanced error handling

### Changed
- Updated email template format
- Modified Slack notification structure

### Fixed
- Resolved timezone issues
- Fixed duplicate task creation
```

## Compliance Checklist
- [ ] All team members trained on naming conventions
- [ ] Templates created for common naming patterns
- [ ] Automated validation rules implemented
- [ ] Regular compliance audits scheduled
- [ ] Documentation updated with examples
