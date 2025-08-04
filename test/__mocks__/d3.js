// Mock D3 for Jest tests
module.exports = {
    select: jest.fn(() => ({
        selectAll: jest.fn(() => ({ remove: jest.fn() })),
        append: jest.fn(() => ({
            attr: jest.fn().mockReturnThis(),
            style: jest.fn().mockReturnThis(),
            text: jest.fn().mockReturnThis()
        })),
        node: jest.fn(() => ({ clientWidth: 800, clientHeight: 400 }))
    })),
    scaleLinear: jest.fn(() => ({
        domain: jest.fn().mockReturnThis(),
        range: jest.fn().mockReturnThis()
    })),
    scaleBand: jest.fn(() => ({
        domain: jest.fn().mockReturnThis(),
        range: jest.fn().mockReturnThis(),
        padding: jest.fn().mockReturnThis(),
        bandwidth: jest.fn(() => 50)
    })),
    axisBottom: jest.fn(),
    axisLeft: jest.fn(),
    line: jest.fn(() => ({
        x: jest.fn().mockReturnThis(),
        y: jest.fn().mockReturnThis(),
        curve: jest.fn().mockReturnThis()
    })),
    max: jest.fn((array, accessor) => {
        if (accessor) {
            return Math.max(...array.map(accessor));
        }
        return Math.max(...array);
    }),
    stack: jest.fn(),
    range: jest.fn(),
    curveLinear: 'linear'
};