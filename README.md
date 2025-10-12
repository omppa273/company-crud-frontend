# Company CRUD Frontend

A modern Angular application for managing company data with dark/light theme support and optimized performance through lazy loading.

## Features

- **Company Management**
  - List companies
  - Add new companies
  - Edit existing companies
  - Delete companies

- **Theme Support**
  - Toggle between dark and light modes
  - Persistent theme preference
  - Responsive design

- **Performance Optimizations**
  - Lazy loaded modules
  - Preloading strategies
  - Optimized bundle sizes

## Technical Stack

- Angular CLI version 18.1.0
- TypeScript
- CSS with CSS Variables for theming
- Webpack Bundle Analyzer

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

```bash
npm install
```

### Development Server

```bash
ng serve
```
Navigate to `http://localhost:4200/`

### Production Build

```bash
ng build --stats-json
```

### Analyze Bundle Size

```bash
npx webpack-bundle-analyzer dist/company-crud-frontend/stats.json
```

## Project Structure

```
src/
├── app/
│   ├── features/
│   │   └── company/
│   │       ├── company.module.ts
│   │       └── components/
│   ├── components/
│   │   ├── company-form/
│   │   ├── company-list/
│   │   └── sidebar/
│   └── services/
│       ├── company.service.ts
│       ├── master-data.service.ts
│       └── theme.service.ts
└── styles.css
```

## Development

### Code Scaffolding

```bash
ng generate component components/new-component
ng generate service services/new-service
ng generate module features/new-feature --route features/new-feature --module app
```

### Running Tests

Unit Tests:
```bash
ng test
```

End-to-End Tests:
```bash
ng e2e
```

## Build Configurations

### Development
```bash
ng build --configuration=development
```

### Production
```bash
ng build --configuration=production
```

## Performance Monitoring

- Bundle analysis enabled in production builds
- Lazy loading implemented for feature modules
- Preloading strategies configured for optimal UX

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Edge (latest)
- Safari (latest)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Further Help

- [Angular Documentation](https://angular.dev/)
- [Angular CLI Documentation](https://angular.dev/tools/cli)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
