# Complete Backend API - All Endpoints & Keys

## 📋 Complete API Reference

### 1. Dashboard Endpoints

#### Get Dashboard Statistics
```
GET /api/dashboard
```

**Response:**
```json
{
  "totalProjects": 24,
  "verifiedCredits": 48500,
  "pendingReports": 12,
  "creditsSold": 15200
}
```

---

### 2. Projects Endpoints

#### Get All Projects
```
GET /api/projects
```

**Response Array of:**
```json
{
  "id": 1,
  "name": "string",
  "type": "Mangrove|Seagrass|Wetland",
  "location": "string",
  "area": "number (hectares)",
  "carbon": "number (tCO2e)",
  "status": "Verified|Pending|Rejected",
  "description": "string",
  "coordinates": {
    "lat": "number",
    "lng": "number"
  },
  "startDate": "YYYY-MM-DD",
  "endDate": "YYYY-MM-DD",
  "owner": "string",
  "documentationProvided": "boolean"
}
```

#### Get Single Project
```
GET /api/projects/:id
```

#### Create Project (Admin)
```
POST /api/projects
```

**Request Body:**
```json
{
  "name": "string",
  "type": "Mangrove|Seagrass|Wetland",
  "location": "string",
  "area": "number",
  "carbon": "number",
  "status": "Verified|Pending",
  "description": "string",
  "coordinates": {
    "lat": "number",
    "lng": "number"
  },
  "startDate": "YYYY-MM-DD",
  "endDate": "YYYY-MM-DD",
  "owner": "string"
}
```

#### Update Project
```
PUT /api/projects/:id
```

#### Register Project (User Form) ⭐ NEW
```
POST /api/register-project
```

**Request Body - Form Keys:**
```json
{
  "projectName": "string (required)",
  "latitude": "number (-90 to 90, required)",
  "longitude": "number (-180 to 180, required)",
  "coastalType": "mangrove|seagrass|wetland (required)",
  "area": "number (hectares, required)",
  "carbonStorage": "number (tCO2e, required)",
  "documentation": "string (filename, optional)"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Project registered successfully! Your submission is now pending verification.",
  "project": {
    "id": 6,
    "name": "user provided projectName",
    "type": "capitalized coastalType",
    "location": "Pending Verification",
    "area": "number",
    "carbon": "number",
    "status": "Pending",
    "description": "Registered project: projectName",
    "coordinates": {
      "lat": "number",
      "lng": "number"
    },
    "startDate": "YYYY-MM-DD",
    "endDate": "YYYY-MM-DD (1 year from now)",
    "owner": "User Registered",
    "documentationProvided": "boolean"
  }
}
```

---

### 3. Carbon Credits Endpoints

#### Get All Credits
```
GET /api/credits
```

**Response Array of:**
```json
{
  "id": "uuid",
  "projectName": "string",
  "creditId": "BCR-YYYY-###",
  "ownerWallet": "0x...",
  "transactionHash": "0x...",
  "amount": "number (tCO2e)",
  "issuedDate": "YYYY-MM-DD"
}
```

#### Get Single Credit
```
GET /api/credits/:id
```

#### Create Credit (Admin)
```
POST /api/credits
```

**Request Body:**
```json
{
  "projectName": "string",
  "creditId": "string",
  "ownerWallet": "string",
  "transactionHash": "string",
  "amount": "number",
  "issuedDate": "YYYY-MM-DD"
}
```

#### Transfer Credits (User Form) ⭐ NEW
```
POST /api/transfer-credits
```

**Request Body - Form Keys:**
```json
{
  "recipientWallet": "0x742d35Cc6634C0532925a3b844Bc830e61b4c7e0 (required)",
  "amount": "number (1-33300, required)"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully transferred {amount} credits to {wallet}...",
  "transfer": {
    "id": "uuid",
    "from": "0x742d35Cc6634C0532925a3b844Bc830e61b4c7e0",
    "to": "recipientWallet",
    "amount": "number",
    "transactionHash": "0x...",
    "date": "ISO 8601",
    "status": "Completed"
  },
  "transactionHash": "0x..."
}
```

---

### 4. MRV Reports Endpoints

