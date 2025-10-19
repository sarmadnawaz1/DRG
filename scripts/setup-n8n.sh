#!/bin/bash

# DRG n8n Setup Script
# This script sets up n8n for DRG automation workflows

set -e

echo "🚀 Setting up n8n for DRG Automation Workflows..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Create n8n directory structure
echo "📁 Creating n8n directory structure..."
mkdir -p n8n/{data,workflows,credentials,logs}
mkdir -p n8n/data/{files,workflows,credentials}

# Create docker-compose.yml for n8n
echo "🐳 Creating Docker Compose configuration..."
cat > n8n/docker-compose.yml << 'EOF'
version: '3.8'

services:
  n8n:
    image: n8nio/n8n:latest
    container_name: drg-n8n
    restart: unless-stopped
    ports:
      - "5678:5678"
    environment:
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=drg_automation_2024
      - N8N_HOST=localhost
      - N8N_PORT=5678
      - N8N_PROTOCOL=http
      - WEBHOOK_URL=http://localhost:5678/
      - GENERIC_TIMEZONE=America/Los_Angeles
      - N8N_LOG_LEVEL=info
      - N8N_METRICS=true
      - N8N_DIAGNOSTICS_ENABLED=true
    volumes:
      - ./data:/home/node/.n8n
      - ./workflows:/home/node/.n8n/workflows
      - ./credentials:/home/node/.n8n/credentials
      - ./logs:/home/node/.n8n/logs
    networks:
      - drg-network

  postgres:
    image: postgres:13
    container_name: drg-n8n-postgres
    restart: unless-stopped
    environment:
      - POSTGRES_DB=n8n
      - POSTGRES_USER=n8n
      - POSTGRES_PASSWORD=drg_n8n_db_2024
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - drg-network

  redis:
    image: redis:7-alpine
    container_name: drg-n8n-redis
    restart: unless-stopped
    networks:
      - drg-network

volumes:
  postgres_data:

networks:
  drg-network:
    driver: bridge
EOF

# Create environment file
echo "⚙️ Creating environment configuration..."
cat > n8n/.env << 'EOF'
# DRG n8n Environment Configuration
N8N_BASIC_AUTH_ACTIVE=true
N8N_BASIC_AUTH_USER=admin
N8N_BASIC_AUTH_PASSWORD=drg_automation_2024
N8N_HOST=localhost
N8N_PORT=5678
N8N_PROTOCOL=http
WEBHOOK_URL=http://localhost:5678/
GENERIC_TIMEZONE=America/Los_Angeles
N8N_LOG_LEVEL=info
N8N_METRICS=true
N8N_DIAGNOSTICS_ENABLED=true

# Database Configuration
DB_TYPE=postgresdb
DB_POSTGRESDB_HOST=postgres
DB_POSTGRESDB_PORT=5432
DB_POSTGRESDB_DATABASE=n8n
DB_POSTGRESDB_USER=n8n
DB_POSTGRESDB_PASSWORD=drg_n8n_db_2024

# Redis Configuration
QUEUE_BULL_REDIS_HOST=redis
QUEUE_BULL_REDIS_PORT=6379
EOF

# Create startup script
echo "📝 Creating startup script..."
cat > n8n/start.sh << 'EOF'
#!/bin/bash

echo "🚀 Starting DRG n8n Automation Platform..."

# Check if containers are already running
if docker-compose ps | grep -q "Up"; then
    echo "⚠️  n8n is already running. Stopping first..."
    docker-compose down
fi

# Start the services
echo "🐳 Starting Docker containers..."
docker-compose up -d

# Wait for n8n to be ready
echo "⏳ Waiting for n8n to be ready..."
sleep 10

# Check if n8n is accessible
if curl -s http://localhost:5678 > /dev/null; then
    echo "✅ n8n is running successfully!"
    echo "🌐 Access n8n at: http://localhost:5678"
    echo "👤 Username: admin"
    echo "🔑 Password: drg_automation_2024"
    echo ""
    echo "📋 Next steps:"
    echo "1. Open http://localhost:5678 in your browser"
    echo "2. Log in with the credentials above"
    echo "3. Import DRG workflow templates"
    echo "4. Configure API credentials"
    echo "5. Test your first automation"
else
    echo "❌ n8n failed to start. Check the logs:"
    echo "docker-compose logs n8n"
fi
EOF

chmod +x n8n/start.sh

# Create stop script
echo "📝 Creating stop script..."
cat > n8n/stop.sh << 'EOF'
#!/bin/bash

echo "🛑 Stopping DRG n8n Automation Platform..."

docker-compose down

echo "✅ n8n has been stopped."
EOF

chmod +x n8n/stop.sh

# Create backup script
echo "📝 Creating backup script..."
cat > n8n/backup.sh << 'EOF'
#!/bin/bash

BACKUP_DIR="../backups/n8n"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="n8n_backup_${DATE}.tar.gz"

echo "💾 Creating n8n backup..."

mkdir -p "$BACKUP_DIR"

# Create backup of n8n data
tar -czf "${BACKUP_DIR}/${BACKUP_FILE}" \
    --exclude='./data/files' \
    ./data ./workflows ./credentials

