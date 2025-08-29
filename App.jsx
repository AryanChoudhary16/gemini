import React from 'react';
import Sidebar from './componenta/Sidebar/Sidebar';
import Main from './componenta/Main/Main';
import './App.css';

const App = () => {
  return (
    <div className="app">
      <Sidebar />
      <Main />
    </div>
  );
};

export default App;