#### Get All Reports
```
GET /api/mrv-reports
```

**Response Array of:**
```json
{
  "id": 1,
  "projectName": "string",
  "reportPeriod": "Q# YYYY",
  "submittedDate": "YYYY-MM-DD",
  "status": "Verified|Pending|Rejected",
  "measuredCarbon": "number (tCO2e)",
  "verificationScore": "number (0-100)",
  "details": {
    "methodology": "string",
    "samplingArea": "string",
    "dataPoints": "number"
  }
}
```

#### Get Single Report
```
GET /api/mrv-reports/:id
```

#### Create Report (Admin)
```
POST /api/mrv-reports
```

**Request Body:**
```json
{
  "projectName": "string",
  "reportPeriod": "string",
  "submittedDate": "YYYY-MM-DD",
  "status": "Verified|Pending|Rejected",
  "measuredCarbon": "number",
  "verificationScore": "number",
  "details": {
    "methodology": "string",
    "samplingArea": "string",
    "dataPoints": "number"
  }
}
```

#### Update Report
```
PUT /api/mrv-reports/:id
```

#### Submit MRV Report (User Form) ⭐ NEW
```
POST /api/submit-mrv-report
```

**Request Body - Form Keys:**
```json
{
  "projectName": "string (required)",
  "reportPeriod": "Q# YYYY (required)",
  "measuredCarbon": "number (required)",
  "methodology": "string (required)",
  "samplingArea": "string (optional)",
  "dataPoints": "number (optional)"
}
```

**Response:**
```json
{
  "success": true,
  "message": "MRV report submitted successfully! Awaiting verification.",
  "report": {
    "id": 7,
    "projectName": "string",
    "reportPeriod": "string",
    "submittedDate": "YYYY-MM-DD (today)",
    "status": "Pending",
    "measuredCarbon": "number",
    "verificationScore": 0,
    "details": {
      "methodology": "string",
      "samplingArea": "string",
      "dataPoints": "number"
    }
  }
}
```

#### Verify Report (Admin)
```
POST /api/verify-report/:id
```

**Request Body:**
```json
{
  "status": "Verified|Rejected",
  "verificationScore": "number (0-100)"
}
```

---

### 5. Marketplace Endpoints

#### Get All Listings
```
GET /api/marketplace
```

**Response Array of:**
```json
{
  "id": "uuid",
  "creditId": "BCR-YYYY-###",
  "projectName": "string",
  "seller": "string",
  "location": "string",
  "amount": "number (units)",
  "pricePerUnit": "number ($)",
  "totalPrice": "number ($)",
  "verificationScore": "number (0-100)",
  "issuedDate": "YYYY-MM-DD"
}
```

#### Get Single Listing
```
GET /api/marketplace/:id
```

#### Create Listing
```
POST /api/marketplace
```

**Request Body:**
```json
{
  "creditId": "string",
  "projectName": "string",
  "seller": "string",
  "location": "string",
  "amount": "number",
  "pricePerUnit": "number",
  "totalPrice": "number",
  "verificationScore": "number",
  "issuedDate": "YYYY-MM-DD"
}
```

---

### 6. Activity Endpoints

#### Get Recent Activity
```
GET /api/recent-activity
```

**Response Array of:**
```json
{
  "id": 1,
  "project": "string",
  "status": "Verified|Pending|Rejected",
  "credits": "number (tCO2e)",
  "date": "YYYY-MM-DD"
}
```

#### Get Transfers ⭐ NEW
```
GET /api/transfers
```

Returns recent activity including transfers (same format as above)

---

### 7. Health Check

#### Check API Status
```
GET /api/health
```

**Response:**
```json
{
  "status": "Backend is running",
  "timestamp": "ISO 8601"
}
```

---

## 🔌 Frontend Form Integration

### Project Registration Form Keys

Used in: `components/project-registration-form.tsx`

```typescript
{
  projectName: string     // Required, min 1 char
  latitude: number        // Required, -90 to 90
  longitude: number       // Required, -180 to 180
  coastalType: string     // Required, mangrove|seagrass|wetland
  area: number            // Required, > 0, hectares
  carbonStorage: number   // Required, > 0, tCO2e
  documentation: File     // Optional
}
```

