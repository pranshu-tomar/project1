# CricketPulse (simple version)

A T20 first-innings score predictor built with HTML5, CSS3 and JavaScript.

## Run
Open `index.html` in a web browser. No installation is needed.

## Features
- Form for teams, pitch type, overs, runs and wickets
- Input validation with error messages
- Predicted score, likely range and current run rate
- Responsive layout for phones and desktops

## How the prediction works
It blends the current run rate with a typical rate for the pitch type, then
adjusts for wickets lost. It is a simple formula, not a machine learning model,
and its accuracy has not been measured.
