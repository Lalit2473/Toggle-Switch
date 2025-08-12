# Toggle Switch Component

This project is a simple React application demonstrating a custom toggle switch component with smooth transitions, accessibility features, and responsive styling.

## Features

- Toggle between "ON" and "OFF" states by clicking the switch.
- Visual indication with a circular slider that moves from left to right.
- Background color of the switch container changes based on the current state.
- Displays the current state ("ON" or "OFF") inside the slider.
- Smooth CSS transitions for color and slider position.
- Accessible with appropriate ARIA roles and properties.
- Centered toggle switch in the main application container.

## Getting Started

### Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/react-toggle-switch.git
   cd react-toggle-switch
   
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install

3. Start the development server:
   ```bash
    npm start
    # or
    yarn start
    # or
    npm run dev
    # or
    bun run dev
    #or
    bun dev
    # or
    pnpm run dev
4. Open your browser and navigate to http://localhost:5173 to see the toggle switch in action.

## Project Structure

```plaintext
src/
├── components/           # Contains reusable components
│   ├── ToggleSwitch.jsx  # Toggle switch component
│   └── ToggleSwitch.css  # Styles for ToggleSwitch
├── App.jsx               # Main application component
├── App.css               # Global styles
└── main.jsx              # Entry point of the React app
```

## Accessibility

- The toggle switch uses `role="switch"` to inform screen readers that it is a switch control.
- The `aria-checked` attribute dynamically reflects the current toggle state (`true` for ON, `false` for OFF).
- Fully keyboard accessible — users can toggle the switch using the **Space** or **Enter** keys.

## Styling

- Smooth CSS transitions for slider movement and background color changes enhance the user experience.
- The switch background color changes to **green** when ON and **gray** when OFF.
- The circular slider displays the current state text ("ON" or "OFF") centered inside it.
- The toggle switch is fully responsive and centered within the application container.

## License

This project is open source and available under the [MIT License](LICENSE).