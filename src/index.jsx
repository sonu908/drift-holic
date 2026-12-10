import 'normalize.css/normalize.css';
import React from 'react';
import { render } from 'react-dom';
import 'react-phone-input-2/lib/style.css';
import configureStore from '@/redux/store/store';
import '@/styles/style.scss';
import App from './App';

const { store, persistor } = configureStore();

render(<App store={store} persistor={persistor} />, document.getElementById('app'));
