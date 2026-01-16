# Camera Management Dashboard

A modern React-based web application for managing and monitoring cameras with real-time status updates, health indicators, and advanced filtering capabilities.

## Features

- 📹 **Camera Management**: View and manage multiple cameras in a table format
- 🔍 **Search Functionality**: Search cameras by name or location
- 🎯 **Advanced Filtering**: Filter cameras by location and status
- 📊 **Health Monitoring**: Display cloud and device health indicators with color-coded grades (A, B, C)
- ✅ **Status Management**: Toggle camera status (Active/Inactive) and online/offline states
- 📄 **Pagination**: Navigate through large camera lists with customizable items per page
- 🎨 **Modern UI**: Clean and responsive design with intuitive user interface

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 16.x or higher)
- **npm** (version 7.x or higher) or **yarn**

You can check your versions by running:
```bash
node --version
npm --version
```

## Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:
```bash
cd my-app
```

2. **Install dependencies**:
```bash
npm install
```

This will install all required packages including:
- React 18.3.1
- React DOM 18.3.1
- Axios 1.7.9
- Vite 7.2.4 (build tool)
- dotenv 17.2.3

## Environment Variables Setup

The application requires API credentials to fetch camera data. Create a `.env` file in the `my-app` directory with the following variables:

```env
VITE_WOBOT_ENDPOINT=https://api-app-staging.wobot.ai/app/v1/cameras
VITE_WOBOT_API_TOKEN=your_api_token_here
```

**Important Notes:**
- Environment variables in Vite must be prefixed with `VITE_` to be accessible in the application
- Never commit your `.env` file to version control
- Replace `your_api_token_here` with your actual API token

## Running the Application

### Development Mode

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is occupied).

The development server includes:
- Hot Module Replacement (HMR) for instant updates
- Fast refresh for React components
- Source maps for debugging

### Preview Production Build

To preview the production build locally:
```bash
npm run build
npm run preview
```

## Building for Production

Create an optimized production build:
```bash
npm run build
```

The build output will be in the `dist` directory, ready for deployment to any static hosting service.

## Project Structure

```
my-app/
├── public/                 # Static assets (SVG icons, images)
│   ├── brand-logo.svg
│   ├── Cloud.svg
│   ├── Edge.svg
│   ├── Online.svg
│   └── ...
├── src/
│   ├── components/         # React components
│   │   ├── CameraTable.jsx    # Main camera table with pagination
│   │   ├── FiltersSection.jsx # Location and status filters
│   │   ├── HeaderSection.jsx  # Page header with search
│   │   └── Pagination.jsx     # Pagination controls
│   ├── api.js             # API integration functions
│   ├── main.jsx           # Application entry point
│   ├── page.jsx           # Main page component
│   └── style.css          # Global styles
├── dist/                  # Production build output
├── index.html            # HTML template
├── package.json          # Dependencies and scripts
└── .env                  # Environment variables (create this)
```

## Technologies Used

- **React 18.3.1**: UI library for building user interfaces
- **Vite 7.2.4**: Next-generation frontend build tool
- **Axios 1.7.9**: HTTP client for API requests
- **CSS3**: Custom styling with modern design patterns

## Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build locally

## API Integration

The application integrates with the Wobot AI API for:
- Fetching camera data (`GET /app/v1/cameras`)
- Updating camera status (`PUT /app/v1/update/camera/status`)

All API requests require authentication via Bearer token in the Authorization header.

## Features in Detail

### Camera Table
- Displays camera information in a structured table format
- Shows camera name, device type, health indicators, location, recorder, tasks, and status
- Supports row selection via checkboxes
- Color-coded status indicators (green for Active, red for Inactive)

### Health Indicators
- **Cloud Health**: Displays cloud service health grade (A, B, C)
- **Device Health**: Shows device health grade
- Color coding:
  - Grade A: Green (#029262)
  - Grade B/C: Orange (#FF7E17)
  - No grade: Gray (#CED4DA)

### Filtering & Search
- **Search**: Real-time search by camera name or location
- **Location Filter**: Filter cameras by specific location
- **Status Filter**: Filter by Active/Inactive status

### Pagination
- Configurable items per page (default: 10)
- Page navigation controls
- Displays current page information

## Troubleshooting

### Common Issues

1. **API Token Error**: 
   - Ensure `.env` file exists with correct `VITE_WOBOT_API_TOKEN`
   - Restart the development server after creating/updating `.env`

2. **Port Already in Use**:
   - Vite will automatically try the next available port
   - Or specify a custom port: `npm run dev -- --port 3000`

3. **Module Not Found**:
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

4. **Build Errors**:
   - Ensure all environment variables are set
   - Check that all dependencies are installed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is private and proprietary.

## Support

For issues or questions, please contact the development team.

---

**Note**: Make sure to keep your API tokens secure and never expose them in client-side code or version control.

