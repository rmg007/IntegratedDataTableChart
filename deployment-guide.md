# IntegratedDataTableChart Deployment Guide

## Version 1.1.0 - Enterprise Edition

This guide covers the deployment of the enhanced IntegratedDataTableChart Power BI custom visual with enterprise-grade features including TypeScript enums, RTL support, theme-aware colors, and comprehensive error handling.

## Quick Start

### Prerequisites
- Power BI Desktop (latest version)
- Power BI Pro or Premium license for deployment to Power BI Service
- Administrative access to enable custom visuals (if required by organization)

### Installation Steps

1. **Download Visual Package**
   - Obtain the `.pbiviz` file from the build output
   - Verify the file size is approximately 2-3 MB

2. **Import to Power BI Desktop**
   - Open Power BI Desktop
   - Navigate to **Home** → **Get Data** → **More**
   - Select **From other sources** → **From file** → **Import a Power BI visual**
   - Browse and select the `.pbiviz` file
   - Confirm import in the dialog

3. **Add to Report**
   - The visual will appear in the **Visualizations** pane
   - Drag and drop onto your report canvas
   - Configure data fields as described below

## Data Configuration

### Required Fields
- **Category (Axis)**: Categories for chart X-axis (e.g., Time periods, Regions)
- **Values (Y-axis)**: Numeric measures to display (e.g., Sales, Counts)
- **Series (Legend)**: Optional grouping field for multiple data series

### Field Mapping Example
```
Category: Quarter
Values: Permits Issued, Permits Approved  
Series: Department (optional)
```

## Feature Configuration

### Chart Types
Navigate to **Format visual** → **Chart Settings**:
- **Column**: Standard vertical bar chart
- **Stacked Column**: Bars stacked by series
- **Line**: Line chart with markers
- **Combo**: Combination of bars and lines

### Data Table Options
- **Show Data Table**: Toggle table visibility
- **Show Data Labels**: Display values on chart elements
- **Series Visibility**: Individual series show/hide toggles

### Advanced Formatting

#### Value Formatting
- **Format Type**: Auto, Number, Percentage
- **Decimal Places**: 0-4 decimal precision
- **Auto Format**: Intelligent formatting based on data type

#### Trendline Settings (Line/Combo charts)
- **Style**: Dashed, Dotted, Solid
- **Color**: Custom trendline color selection
- **Opacity**: Configurable transparency

#### Theme Support
- **Automatic High Contrast**: Detects user accessibility preferences
- **Custom Color Palette**: Per-series color customization
- **RTL Language Support**: Automatic layout adjustment for Arabic, Hebrew, etc.

## Export and PDF Generation

### Optimal Export Settings
- **Resolution**: 300 DPI for print quality
- **Format**: PNG for presentations, PDF for reports
- **Size**: Maintain aspect ratio for table alignment

### Table Alignment Verification
1. Generate export preview
2. Verify chart bars align with table columns
3. Check data integrity across all values
4. Confirm accessibility compliance

## Troubleshooting

### Common Issues

**Visual Not Loading**
- Verify Power BI Desktop version compatibility
- Check custom visual permissions in organization settings
- Ensure .pbiviz file integrity

**Data Not Displaying**
- Confirm required fields are populated
- Check data type compatibility
- Verify no null/empty categories

**Table Misalignment**
- Adjust visual container size
- Check chart margin settings
- Verify CSS Grid support in browser

**Performance Issues**
- Limit data to recommended 30,000 rows
- Consider data aggregation at source
- Monitor memory usage in large datasets

### Error Reporting
The visual includes enhanced error overlay with:
- User-friendly error messages
- Technical details (expandable)
- Retry mechanism
- Automatic error logging

### Accessibility Compliance
- ARIA labels on all interactive elements
- High contrast mode support
- Keyboard navigation compatibility
- Screen reader optimization

## Enterprise Deployment

### Power BI Service Deployment
1. **Organization Visuals**: Upload to tenant visual gallery
2. **App Workspace**: Deploy through workspace admin
3. **Report Sharing**: Include visual in shared report packages

### Security Considerations
- No external API calls (fully self-contained)
- CSP-compliant scoped styling
- No data transmission outside Power BI environment
- GDPR-compliant data handling

### Version Management
- Current Version: 1.1.0
- Backward Compatibility: Power BI API 5.9.0+
- Update Strategy: Replace visual file, settings preserved

## Support and Maintenance

### Performance Monitoring
- Chart rendering time: <2 seconds for 10,000 rows
- Memory usage: <50MB typical
- Export generation: <5 seconds

### Regular Maintenance
- Monitor Power BI API updates
- Test with new data sources quarterly
- Verify accessibility compliance annually
- Review custom color palette effectiveness

### Technical Support
For technical issues:
1. Check browser console for errors
2. Verify data source connectivity
3. Test with sample data set
4. Document error context and steps to reproduce

This deployment guide ensures successful implementation of the IntegratedDataTableChart visual in enterprise Power BI environments with full feature utilization and optimal performance.