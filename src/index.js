/* eslint-disable import/first */
import { Amplify } from 'aws-amplify';
import awsconfig from './aws-exports';

// We must configure Amplify BEFORE importing components that use it
Amplify.configure(awsconfig);

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

import "@aws-amplify/ui-react/styles.css";
import { studioTheme } from "./ui-components";
import { ThemeProvider } from "@aws-amplify/ui-react";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ThemeProvider theme={studioTheme}>
    <App />
  </ThemeProvider>  
);

reportWebVitals();