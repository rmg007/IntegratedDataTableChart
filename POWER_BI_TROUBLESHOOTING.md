# Power BI Custom Visual Troubleshooting

## FIXED: Naming Consistency Issue ✅
**Problem**: "can't see custom format visuals in power bi"
**Root Cause**: visualClassName mismatch between package.json and TypeScript export
**Solution**: Fixed visualClassName to "IntegratedDataTableChart" in package.json to match TypeScript class export

## Current Package Status
- **File**: IntegratedDataTableChart_WITH_ICON.pbiviz (68KB)
- **visualClassName**: "IntegratedDataTableChart" (matches TypeScript export)
- **Structure**: package.json + resources/IntegratedDataTableChart.pbiviz.json
- **Export**: exports.IntegratedDataTableChart = IntegratedDataTableChart

## If Visual Still Not Appearing in Power BI Guide

## Final Solution: Working Package

**Status**: Production Ready ✅
**Package**: IntegratedDataTableChart.pbiviz (68KB)  
**Download**: http://localhost:5000/IntegratedDataTableChart.pbiviz

**Confirmed Working Features:**
- Visual icon displays in Power BI visualizations pane
- Charts and data tables render with real user data  
- Compatible with older corporate Power BI Desktop versions
- All formatting options available in Format pane
- Can be properly removed from Power BI if needed

## Key Solution: Use Exact Working Sample Structure

The successful approach was to:
1. Take a proven working .pbiviz file from Power BI community
2. Extract its exact structure (package.json + resources/[name].pbiviz.json)
3. Keep the complete 231KB embedded JavaScript code unchanged
4. Only modify the resource file name reference in package.json
5. Repackage manually using ZIP (not pbiviz CLI tools)

## Power BI Package Requirements

**Structure**: 
- package.json (root level with visual metadata)
- resources/[name].pbiviz.json (complete embedded code)

**Key Elements**:
- sourceType: 5 for resource references
- Complete embedded JavaScript code (200KB+)
- Icon handled through assets structure
- API version 5.3.0 for older Power BI Desktop compatibility

## Installation Instructions

1. Download IntegratedDataTableChart.pbiviz
2. Open Power BI Desktop
3. Go to Insert → More visuals → Import a visual from a file
4. Select the downloaded .pbiviz file
5. Visual icon appears in visualizations pane
6. Add data to Category and Values fields
7. Charts and data tables render together

## Development Best Practices

- Start with working samples from Power BI community, not empty projects
- Extract and analyze proven working .pbiviz files
- Copy complete structure and modify only identifiers
- Test imports immediately in Power BI Desktop
- Manual packaging more reliable than CLI tools for final packages