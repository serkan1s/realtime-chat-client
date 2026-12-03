# SAPP — Client

A responsive shared-room chat application built with React and Material UI.

## Features

- Account registration and sign-in with a separate Express API.
- Shared-room messaging and online presence via WebSocket events.
- Turkish and English localization, light/dark themes and notification sounds.
- Responsive layout with a member list and message composer.

## Live preview

[Open the browser demo](https://serkan1s.github.io/sapp-client/) (available after successful Pages deployment).

The static portfolio demo uses sample participants and browser-only messages. It does not connect to a live backend or authenticate real accounts.

## Development

Use Node.js and install dependencies:

```sh
npm install --legacy-peer-deps
npm start
```

Set `REACT_APP_DEMO=true` in a local environment file for the preview, or configure `REACT_APP_API_URL` and `REACT_APP_WS_URL` for the original [SAPP Server](https://github.com/serkan1s/sapp-server). Do not connect to a production server without further security review.

## Stack

React 18, Material UI, React Router, Axios, Formik, Yup, React Intl, Howler and WebSocket.

Original development history is preserved. Documentation, static hosting and the isolated demo mode are later additions.
