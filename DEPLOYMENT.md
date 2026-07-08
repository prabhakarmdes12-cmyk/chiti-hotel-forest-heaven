# Deployment & Setup Guide

## Local Development Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- PostgreSQL 12+
- Git

### Installation Steps

1. **Clone/Setup Repository**
```bash
cd forest-haven-retreat
npm install
```

2. **Configure Environment Variables**
Create a `.env` file in the root directory:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/forest_haven
```

3. **Setup Database**
```bash
# Create PostgreSQL database
createdb forest_haven

# Push schema to database
npx drizzle-kit push
```

4. **Run Development Server**
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Deployment

### Build for Production
```bash
npm run build
npm start
```

### Type Checking & Validation
```bash
# Type generation
npx next typegen

# TypeScript compilation check
npm exec tsc -- --noEmit

# Production build
npm run build
```

### Deployment Platforms

#### Vercel (Recommended)
1. Connect GitHub repository to Vercel
2. Set environment variables in project settings
3. Deploy automatically on push to main branch

**Environment Variables in Vercel:**
- `DATABASE_URL` - PostgreSQL connection string

#### Docker Deployment
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t forest-haven .
docker run -p 3000:3000 -e DATABASE_URL=... forest-haven
```

#### AWS Deployment
1. Use AWS Amplify for static hosting
2. Use RDS for PostgreSQL database
3. Configure CI/CD with GitHub Actions

#### Manual Server Deployment
1. Install Node.js on server
2. Clone repository
3. Set environment variables
4. Run `npm install && npm run build`
5. Use PM2 for process management:
```bash
npm install -g pm2
pm2 start npm --name "forest-haven" -- start
pm2 save
```

## Database Setup & Management

### Initial Schema Creation
```bash
npx drizzle-kit push
```

### Database Migrations
1. Update schema in `src/db/schema.ts`
2. Run: `npx drizzle-kit push`
3. Verify data integrity

### Sample Data Insertion
```sql
INSERT INTO rooms (name, slug, type, description, capacity, base_price)
VALUES (
  'Forest View Suite',
  'forest-view-suite',
  'Suite',
  'Spacious suite with panoramic forest views',
  4,
  '8500'
);
```

### Database Backup
```bash
# Backup
pg_dump forest_haven > backup.sql

# Restore
psql forest_haven < backup.sql
```

## Performance Optimization

### Build Optimization
- Static site generation (SSG) for static pages
- Server-side rendering (SSR) for dynamic pages
- Image optimization with next/image
- CSS minification with Tailwind

### Runtime Optimization
- Connection pooling for database
- Caching headers for static assets
- CDN for static content delivery
- Browser caching configuration

### Monitoring & Logging
```bash
# Production logs
npm logs

# Error tracking (integrate Sentry)
SENTRY_DSN=your_sentry_dsn
```

## Security Best Practices

### Environment Variables
- Never commit `.env` to Git
- Use `.env.local` for local development
- Use platform secrets for production

### Database Security
- Use strong PostgreSQL passwords
- Enable SSL connections
- Regular backups
- Least privilege access

### API Security
- CORS configuration
- Rate limiting (use middleware)
- Input validation
- SQL injection prevention (Drizzle handles this)

### SSL/HTTPS
- Enable SSL in production
- Use Let's Encrypt for free certificates
- Redirect HTTP to HTTPS

## Monitoring & Analytics

### Health Check
```bash
# Verify application health
curl http://localhost:3000/api/health
```

### Application Monitoring
1. **Vercel Analytics** - Built-in with Vercel
2. **Sentry** - Error tracking
3. **LogRocket** - Session replay
4. **Google Analytics** - User behavior

### Database Monitoring
```bash
# Check PostgreSQL connections
psql -c "SELECT count(*) FROM pg_stat_activity;"

# Monitor slow queries
log_min_duration_statement = 1000
```

## Continuous Integration/Deployment

### GitHub Actions Example
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm test
      - name: Deploy
        run: npm run deploy
```

## Scaling Considerations

### Horizontal Scaling
- Use load balancer (Nginx, HAProxy)
- Database connection pooling
- Redis caching layer
- CDN for static assets

### Database Scaling
- Read replicas for queries
- Connection pooling
- Query optimization
- Indexing strategy

### Caching Strategy
- Browser caching for static files
- Server-side caching with Redis
- CDN caching
- Query result caching

## Cost Optimization

### Hosting
- **Vercel**: ~$20-50/month for Production
- **AWS**: Varies, estimate ~$50-200/month
- **Self-hosted**: Server cost only

### Database
- **Managed PostgreSQL**: ~$15-100/month
- **Self-hosted**: Server cost + maintenance

### Tools & Services
- **Domain**: ~$10-15/year
- **Email**: ~$5-10/month (SendGrid)
- **Analytics**: Free-Paid options

## Troubleshooting

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next

# Clean dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

### Database Connection Issues
```bash
# Test connection
psql $DATABASE_URL -c "SELECT NOW();"

# Check connection string format
postgresql://username:password@host:port/database
```

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Memory Issues
```bash
# Increase Node.js memory limit
NODE_OPTIONS="--max_old_space_size=4096" npm run build
```

## Maintenance Tasks

### Daily
- Monitor error logs
- Check uptime status
- Verify backups

### Weekly
- Update dependencies
- Performance review
- Security patches

### Monthly
- Database optimization
- Log file cleanup
- Cost review
- Traffic analysis

### Quarterly
- Major updates
- Performance audit
- Security assessment
- Feature planning

## Rollback Procedure

### Quick Rollback
```bash
# Using Git
git revert <commit-hash>
git push

# Automatic deployment triggers
```

### Database Rollback
```bash
# Restore from backup
psql forest_haven < backup_date.sql
```

## Contact & Support

For deployment support:
- **Email**: devops@foresthavenretreat.com
- **Documentation**: See README.md and FEATURES.md
- **Issues**: GitHub Issues

---

Last Updated: January 2024
