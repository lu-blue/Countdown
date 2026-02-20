# NC Countdown

NC Countdown is a simple countdown app in which the user can see a real-time countdown until an event.

![Alt text](src/assets/Landscape.png)

## Features

- **Event Customization**: The users can enter an event title and see it displayed as a header
- **Real-time Countdown**: The user can select a date in a calendar and see a live countdown display showing days, hours, minutes, and seconds
- **Event and Date saved or changed**: The user can see their event title and date saved even after reloads, while they can also change them if needed
- **Responsive Design**: The user can see the texts automatically adjusted when they change to devices with various screen sizes or orientations
- **Inspirational Quotes**: The user can see a random motivational quote each time they refresh the page
- **Intelligent Text Scaling**: Custom directive that maximizes font size while preventing overflow. It can be fairly easy to reuse it in new components.

## Main technologies

- Angular 20.3.3
- Ionic Angular
- TypeScript
- SCSS

## Getting Started

To start the development server:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.
