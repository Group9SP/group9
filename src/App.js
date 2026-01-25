import React from "react";
import "./App.css";
import { NewHomes } from "./ui-components";
import { Amplify } from "aws-amplify";
import awsconfig from "./aws-exports";

// Import the Authenticator UI
import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';

Amplify.configure(awsconfig);

function App() {
  return (
    /* The formFields prop adds the First and Last name fields to the Sign Up screen */
    <Authenticator formFields={{
      signUp: {

        email: { order: 3, label: 'Email', placeholder: 'Enter your email', isRequired: true },
        given_name: { order: 1, label: 'First Name', placeholder: 'Enter your first name', isRequired: true },
        family_name: { order: 2, label: 'Last Name', placeholder: 'Enter your last name', isRequired: true },
        password: { order: 5 },
        confirm_password: { order: 6 }
      }
    }}>
      {({ signOut, user }) => (
        <div className="app-container">
          <nav className="navbar">
            <div className="nav-left">
              <h2 className="app-name">Minority X-Change</h2>
            </div>
            <div className="nav-right">
              <button className="nav-btn nav-browser">Browse</button>
              
              
              <span style={{ marginRight: "10px" }}>
                Hi, <strong>{user.userId ? (user.attributes?.given_name || user.username) : "Guest"}</strong>
              </span>
              
              <button className="nav-btn nav-signout" onClick={signOut}>
                Sign Out
              </button>
            </div>
          </nav>

          <main className="main-page">
            <NewHomes />
          </main>
        </div>
      )}
    </Authenticator>
  );
}

export default App;