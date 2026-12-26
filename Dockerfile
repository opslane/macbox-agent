# Runs the macbox MCP server over stdio. Used by Glama to start the server and list its tools.
# Tools that touch a Mac need MACBOX_API_KEY (from a macbox signup); listing tools does not.
FROM node:22-slim
# macbox asks Git which files a project's .gitignore leaves out, and stops without it.
RUN apt-get update && apt-get install -y --no-install-recommends git && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY npm/ ./
# Download the Linux CLI now, so the server starts at once.
RUN node bin/macbox.js --version
ENTRYPOINT ["node", "/app/bin/macbox.js", "mcp"]
