# Bodywise BMI Calculator

A clean, responsive BMI calculator built with plain HTML, CSS, and JavaScript. Your measurements are calculated in your browser and are never sent to a server.

## Live demo

[▶ Open the Bodywise BMI Calculator](https://mgthadooom7-web.github.io/bodywise-bmi/)

## Features

- Switch between metric (cm, kg) and US (in, lb) units; entered values convert automatically.
- Calculate BMI and view the corresponding category.
- See an estimated healthy weight range for your height.
- Optional age field with a note for users under 18.
- Responsive layout for phones and desktops.
- Input validation and a reset button.

## Run locally

Open `index.html` in a modern browser. The calculator works without a server. Google Fonts are loaded online for the selected typefaces.

You can also start a local server from this folder:

```sh
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Files

- `index.html` — page structure and content
- `styles.css` — visual design and responsive layout
- `script.js` — validation, unit conversion, BMI calculation, and results

BMI is a general screening measure and is not a diagnosis. It may not be appropriate for children and teens; consult a healthcare professional for personal guidance.

