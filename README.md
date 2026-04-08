# Valley Morris Media - YouTube Swimlanes

A modern Angular-based web application that displays YouTube content organized in swimlanes. Each swimlane represents a category of videos, providing a clean and intuitive user experience similar to popular video streaming platforms.

## Features

- **Responsive Design**: Adapts seamlessly to different screen sizes (desktop, tablet, mobile)
- **Video Swimlanes**: Content organized into horizontal scrollable lanes by category
- **YouTube-Inspired UI**: Dark theme with hover effects and smooth animations
- **Modular Architecture**: Clean Angular component structure for easy expansion
- **Video Service**: Mock service for fetching video data (easily replaceable with real API)

## Tech Stack

- **Framework**: Angular 21.2
- **Language**: TypeScript
- **Styling**: CSS3 with responsive design
- **Build Tool**: Angular CLI

## Project Structure

```
video-site/
├── src/
│   ├── app/
│   │   ├── components/        # Reusable components
│   │   ├── services/
│   │   │   └── video.service.ts
│   │   ├── app.component.ts   # Main app component
│   │   ├── app.component.html
│   │   ├── app.component.css
│   │   └── app.module.ts
│   ├── assets/                # Static assets
│   ├── styles.css             # Global styles
│   ├── main.ts                # App entry point
│   └── index.html
├── angular.json               # Angular CLI configuration
├── tsconfig.json              # TypeScript configuration
└── package.json
```

## Installation

1. Navigate to the project directory:
```bash
cd video-site
```

2. Install dependencies:
```bash
npm install
```

## Development

Start the development server:

```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload when you change source files.

## Building

Build the project for production:

```bash
npm run build
```

The build artifacts will be stored in the `dist/video-site/` directory.

## Customization

### Adding New Swimlanes

Edit the `src/app/services/video.service.ts` file and add more swimlane objects to the `mockData` array. Each swimlane should have:

```typescript
{
  title: 'Category Name',
  videos: [
    {
      id: 'unique-id',
      title: 'Video Title',
      thumbnail: 'image-url',
      channel: 'Channel Name',
      views: 'view-count',
      uploadDate: 'date-string'
    },
    // ... more videos
  ]
}
```

### Connecting to Real API

Replace the mock data in `video.service.ts` with actual HTTP calls using Angular's `HttpClientModule`.

### Styling

- Global styles: `src/styles.css`
- Component styles: `src/app/app.component.css`

Customize colors, spacing, and fonts to match your brand.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Video player integration
- [ ] Search and filter functionality
- [ ] User authentication
- [ ] Video recommendations based on watch history
- [ ] Dark/Light theme toggle
- [ ] Social sharing features

## License

ISC

## Support

For issues or questions, please create an issue in the project repository.
