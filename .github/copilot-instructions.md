# Valley Morris Media - Angular YouTube Swimlanes

A modern Angular application displaying YouTube content in responsive swimlanes with a YouTube-inspired dark theme interface.

## Project Overview

- **Type**: Angular Single Page Application (SPA)
- **Framework**: Angular 21.2 with TypeScript
- **Styling**: CSS3 with responsive grid layout
- **Purpose**: Display video content organized by categories in horizontal scrollable lanes

## Architecture

### Core Components
- **AppComponent**: Main component displaying all swimlanes and video cards
- **VideoService**: Service providing mock video data (replaceable with real API)

### Key Features
- Responsive grid layout for video cards
- YouTube-style dark theme (#0f0f0f background)
- Hover effects and smooth animations
- 16:9 aspect ratio video thumbnails
- Category-based swimlane organization

## Development Workflow

### Setup
1. Install Node.js 20.19+ or 22.12+
2. Run `npm install` in the project root
3. Run `npm start` to launch development server

### Build & Deployment
- Development: `npm start` (localhost:4200)
- Production: `npm run build` (outputs to dist/video-site/)

### File Structure
- `src/app/` - Angular components and services
- `src/app/services/video.service.ts` - Video data provider
- `src/styles.css` - Global styles
- `src/app/app.component.css` - Dark theme styling

## Configuration Files

### Key TypeScript/Angular Files
- `angular.json` - Angular CLI build configuration
- `tsconfig.json` - TypeScript compiler options
- `tsconfig.app.json` - App-specific TypeScript settings

## Expansion Points

### Adding Features
1. **New Swimlanes**: Edit `video.service.ts` mock data array
2. **Real API**: Replace mock data with HttpClient calls
3. **Video Player**: Create new component for video playback
4. **Authentication**: Add Auth service and guards
5. **Search/Filter**: Add service methods and UI components

### Styling Customization
- Dark theme colors defined in `app.component.css` and `styles.css`
- Use CSS custom properties for easy theming
- Responsive breakpoints at 1200px, 768px, and 480px

## Current Implementation

### Video Data Structure
Each swimlane contains an array of video objects with properties:
- `id`: Unique identifier
- `title`: Video title (2-line max)
- `thumbnail`: Image URL
- `channel`: Channel/creator name
- `views`: View count display
- `uploadDate`: Time-based string

### Responsive Breakpoints
- Desktop (1200px+): 6-7 videos per row
- Tablet (768px-1200px): 4-5 videos per row
- Mobile (480px-768px): 3-4 videos per row
- Small Mobile (<480px): 2-3 videos per row

## Code Quality Standards

- Use TypeScript strict mode
- Follow Angular style guide
- Components use OnInit lifecycle
- Services use RxJS Observables
- CSS uses semantic color names and spacing units

## Future Enhancements

- [ ] YouTube API integration
- [ ] Video player component
- [ ] Search functionality
- [ ] User authentication
- [ ] Recommendation algorithm
- [ ] Dark/Light theme toggle
- [ ] Social sharing
- [ ] Infinite scroll

## Notes

- Mock thumbnail URLs point to YouTube (dQw4w9WgXcQ)
- All video data is hardcoded in service for initial setup
- Replace with real API integration as needed
- Styling uses CSS Grid for responsive layout
- No external UI libraries (pure Angular + CSS)
