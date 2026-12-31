# Render Backend Deployment

Type: Reconstructed development conversation

User: How do I deploy the backend on Render?

Assistant: Configure the Render service with the correct repository and server directory.

Suggested settings:
- Root Directory: server
- Build Command: npm install
- Start Command: npm start

Configure CLIENT_URL with the deployed frontend origin and NODE_ENV as production.

Render provides the PORT environment variable automatically.

Verify the health endpoint after deployment.
