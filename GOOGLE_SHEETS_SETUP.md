# Google Sheets Setup Guide

## 📋 Google Sheet Structure

Create a Google Sheet with the following tabs (sheets):

### 1. **Products** Sheet
| Column | Field Name | Type | Description | Example |
|--------|------------|------|-------------|---------|
| A | id | Text | Unique identifier | 1 |
| B | name | Text | Product name | EV Hub Motor 250W |
| C | price | Number | Current price | 3999 |
| D | originalPrice | Number | Original price (optional) | 4999 |
| E | description | Text | Product description | High torque hub motor perfect for e-scooters |
| F | images | Text | Image URLs separated by \| | url1\|url2\|url3 |
| G | category | Text | Product category | Motors |
| H | specifications | Text | Specs separated by \| | Power: 250W\|Voltage: 24V/36V/48V |
| I | inStock | Boolean | Stock status | TRUE |
| J | featured | Boolean | Featured product | TRUE |
| K | videoUrl | Text | Product demo video URL | https://youtube.com/watch?v=... |

### 2. **Services** Sheet
| Column | Field Name | Type | Description | Example |
|--------|------------|------|-------------|---------|
| A | id | Text | Unique identifier | 1 |
| B | title | Text | Service name | Scooter to Electric Conversion |
| C | description | Text | Service description | Complete conversion of your petrol scooter |
| D | price | Text | Price range | ₹25,000 - ₹40,000 |
| E | duration | Text | Service duration | 2-3 days |
| F | includes | Text | What's included (separated by \|) | Motor installation\|Battery pack setup |
| G | vehicleTypes | Text | Supported vehicles (separated by \|) | Honda Activa\|TVS Jupiter |

### 3. **Projects** Sheet
| Column | Field Name | Type | Description | Example |
|--------|------------|------|-------------|---------|
| A | id | Text | Unique identifier | 1 |
| B | title | Text | Project title | Honda Activa to Electric Conversion |
| C | vehicleType | Text | Vehicle type | Scooter |
| D | beforeImage | Text | Before image URL | https://... |
| E | afterImage | Text | After image URL | https://... |
| F | description | Text | Project description | Complete conversion with 70km range |
| G | battery | Text | Battery specification | 48V 25Ah Lithium |
| H | motor | Text | Motor specification | 1000W BLDC Hub Motor |
| I | range | Text | Vehicle range | 70 km |
| J | topSpeed | Text | Top speed | 45 km/h |
| K | testimonialText | Text | Customer testimonial | Amazing transformation! |
| L | testimonialCustomer | Text | Customer name | Rajesh Kumar, Bangalore |

### 4. **Achievements** Sheet
| Column | Field Name | Type | Description | Example |
|--------|------------|------|-------------|---------|
| A | id | Text | Unique identifier | 1 |
| B | title | Text | Achievement title | Best EV Innovation Award 2024 |
| C | description | Text | Achievement description | Recognized for outstanding contribution |
| D | date | Text | Achievement date | March 2024 |
| E | category | Text | Category | award |
| F | image | Text | Achievement image URL | https://... |
| G | issuer | Text | Issuing organization | Karnataka EV Association |

### 5. **Events** Sheet
| Column | Field Name | Type | Description | Example |
|--------|------------|------|-------------|---------|
| A | id | Text | Unique identifier | 1 |
| B | title | Text | Event title | EV Expo Bangalore 2024 |
| C | description | Text | Event description | Showcasing latest EV technologies |
| D | date | Text | Event date (YYYY-MM-DD) | 2024-04-15 |
| E | location | Text | Event location | Bangalore International Exhibition Centre |
| F | type | Text | Event type | exhibition |
| G | status | Text | Event status | upcoming |
| H | image | Text | Event image URL | https://... |
| I | highlights | Text | Event highlights (separated by \|) | Live demo\|New launches |

### 6. **BannerSlides** Sheet
| Column | Field Name | Type | Description | Example |
|--------|------------|------|-------------|---------|
| A | id | Text | Unique identifier | 1 |
| B | title | Text | Banner title | Transform Your Vehicle to Electric |
| C | subtitle | Text | Banner subtitle | Professional EV Conversion |
| D | description | Text | Banner description | Join the green revolution |
| E | image | Text | Banner image URL | https://... |
| F | ctaText | Text | Call-to-action text | Get Free Consultation |
| G | ctaLink | Text | CTA link | https://wa.me/... |
| H | ctaType | Text | CTA type | whatsapp |

