import React from 'react';
import ReactDOM from 'react-dom/client';
//react-redux makes subscribing react components to redux store and reducers simple
import { Provider } from 'react-redux';
import store from './store';

import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));

// we go to the top of the component tree where we render the root component, and wrap the root component with the provider component
// only wrapped components and their children will have access to redux
root.render(<Provider store={store}><App /></Provider>);