**API Call:**
```typescript
import { projectsAPI } from '@/lib/api'

const response = await projectsAPI.register({
  projectName: 'My Project',
  latitude: 21.9497,
  longitude: 88.7541,
  coastalType: 'mangrove',
  area: 5000,
  carbonStorage: 50000,
  documentation: null
})
```

---

### Credit Transfer Form Keys

Used in: `components/credit-transfer-form.tsx`

```typescript
{
  recipientWallet: string  // Required, 0x[40 hex chars]
  amount: number           // Required, 1-33300
}
```

**API Call:**
```typescript
import { creditsAPI } from '@/lib/api'

const response = await creditsAPI.transfer({
  recipientWallet: '0x742d35Cc6634C0532925a3b844Bc830e61b4c7e0',
  amount: 1000
})
```

---

### MRV Report Submission Form Keys

Used in: `app/reports/page.tsx` (or similar)

```typescript
{
  projectName: string      // Required
  reportPeriod: string     // Required, format: "Q# YYYY"
  measuredCarbon: number   // Required, tCO2e
  methodology: string      // Required
  samplingArea: string     // Optional
  dataPoints: number       // Optional
}
```

**API Call:**
```typescript
import { mrvReportsAPI } from '@/lib/api'

const response = await mrvReportsAPI.submit({
  projectName: 'Mangrove Restoration - Sundarbans',
  reportPeriod: 'Q4 2024',
  measuredCarbon: 12500,
  methodology: 'Satellite imagery & ground surveys',
  samplingArea: '500 hectares',
  dataPoints: 1250
})
```

---

## 📊 Complete Data Flow

```
User Form (Frontend)
    ↓
Form Validation (Frontend)
    ↓
API Call (projectsAPI.register / creditsAPI.transfer / etc)
    ↓
HTTP POST → Backend Endpoint
    ↓
Backend Validation
    ↓
Add to Database
    ↓
Add to Recent Activity
    ↓
Return Success Response
    ↓
Update UI (Success Message)
    ↓
Clear Form / Redirect
```

---

## ✅ All Keys Covered

### Project Registration
✅ projectName
✅ latitude
✅ longitude
✅ coastalType
✅ area
✅ carbonStorage
✅ documentation

### Credit Transfer
✅ recipientWallet
✅ amount

### MRV Report Submission
✅ projectName
✅ reportPeriod
✅ measuredCarbon
✅ methodology
✅ samplingArea
✅ dataPoints

---

## 🚀 Testing Examples

### Test Project Registration
```bash
curl -X POST http://localhost:5000/api/register-project \
  -H "Content-Type: application/json" \
  -d '{
    "projectName": "Test Project",
    "latitude": 21.9497,
    "longitude": 88.7541,
    "coastalType": "mangrove",
    "area": 5000,
    "carbonStorage": 50000,
    "documentation": null
  }'
```

### Test Credit Transfer
```bash
curl -X POST http://localhost:5000/api/transfer-credits \
  -H "Content-Type: application/json" \
  -d '{
    "recipientWallet": "0x742d35Cc6634C0532925a3b844Bc830e61b4c7e0",
    "amount": 1000
  }'
```

### Test MRV Report Submission
```bash
curl -X POST http://localhost:5000/api/submit-mrv-report \
  -H "Content-Type: application/json" \
  -d '{
    "projectName": "Mangrove Restoration - Sundarbans",
    "reportPeriod": "Q4 2024",
    "measuredCarbon": 12500,
    "methodology": "Satellite imagery",
    "samplingArea": "500 hectares",
    "dataPoints": 1250
  }'
```

---

## 🎯 Summary

**Total Endpoints:** 20+

**Form Endpoints:** 3
- `/api/register-project` - POST
- `/api/transfer-credits` - POST
- `/api/submit-mrv-report` - POST

**CRUD Endpoints:** 15+
- Projects: 5 endpoints
- Credits: 4 endpoints
- Reports: 5 endpoints
- Marketplace: 3 endpoints
- Activity: 2 endpoints
- Health: 1 endpoint

**All Form Keys Covered:** ✅

---

**Status:** All forms are now connected to backend API with validation and response handling.
