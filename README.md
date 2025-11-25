# Color Alteration Tool

A simple web application built with vanilla JavaScript that allows users to lighten or darken a hexadecimal color by a specific percentage using an interactive slider.

## Features

- **Hexadecimal Input:** Accepts 3-digit and 6-digit hex color codes.
- **Real-time Preview:** Displays the original input color instantly.
- **Lighten/Darken Toggle:** Easily switches the alteration mode.
- **Percentage Slider:** Adjusts the color change percentage from 0% up to 100%.
- **Altered Color Output:** Shows the resulting color and its new hex code.
- **Robust Color Conversion:** Includes logic for converting between Hex and RGB formats, handling boundary conditions (0-255).

## Setup and Structure

This project requires a standard HTML structure to link the JavaScript logic to the UI elements.

### Required HTML Elements

The JavaScript code relies on the following HTML elements being present with the exact IDs listed below:

| ID                 | Description                                          | Element Type (Example) |
| :----------------- | :--------------------------------------------------- | :--------------------- |
| `hexInput`         | Input field for the hex code (e.g., `#FFFFFF`).      | `<input type="text">`  |
| `inputColor`       | Box/indicator for the original color preview.        | `<div>` or `<span>`    |
| `slider`           | The range input for percentage selection.            | `<input type="range">` |
| `sliderText`       | Displays the current percentage value (e.g., `50%`). | `<span>` or `<div>`    |
| `alteredColor`     | Box/indicator for the resulting altered color.       | `<div>` or `<span>`    |
| `alteredColorText` | Displays the new altered hex code.                   | `<div>` or `<span>`    |
| `lightenText`      | Label for the "Lighten" mode.                        | `<span>`               |
| `darkenText`       | Label for the "Darken" mode.                         | `<span>`               |
| `toggleBtn`        | The button/switch to toggle modes.                   | `<button>` or `<div>`  |

## Core Logic

The color manipulation is handled by several key JavaScript functions:

| Function                             | Purpose                                                                                                                               |
| :----------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| `isValidHex(hex)`                    | Validates the input string to ensure it's a 3 or 6 digit hex code.                                                                    |
| `hexToRgb(hex)`                      | Converts a hex string (e.g., `#FF00FF`) into an RGB object (e.g., `{r: 255, g: 0, b: 255}`).                                          |
| `rgbToHex(r, g, b)`                  | Converts RGB values back into a 6-digit hex color string.                                                                             |
| `increaseWithinRange(value, amount)` | Utility to safely add the alteration amount to an RGB component, ensuring the result stays between 0 and 255.                         |
| `alterColor(hex, percentage)`        | The main calculation function. It converts hex to RGB, applies the percentage change to each component, and returns the new hex code. |
| `reset()`                            | Clears the slider value back to 0% and resets the altered color display to match the original input color.                            |

## How the Alteration is Calculated

The alteration works by determining an RGB change amount based on the percentage, where $100\%$ corresponds to a full change of 255 (the max value of an RGB component).

The change in each RGB component is calculated as:
$$\Delta \text{Value} = \text{Round}\left(\frac{\text{Percentage}}{100} \times 255\right)$$

This $\Delta \text{Value}$ is then added to (for lightening) or subtracted from (for darkening) the original $R, G, B$ values, making sure the final value is clamped between 0 and 255.

## Screenshot UI

![UI Screenshot of the Color Alteration Tool](DesktopScreenhotColorTool.png)

## Live Preview

Feel free to [try the tool live here!](https://papaya-frangollo-173688.netlify.app/)
