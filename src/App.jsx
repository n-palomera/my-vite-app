import React from 'react';
import Header from './components/Header';
import Highlights from './components/Highlights';
import LatestEvent from './components/LatestEvent';
import Footer from './components/Footer';
import './App.css';

function App() {
  const myName = "Nathan";

  return (
    <div className="App">
      <Header userName={myName} />
      
      <main className="main-content">
        <div className="content-wrapper">
          <Highlights />
          <LatestEvent />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
