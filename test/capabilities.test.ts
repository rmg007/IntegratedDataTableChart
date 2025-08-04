// Simple test to validate capabilities.json structure
import * as capabilities from '../capabilities.json';

describe('Capabilities Validation', () => {
    test('should define correct data roles', () => {
        expect(capabilities.dataRoles).toHaveLength(3);
        
        const categoryRole = capabilities.dataRoles.find((role: any) => role.name === 'category');
        expect(categoryRole?.kind).toBe('Grouping');
        expect(categoryRole?.displayName).toBe('Category (Axis)');

        const seriesRole = capabilities.dataRoles.find((role: any) => role.name === 'series');
        expect(seriesRole?.kind).toBe('Grouping');
        expect(seriesRole?.displayName).toBe('Series (Legend)');

        const valuesRole = capabilities.dataRoles.find((role: any) => role.name === 'values');
        expect(valuesRole?.kind).toBe('Measure');
        expect(valuesRole?.displayName).toBe('Values');
    });

    test('should define formatting objects correctly', () => {
        expect(capabilities.objects).toHaveProperty('chartSettings');
        expect(capabilities.objects).toHaveProperty('labelSettings');
        expect(capabilities.objects).toHaveProperty('tableSettings');
        expect(capabilities.objects).toHaveProperty('valueFormat');
        expect(capabilities.objects).toHaveProperty('colorPalette');
        expect(capabilities.objects).toHaveProperty('trendlineSettings');
    });

    test('should define chart type options', () => {
        const chartSettings = capabilities.objects.chartSettings;
        const chartTypeProperty = chartSettings.properties.chartType;
        
        expect(chartTypeProperty.type.enumeration).toHaveLength(4);
        expect(chartTypeProperty.type.enumeration.map((e: any) => e.value))
            .toEqual(['column', 'stackedColumn', 'line', 'combo']);
    });
});