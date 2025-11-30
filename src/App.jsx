import React from 'react';
import Header from './components/Header';
import { CiSearch } from 'react-icons/ci';
import NavBar from './components/Hero';
import News from './components/News';
import Section from './components/Section';
import Footer from './components/Footer'

function App() {
  return (
    <div className="App min-h-screen bg-gray-50">
      <Header />
      <NavBar />
      <News />
      <Section></Section>
      <Footer />
      <main/>
    </div>
  );
}

export default App;
