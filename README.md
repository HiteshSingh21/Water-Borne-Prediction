# Water-Borne Spike Detector Backend

A Node.js/Express backend for detecting disease outbreaks in water-borne illnesses using anomaly detection on epidemiological data with location-based analytics and geospatial queries.

## Features

- **MongoDB Integration**: Persistent data storage with Mongoose ODM
- **JWT Authentication**: Secure user authentication with token-based sessions
- **Disease Tracking**: Monitor 6 water-borne diseases simultaneously
- **Location-Based Analytics**: Analyze disease outbreaks by geographic location
- **Outbreak Detection**: Automated anomaly detection for disease spikes with severity levels
- **Geospatial Queries**: Find nearby locations with active anomalies using Haversine formula
- **Reports & Analytics**: Comprehensive disease trend analysis with location context
- **Dashboard Data**: Aggregated disease statistics and location-based serious alerts
- **Demo API**: Real-time data for visualization with location markers

## Supported Diseases

- Cholera
- Typhoid
- Dysentery
- Hepatitis A
- Giardiasis
- Cryptosporidiosis

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB Atlas account
- npm or yarn

### Setup

1. Clone the repository
\`\`\`bash
git clone <your-repo-url>
cd water-borne-spike-detector-backend
\`\`\`

2. Install dependencies
\`\`\`bash
npm install
\`\`\`

3. Create `.env` file with your MongoDB connection string:
\`\`\`bash
cp .env.example .env
\`\`\`

4. Update `.env` with your credentials:
\`\`\`
MONGODB_URI=mongodb+srv://Spike_Detector:y0e3wuQXve2PUG19@cluster0.ogv9ijk.mongodb.net/water-borne-spike-detector
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key_here
CORS_ORIGIN=http://localhost:3000
\`\`\`

5. Seed sample data (optional):
\`\`\`bash
node scripts/seedData.js
\`\`\`

6. Start the server:
\`\`\`bash
npm run dev
\`\`\`

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication

#### Sign Up
\`\`\`
POST /api/auth/signup
Content-Type: application/json

{
  "username": "user123",
  "email": "user@example.com",
  "password": "securePassword123"
}
\`\`\`

#### Login
\`\`\`
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securePassword123"
}
\`\`\`

### Protected Endpoints (Require JWT Token)

#### Dashboard Data (All Diseases + Location Alerts)
\`\`\`
GET /api/dashboard
Authorization: Bearer <token>
\`\`\`

Response includes stats for all 6 diseases, active outbreaks, location-based serious anomalies, and trend lines with spike/probability indicators.

#### Reports
\`\`\`
GET /api/reports?startDate=2024-01-01&endDate=2024-01-31
Authorization: Bearer <token>
\`\`\`

Returns disease trends, outbreak analysis, anomaly detection results, and location-based outbreak alerts with total case counts.

#### Outbreak Trends
\`\`\`
GET /api/outbreak/trends
Authorization: Bearer <token>
\`\`\`

Provides multi-disease trend lines with RGB color coding, spike detection, location outbreak alerts, and total cases per disease.

#### All Disease Data
\`\`\`
GET /api/disease/all
Authorization: Bearer <token>
\`\`\`

Gets comprehensive data for all diseases at once.

### Location-Based Services (New)

#### List All Monitored Locations
\`\`\`
GET /api/locations
Authorization: Bearer <token>
\`\`\`

Returns all active locations with geographic data and risk levels.

#### Get Serious/Critical Anomalies
\`\`\`
GET /api/locations/alerts/serious
Authorization: Bearer <token>
\`\`\`

Returns serious and critical anomalies grouped by location and disease for quick overview.

#### Recent Location-Based Alerts
\`\`\`
GET /api/locations/alerts/recent?limit=20&severity=Serious
Authorization: Bearer <token>

Query Parameters:
- limit: Number of alerts (default: 20, max: 1000)
- severity: Filter by "Serious" or "Critical" (optional)
\`\`\`

Returns recent alerts grouped by disease showing which locations have anomalies.

#### Find Nearby Locations with Alerts
\`\`\`
GET /api/locations/nearby?latitude=12.97&longitude=77.59&radius=50
Authorization: Bearer <token>

Query Parameters:
- latitude: Your latitude (required)
- longitude: Your longitude (required)
- radius: Search radius in kilometers (default: 50, max: 5000)
\`\`\`

Uses Haversine formula to find locations within radius that have active anomalies.

#### Analyze Location Outbreak Risks
\`\`\`
GET /api/locations/analyze/:locationId
Authorization: Bearer <token>
\`\`\`

Provides detailed outbreak analysis for a specific location including:
- All serious anomalies by disease
- 30-day disease trend data with cases, spikes, and anomaly scores
- Location risk assessment

### Public Endpoints

#### Demo Data (No Auth Required)
\`\`\`
GET /api/demo/data
\`\`\`

Returns demo visualization data for all diseases including:
- Spike and probability trend lines for each disease
- Location-based alerts with coordinates
- Monitored locations with risk levels

#### Health Check
\`\`\`
GET /api/health
\`\`\`

## Data Models

### User Schema
- `username`: Unique username
- `email`: Unique email
- `password`: Hashed password
- `createdAt`: Account creation timestamp

### Disease Data Schema
- `diseaseName`: One of the 6 supported diseases
- `date`: Record date
- `totalCases`: Total cases up to this date
- `newCases`: New cases on this date
- `latitude`: Geographic latitude
- `longitude`: Geographic longitude
- `region`: Affected region
- `isSpike`: Boolean indicating spike detection
- `anomalyScore`: Numeric anomaly score
- `probability`: Probability score

### Location Schema (New)
- `locationName`: Name of monitored area
- `latitude`: Geographic latitude
- `longitude`: Geographic longitude
- `region`: Region name
- `country`: Country name
- `populationDensity`: Population density metric
- `waterQualityIndex`: Water quality score (0-100)
- `riskLevel`: Low, Medium, High, or Critical
- `isActive`: Whether location is actively monitored

### Location Alert Schema (New)
- `locationId`: Reference to Location
- `locationName`: Location name
- `diseaseName`: Disease with anomaly
- `anomalySeverity`: Minor, Moderate, Serious, or Critical
- `totalCasesInLocation`: Case count in location
- `anomalyScore`: Calculated anomaly score
- `latitude`: Geographic latitude
- `longitude`: Geographic longitude
- `isActive`: Alert status
- `alertMessage`: Human-readable alert message
- `detectionDate`: When anomaly was detected

### Outbreak Alert Schema
- `diseaseName`: Disease with outbreak
- `detectionDate`: When outbreak was detected
- `severity`: Low, Medium, High, Critical
- `affectedRegion`: Geographic area
- `totalCasesDetected`: Total cases in outbreak
- `isActive`: Current status
- `description`: Outbreak description

## Anomaly Detection Logic

Uses Z-score based method with location-specific thresholds:

\`\`\`
zScore = (currentValue - mean) / stdDev
isOutbreak = |zScore| > threshold

Location-specific threshold: 1.5 (more sensitive)
Global threshold: 2.0 (standard)

Severity Calculation:
- Anomaly Score = (Recent 7-day avg - Prior 7-day avg) / Prior 7-day avg
- Minor: 0 < score < 0.5
- Moderate: 0.5 <= score < 1.0
- Serious: 1.0 <= score < 2.0
- Critical: score >= 2.0
\`\`\`

Alerts only generated for Serious and Critical anomalies.

## Architecture

\`\`\`
src/
├── app.js                    # Express app setup
├── models/               
│   ├── User.js              # User authentication model
│   ├── DiseaseData.js       # Disease tracking model
│   ├── OutbreakAlert.js     # Outbreak alerts model
│   ├── Location.js          # Location data model (NEW)
│   └── LocationAlert.js     # Location-based alerts model (NEW)
├── routes/
│   ├── auth.js              # Auth endpoints
│   ├── dashboard.js         # Dashboard data + location alerts
│   ├── reports.js           # Reports & analysis + location alerts
│   ├── demo.js              # Demo visualization + location data
│   ├── outbreak.js          # Outbreak trends + location anomalies
│   ├── disease.js           # Disease endpoints
│   └── locations.js         # Location-based services (NEW)
├── services/
│   └── locationService.js   # Location analytics (NEW)
├── middleware/
│   ├── auth.js              # JWT middleware
│   └── errorHandler.js      # Enhanced error handling (NEW)
└── utils/
    ├── outbreakDetection.js # Detection algorithms
    ├── bugFixes.js          # Input validation utilities (NEW)
    └── validators.js        # General validation

scripts/
└── seedData.js              # Database initialization (updated)
\`\`\`

## Key Features & Improvements

1. **MongoDB Integration**: All user/disease/location data persists in MongoDB
2. **Unified Endpoints**: All endpoints return data for all 6 diseases simultaneously
3. **Enhanced Reports**: Disease trend data showing total cases, spikes, and probability
4. **Location-Based Insights**: Track diseases by geographic location with serious anomaly alerts
5. **Persistent Auth**: Login/signup data survives server restarts
6. **Geospatial Queries**: Find nearby locations with Haversine distance calculation
7. **Bug Fixes**: 10+ critical bugs fixed with comprehensive input validation
8. **Error Handling**: Robust error middleware for all edge cases

## Development

### Running in Development Mode
\`\`\`bash
npm run dev
\`\`\`

### Creating New Endpoints
1. Create route in `src/routes/`
2. Add Mongoose query logic
3. Register route in `src/app.js`

### Adding New Diseases
1. Update disease enum in `DiseaseData.js` model
2. Add disease object with RGB color in route files
3. Update disease array in utilities

### Adding New Locations
\`\`\`bash
# Manually add to Location collection or use:
node scripts/seedData.js
\`\`\`

## Production Deployment

1. Update `.env` with production MongoDB URI
2. Change `JWT_SECRET` to a secure random string
3. Set `NODE_ENV=production`
4. Set appropriate `CORS_ORIGIN` for your frontend domain
5. Deploy using PM2, Docker, or your hosting platform

## Troubleshooting

### MongoDB Connection Issues
- Verify connection string in `.env`
- Check IP whitelist in MongoDB Atlas
- Ensure network connectivity

### Authentication Errors
- Verify JWT_SECRET is set
- Check token expiration (7 days by default)
- Ensure Authorization header format: `Bearer <token>`

### CORS Errors
- Update CORS_ORIGIN in `.env` to match frontend URL
- Verify frontend is making cross-origin requests correctly

### Location Queries Returning Empty
- Ensure locations exist: `GET /api/locations`
- Check latitude/longitude bounds: -90 to 90, -180 to 180
- Verify radius parameter is in km

### Anomaly Detection Not Triggering
- Ensure disease data has at least 14 days of history
- Check anomalyScore values in database
- Verify severity thresholds in `locationService.js`

## Support

For issues or questions, please open an issue in the repository.

## License

MIT

Read this for sample Auth__



 You need authToken to verify credentials for uploading csv
 Kush: authToken :eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MDY2OTYwNTQ1YWFiZGM4MjBlMGIzOCJ9.LYyZcTAJ-aRGb95r6QviuAfPuloeeDE90eBZjRlC5x8
: paste this as key and value in devtools (inspect) application/local storage


 I will provide you with test user
 {
  "_id": {
    "$oid": "69066960545aabdc820e0b38"
  },
  "username": "Kush",
  "email": "Kush@gmail.com",
  "password": "$2b$10$iuBx1Jy0uwUBzdoch2Sw9.bfdjYcYwL1b4O3USNTiiWAjW1BYUdHC",
  "createdAt": {
    "$date": "2025-11-01T20:11:12.811Z"
  },
  "__v": 0
}