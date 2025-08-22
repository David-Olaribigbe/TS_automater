// Basic test to verify Jest setup and component structure
import component from '../index';

describe('OpenProject Component', () => {
  it('should be defined', () => {
    expect(component).toBeDefined();
  });

  it('should have correct component metadata', () => {
    expect(component.key).toBe('openproject');
    expect(component.display.label).toBe('OpenProject');
    expect(component.display.category).toBe('Application Connectors');
    expect(component.public).toBe(false);
  });

  it('should have proper component structure', () => {
    expect(component.display.description).toContain('OpenProject API v3');
    expect(component.display.iconPath).toBe('icon.png');
  });
});
