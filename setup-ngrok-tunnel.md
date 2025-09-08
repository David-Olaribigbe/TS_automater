# Setting up ngrok Tunnel for OpenProject Testing

## Install ngrok
1. Download from https://ngrok.com/download
2. Sign up for a free account
3. Get your auth token from the dashboard

## Setup
```bash
# Install ngrok (macOS with Homebrew)
brew install ngrok/ngrok/ngrok

# Or download directly and add to PATH

# Authenticate
ngrok authtoken YOUR_AUTH_TOKEN
```

## Create Tunnel
```bash
# Create HTTPS tunnel to your OpenProject instance
ngrok http https://project.team.luminance.com:443 --host-header=project.team.luminance.com

# Or if running on a different port
ngrok http https://project.team.luminance.com:PORT --host-header=project.team.luminance.com
```

## Result
ngrok will provide a public URL like:
- `https://abc123.ngrok.io` → `https://project.team.luminance.com`

## Use in Prismatic
1. Use the ngrok URL as your OpenProject endpoint in Prismatic
2. Enable "Allow Self-Signed SSL Certificates" (ngrok uses valid certs, but your backend still has self-signed)
3. Test the connection

## Important Notes
- Free ngrok URLs change each time you restart
- Paid plans provide persistent URLs
- This is for testing only - not suitable for production

