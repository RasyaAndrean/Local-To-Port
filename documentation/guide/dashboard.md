# Dashboard Guide

Learn how to use the LTP Bridge dashboard for monitoring and managing your tunnels.

## Overview

The LTP Bridge dashboard provides a comprehensive view of your tunnel status, statistics, and recent activity. Access it through the Command Palette or by clicking the status bar indicator.

## Opening the Dashboard

### Method 1: Command Palette
1. Open Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`)
2. Type "LTP: Open Dashboard"
3. Press Enter

### Method 2: Status Bar
1. Locate the LTP status indicator in the status bar
2. Click on the status indicator (e.g., `🌐 LTP: abc123.ltp.dev`)
3. Dashboard will open automatically

### Method 3: Activity Bar
1. Look for the LTP Bridge icon in the Activity Bar
2. Click the icon to reveal the tunnel status view
3. Interact with tunnel controls from here

## Dashboard Interface

### Main Status Panel
The top section shows critical tunnel information:

#### Tunnel Status
- **Status**: Current state (Active, Connecting, Error, Stopped)
- **Public URL**: Your public tunnel URL (click to copy)
- **Local Port**: Currently forwarded port
- **Connection Time**: How long the tunnel has been active

#### Control Buttons
- **Start Tunnel**: Begin a new tunnel connection
- **Stop Tunnel**: Terminate the current connection
- **Copy URL**: Copy public URL to clipboard

### Recent Requests Panel
Shows the most recent requests received through your tunnel:

#### Request Information
- **Method**: HTTP method (GET, POST, PUT, etc.)
- **Path**: Requested URL path
- **Timestamp**: When the request occurred
- **Remote Address**: Originating IP address (may be masked for privacy)

#### Request Details
- Expand requests to see more information
- View headers and basic request information
- Monitor request patterns and frequency

### Statistics Panel
Real-time statistics about your tunnel:

#### Connection Metrics
- **Active Connections**: Currently open connections
- **Total Requests**: Requests served since tunnel started
- **Data Transferred**: Total bytes sent/received
- **Average Response Time**: Average time to serve requests

#### Performance Indicators
- Visual representations of traffic patterns
- Connection health indicators
- Bandwidth utilization graphs

## Using Dashboard Controls

### Starting a Tunnel
1. Click the "Start Tunnel" button
2. The button will disable and status will change
3. Wait for the status to show "Active"
4. The public URL will appear in the dashboard

### Stopping a Tunnel
1. Ensure tunnel is currently active
2. Click the "Stop Tunnel" button
3. The button will disable during shutdown
4. Status will change to "Stopped"
5. Control buttons will update accordingly

### Copying the URL
1. Verify tunnel is active and URL is displayed
2. Click the "Copy URL" button
3. Success message will confirm copy
4. URL is now available in clipboard

## Dashboard Features

### Real-Time Updates
The dashboard updates automatically:
- Status changes reflect immediately
- Statistics update continuously
- Recent requests appear as they occur
- Connection metrics refresh periodically

### Persistent State
- Dashboard maintains state when hidden
- Information persists between sessions
- Last tunnel status preserved
- Configuration settings remembered

### Responsive Design
- Adapts to different screen sizes
- Maintains readability on small screens
- Touch-friendly controls
- Keyboard navigation support

## Dashboard Customization

### Theme Adaptation
The dashboard automatically adapts to your VSCode theme:
- Light theme: Light backgrounds with dark text
- Dark theme: Dark backgrounds with light text
- High contrast: Enhanced contrast for accessibility
- Custom themes: Inherits VSCode theme colors

### Layout Options
Currently, the dashboard uses a fixed layout optimized for tunnel monitoring. Future versions may include:
- Collapsible panels
- Customizable widgets
- Multiple view modes
- Exportable reports

## Dashboard Limitations

### Data Persistence
- Request history is temporary
- Statistics reset when tunnel stops
- No permanent storage of request data
- Data is kept in memory only

### Privacy Considerations
- Request data is processed locally
- No external analytics collection
- IP addresses may be obfuscated
- Sensitive data is not stored

### Performance Impact
- Dashboard runs in webview (minimal impact)
- Statistics collection is lightweight
- Real-time updates are optimized
- Resource usage is minimal

## Troubleshooting Dashboard Issues

### Dashboard Won't Open
**Symptoms**: Command executes but dashboard doesn't appear

**Solutions**:
1. Check VSCode console for errors
2. Reload VSCode window (`Ctrl+Shift+P` → "Developer: Reload Window")
3. Verify extension is properly installed
4. Check VSCode webview settings

### Information Not Updating
**Symptoms**: Dashboard shows stale information

**Solutions**:
1. Verify tunnel is still active
2. Check the status bar for accurate status
3. Close and reopen the dashboard
4. Restart the tunnel connection

### Controls Not Responding
**Symptoms**: Buttons don't respond to clicks

**Solutions**:
1. Ensure tunnel is in correct state for action
2. Check VSCode console for errors
3. Try using Command Palette equivalents
4. Restart VSCode if issue persists

## Best Practices

### Monitoring
- Regularly check dashboard during development
- Monitor request patterns for anomalies
- Verify tunnel status before sharing URL
- Watch for unexpected traffic

### Security
- Don't leave sensitive data accessible indefinitely
- Monitor who has access to your public URL
- Stop tunnels when not actively needed
- Be aware of public nature of tunnel URLs

### Performance
- Watch for unusual traffic patterns
- Monitor response times
- Check data transfer amounts
- Be mindful of bandwidth limits

## Keyboard Navigation

The dashboard supports keyboard navigation:
- Tab through interactive elements
- Enter to activate buttons
- Arrow keys for scrolling
- Escape to close dialogs

## Accessibility

### Screen Reader Support
- Proper ARIA labels on interactive elements
- Semantic HTML structure
- Keyboard navigation support
- Focus management

### High Contrast Mode
- Enhanced contrast ratios
- Clear visual indicators
- Distinguishable elements
- Accessible color schemes

## Advanced Dashboard Usage

### Using with Multiple Projects
- Manage different tunnels for different projects
- Use descriptive subdomain names
- Track project-specific statistics
- Organize dashboard usage by project

### Integration with Development Workflow
- Open dashboard during active development
- Monitor webhook deliveries
- Track API usage patterns
- Debug connection issues visually

## Future Dashboard Features

Planned enhancements include:
- Historical statistics
- Exportable reports
- Customizable widgets
- Advanced filtering options
- Request replay functionality
- Team collaboration features

## Summary

The LTP Bridge dashboard provides essential monitoring and control capabilities for your tunnels. Use it to:
- Monitor tunnel status and health
- Track request patterns and statistics
- Control tunnel state with simple buttons
- Verify tunnel functionality
- Debug connectivity issues
- Maintain awareness of public access to your local server