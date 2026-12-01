# PhoneNumberJS

A sample **form field extension** (JS Custom Control) for the Modern form of **[WEBCON](https://webcon.com/)** 2027, written in TypeScript with React. It edits a phone number as two parts, a prefix and a number, and stores it in a text field as `(+48) 123 456 789`. More information: [developer.webcon.com](http://developer.webcon.com/).

The control is used by two extensions of the `WebCon.BpsExt.AdvancedExamples` package (`bpsControl: "PhoneNumberJS"`): **Phone Number** (with the `PhoneNumberLogic` server-side part) and **Phone Number UI** (the control only).

## Requirements

-   Node.js 24.11 or newer and npm 11 or newer.

## Build

```bash
npm install
```

`npm install` also builds the control (the `postinstall` script). The package is created in `./package/PhoneNumberJS.bpspkg`.

| Command               | Description                                                                         |
| --------------------- | ----------------------------------------------------------------------------------- |
| `npm run build`       | Lints the code, checks types and creates `./package/PhoneNumberJS.bpspkg`           |
| `npm run watch`       | Builds the control again after every change in `src`                                |
| `npm start`           | Starts the workbench: a local copy of the Modern form for testing the control       |
| `npm run lint`        | ESLint and type check (`tsc`)                                                       |
| `npm run check`       | Checks the formatting (Prettier); `npm run format` fixes it                         |
| `npm run publish-sdk` | Creates an installation package ready to import in WEBCON Designer Studio           |

## Structure

| File                             | Description                                                                                      |
| -------------------------------- | ------------------------------------------------------------------------------------------------ |
| `src/manifest.json`              | Package name, solution ID and files of the control                                               |
| `src/CustomControlComponent.tsx` | Main component: shows the value as text when the field is read-only, otherwise the editor       |
| `src/components/PhoneNumber.tsx` | The editor: prefix and number inputs and a clear button. The value is saved when the focus leaves the control |
| `src/components/PatternInput.tsx` | Text input that accepts only changes matching a pattern                                         |
| `src/phoneNumber.ts`             | Pattern of the stored value, parsing it into parts and formatting parts back                     |
| `src/EmptyValueValidator.ts`     | Tells whether the field has a value (used when the field is required)                            |
| `src/AdditionalValidator.ts`     | Checks the format of the number when the form is validated                                       |
| `src/assets/clear.png`           | Icon of the clear button, available in the control as `assets/clear`                             |
