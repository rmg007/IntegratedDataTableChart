# Power BI Custom Visual Import Instructions

## Step-by-Step Import Process

1. **Download the Visual**
   - Get `IntegratedDataTableChart_WITH_ICON.pbiviz` from http://localhost:5000/
   - File size should be ~68KB

2. **Open Power BI Desktop**
   - Ensure you have Power BI Desktop (not Power BI Service)
   - Version should support custom visuals (most recent versions do)

3. **Import Process**
   - Go to **Insert** tab in ribbon
   - Click **More visuals** (puzzle piece icon)
   - Select **Import a visual from a file**
   - Browse and select the downloaded `.pbiviz` file
   - Click **Open**

4. **Verification**
   - Look for the visual icon in the Visualizations pane
   - Icon should appear as a custom visual
   - If successful, you'll see "IntegratedDataTableChart" in the visuals list

## Common Issues & Solutions

### Issue: "Invalid custom visual" error
**Solution**: The package structure is now fixed with proper visualClassName matching

### Issue: Visual imports but doesn't appear in list
**Causes**:
- Power BI Desktop version too old (needs custom visual support)
- Corporate environment blocking custom visuals
- File corruption during download

**Solutions**:
1. Update Power BI Desktop to latest version
2. Check corporate IT policies for custom visual restrictions
3. Re-download the .pbiviz file

### Issue: Visual appears but doesn't work with data
**Solution**: 
1. Add data to **Category** field (for X-axis)
2. Add data to **Values** field (for Y-axis/measures)
3. Ensure data types are compatible (text for categories, numbers for values)

## Compatibility Notes
- **API Version**: 4.7.0 (compatible with older Power BI Desktop versions)
- **Target Environments**: Corporate and personal Power BI Desktop
- **Dependencies**: D3.js v7 (embedded in package)

## Testing Data Structure
The visual expects:
- **Categories**: Text values for chart X-axis
- **Values**: Numeric values for chart data points
- **Optional Series**: For multiple data series/legend

## Support
If issues persist, the visual package has been recreated from scratch with proper naming consistency and should work with standard Power BI Desktop installations.