### 7. **BlogPosts** Sheet
| Column | Field Name | Type | Description | Example |
|--------|------------|------|-------------|---------|
| A | id | Text | Unique identifier | 1 |
| B | title | Text | Blog post title | Complete Guide to EV Conversion |
| C | excerpt | Text | Short excerpt | Everything you need to know |
| D | content | Text | Full blog content | # Complete Guide... |
| E | author | Text | Author name | GreenVolt EV Team |
| F | publishDate | Text | Publish date (YYYY-MM-DD) | 2024-01-15 |
| G | category | Text | Blog category | EV Conversion |
| H | tags | Text | Tags (separated by \|) | EV Conversion\|Electric Vehicles |
| I | image | Text | Featured image URL | https://... |
| J | readTime | Text | Estimated read time | 8 min read |

### 8. **MediaGallery** Sheet
| Column | Field Name | Type | Description | Example |
|--------|------------|------|-------------|---------|
| A | id | Text | Unique identifier | 1 |
| B | title | Text | Media title | EV Hub Motor Installation |
| C | description | Text | Media description | Step-by-step installation process |
| D | type | Text | Media type | image |
| E | url | Text | Media URL | https://... |
| F | thumbnail | Text | Thumbnail URL (for videos) | https://... |
| G | category | Text | Media category | product |
| H | date | Text | Date (YYYY-MM-DD) | 2024-01-15 |

### 9. **CompanyVideos** Sheet
| Column | Field Name | Type | Description | Example |
|--------|------------|------|-------------|---------|
| A | id | Text | Unique identifier | 1 |
| B | title | Text | Video title | Company Introduction |
| C | description | Text | Video description | Learn about our mission |
| D | youtubeId | Text | YouTube video ID | dQw4w9WgXcQ |
| E | thumbnail | Text | Video thumbnail URL | https://... |
| F | category | Text | Video category | company-intro |
| G | duration | Text | Video duration | 3:45 |
| H | views | Text | View count | 12.5K |

## 🔧 Setup Instructions

### Step 1: Create Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "GreenVolt EV Website Data"
4. Create the 9 tabs listed above
5. Add the column headers as specified

### Step 2: Get Google Sheets API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing one
3. Enable the Google Sheets API
4. Create credentials (API Key)
5. Restrict the API key to Google Sheets API only

### Step 3: Make Sheet Public
1. Click "Share" button in your Google Sheet
2. Change access to "Anyone with the link can view"
3. Copy the Sheet ID from the URL

### Step 4: Configure Environment Variables
1. Copy `.env.example` to `.env`
2. Add your Google Sheet ID and API Key:
```
VITE_GOOGLE_SHEET_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms
VITE_GOOGLE_API_KEY=AIzaSyBnNAISIllaUROxK5CIgYjdgDI6QTmd4Cg
```

### Step 5: Populate Data
1. Fill in your actual data in each sheet
2. Use the pipe symbol (|) to separate multiple values
3. Ensure image URLs are publicly accessible
4. Test the website to verify data loads correctly

## 📝 Data Entry Tips

### Images
- Use high-quality images (minimum 800px width)
- Host images on reliable platforms (Google Drive, Cloudinary, etc.)
- Ensure images are publicly accessible
- Use consistent aspect ratios for better display

### Multiple Values
- Use pipe symbol (|) to separate multiple values
- Example: `image1.jpg|image2.jpg|image3.jpg`
- No spaces around the pipe symbol

### Boolean Values
- Use TRUE/FALSE or Yes/No for boolean fields
- Case insensitive

### Dates
- Use YYYY-MM-DD format for consistency
- Example: 2024-01-15

### Prices
- Enter numbers only (no currency symbols)
- Example: 3999 (not ₹3,999)

## 🔄 Data Updates

Once set up, you can update your website content by simply editing the Google Sheet. Changes will be reflected on your website automatically (may take a few minutes due to caching).

## 🚨 Important Notes

1. **Public Access**: Your Google Sheet must be publicly accessible for the website to read data
2. **API Limits**: Google Sheets API has usage limits. For high-traffic sites, consider caching
3. **Data Validation**: Always test your data entries to ensure proper formatting
4. **Backup**: Keep a backup copy of your sheet data
5. **Security**: Don't store sensitive information in public sheets