echo "✅ Backup created: ${BACKUP_DIR}/${BACKUP_FILE}"

# Keep only last 7 backups
cd "$BACKUP_DIR"
ls -t n8n_backup_*.tar.gz | tail -n +8 | xargs -r rm

echo "🧹 Old backups cleaned up (keeping last 7)"
EOF

chmod +x n8n/backup.sh

# Create restore script
echo "📝 Creating restore script..."
cat > n8n/restore.sh << 'EOF'
#!/bin/bash

if [ -z "$1" ]; then
    echo "❌ Usage: $0 <backup_file>"
    echo "Available backups:"
    ls -la ../backups/n8n/n8n_backup_*.tar.gz 2>/dev/null || echo "No backups found"
    exit 1
fi

BACKUP_FILE="$1"

if [ ! -f "$BACKUP_FILE" ]; then
    echo "❌ Backup file not found: $BACKUP_FILE"
    exit 1
fi

echo "🔄 Restoring n8n from backup: $BACKUP_FILE"

# Stop n8n
docker-compose down

# Restore data
tar -xzf "$BACKUP_FILE"

echo "✅ Restore completed. Starting n8n..."
docker-compose up -d

echo "🌐 n8n should be accessible at: http://localhost:5678"
EOF

chmod +x n8n/restore.sh

# Create health check script
echo "📝 Creating health check script..."
cat > n8n/health-check.sh << 'EOF'
#!/bin/bash

echo "🏥 Checking DRG n8n Health..."

# Check if containers are running
if ! docker-compose ps | grep -q "Up"; then
    echo "❌ n8n containers are not running"
    exit 1
fi

# Check if n8n is accessible
if curl -s http://localhost:5678 > /dev/null; then
    echo "✅ n8n is accessible"
else
    echo "❌ n8n is not accessible"
    exit 1
fi

# Check database connection
if docker-compose exec -T postgres pg_isready -U n8n > /dev/null 2>&1; then
    echo "✅ Database is healthy"
else
    echo "❌ Database connection failed"
    exit 1
fi

# Check Redis connection
if docker-compose exec -T redis redis-cli ping > /dev/null 2>&1; then
    echo "✅ Redis is healthy"
else
    echo "❌ Redis connection failed"
    exit 1
fi

echo "🎉 All systems healthy!"
EOF

chmod +x n8n/health-check.sh

# Create README for n8n setup
echo "📝 Creating n8n README..."
cat > n8n/README.md << 'EOF'
# DRG n8n Automation Platform

This directory contains the n8n automation platform setup for Desantis Realty Group.

## Quick Start

1. **Start n8n:**
   ```bash
   ./start.sh
   ```

2. **Access n8n:**
   - URL: http://localhost:5678
   - Username: admin
   - Password: drg_automation_2024

3. **Stop n8n:**
   ```bash
   ./stop.sh
   ```

## Directory Structure

- `data/` - n8n data and workflows
- `workflows/` - Workflow templates and exports
- `credentials/` - API credentials and configurations
- `logs/` - Application logs
- `docker-compose.yml` - Docker configuration
- `.env` - Environment variables

## Scripts

- `start.sh` - Start n8n platform
- `stop.sh` - Stop n8n platform
- `backup.sh` - Create backup of workflows and data
- `restore.sh <backup_file>` - Restore from backup
- `health-check.sh` - Check system health

## Security Notes

- Change default passwords in production
- Use environment variables for sensitive data
- Regularly backup workflows and credentials
- Monitor access logs

## Troubleshooting

### Common Issues

1. **Port 5678 already in use:**
   ```bash
   sudo lsof -i :5678
   # Kill the process or change port in docker-compose.yml
   ```

2. **Database connection issues:**
   ```bash
   docker-compose logs postgres
   ```

3. **n8n not accessible:**
   ```bash
   docker-compose logs n8n
   ```

### Logs

View logs for specific services:
```bash
docker-compose logs n8n
docker-compose logs postgres
docker-compose logs redis
```

## Backup & Restore

### Create Backup
```bash
./backup.sh
```

### Restore from Backup
```bash
./restore.sh ../backups/n8n/n8n_backup_YYYYMMDD_HHMMSS.tar.gz
```

## Development

### Update n8n Version
1. Edit `docker-compose.yml`
2. Change image version
3. Run `docker-compose pull`
4. Run `docker-compose up -d`

### Add New Workflows
1. Create workflow in n8n UI
2. Export workflow to `workflows/` directory
3. Update documentation

## Production Deployment

For production deployment:
1. Change all default passwords
2. Use proper SSL certificates
3. Set up proper backup schedule
4. Configure monitoring and alerting
5. Use environment-specific configurations
EOF

echo "✅ n8n setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Navigate to the n8n directory: cd n8n"
echo "2. Start n8n: ./start.sh"
echo "3. Access n8n at: http://localhost:5678"
echo "4. Import DRG workflow templates from ../automations/"
echo "5. Configure API credentials"
echo ""
echo "🔐 Default credentials:"
echo "   Username: admin"
echo "   Password: drg_automation_2024"
echo ""
echo "⚠️  Remember to change default passwords in production!"
