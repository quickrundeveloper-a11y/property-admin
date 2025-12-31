# Property Admin Panel

A complete property management admin panel built with Next.js 13+ App Directory.

## Features

- **Property Management**: Full CRUD operations for properties
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Search & Filter**: Advanced search and filtering capabilities
- **Image Upload**: Support for multiple property images
- **Form Validation**: Comprehensive form validation with Zod
- **Real-time Updates**: Immediate UI updates after operations

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000/admin](http://localhost:3000/admin) in your browser

## Admin Panel Routes

- `/admin` - Dashboard overview
- `/admin/properties` - Properties list with search/filter
- `/admin/properties/new` - Add new property
- `/admin/properties/[id]` - View property details
- `/admin/properties/[id]/edit` - Edit property

## API Endpoints

- `GET /api/properties` - Get all properties with search/filter
- `POST /api/properties` - Create new property
- `GET /api/properties/[id]` - Get specific property
- `PUT /api/properties/[id]` - Update property
- `DELETE /api/properties/[id]` - Delete property

## Data Storage

Properties are stored in `data/properties.json`. The system includes:
- Automatic file creation if missing
- Data validation with Zod schemas
- Error handling for file operations

## Technology Stack

- **Framework**: Next.js 13+ with App Directory
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Data Fetching**: SWR (ready for integration)

## Sample Data

The system includes sample properties to demonstrate functionality.
You can add, edit, and delete properties through the admin interface.

## Development

The admin panel follows Next.js best practices:
- Server Components where appropriate
- Client Components for interactive features
- API Routes for backend operations
- TypeScript for type safety
- Responsive design patterns