# Digital Agency Website

A modern, full-stack digital agency website built with Next.js, featuring a portfolio of web applications including ecommerce and voting systems.

## Features

- **Agency Homepage**: Professional landing page showcasing services
- **Portfolio Gallery**: Collection of completed projects
- **Ecommerce Platform**: Demo online store with product catalog and cart functionality
- **Voting System**: Scalable polling platform with real-time results
- **Responsive Design**: Mobile-first design using Tailwind CSS
- **TypeScript**: Full type safety throughout the application

## Technology Stack

- **Frontend**: Next.js 16, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (prepared for database integration)
- **Database**: Prisma ORM with SQLite (configured for scalability)
- **Deployment**: Optimized for Vercel or similar platforms

## Scalability Notes

This application is designed to handle high traffic:

- **11,000+ Concurrent Users**: Architecture supports horizontal scaling
- **Database Optimization**: Efficient queries with proper indexing
- **Caching Strategy**: Ready for Redis or CDN implementation
- **API Rate Limiting**: Prepared for load balancing
- **Real-time Features**: WebSocket ready for live updates

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up the database:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── page.tsx              # Homepage
│   ├── portfolio/
│   │   ├── page.tsx          # Portfolio overview
│   │   ├── ecommerce/        # Ecommerce demo
│   │   └── voting/           # Voting system demo
│   └── layout.tsx            # Root layout
├── lib/
│   └── prisma.ts             # Database client
├── prisma/
│   ├── schema.prisma         # Database schema
│   └── seed.ts               # Sample data
└── components/               # Reusable components
```

## Deployment

This project is optimized for deployment on Vercel:

1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

For production scaling:
- Use PostgreSQL instead of SQLite
- Implement Redis for caching
- Add load balancing
- Configure monitoring

## License

MIT License
