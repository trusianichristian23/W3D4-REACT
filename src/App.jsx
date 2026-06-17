// App.jsx
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import MyNav from './MyNav';
import MyFooter from './MyFooter';
import Welcome from './Welcome';
import AllTheBooks from './AllTheBooks';
import historyBooks from './history.json';
import { ThemeProvider } from './ThemeContext';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <ThemeProvider>
      <div className="d-flex flex-column min-vh-100">
        {/* Passiamo le props per lo stato della ricerca */}
        <MyNav searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        <main className="flex-grow-1">
          <Welcome />
          {/* Passiamo la searchQuery come prop */}
          <AllTheBooks books={historyBooks} searchQuery={searchQuery} />
        </main>

        <MyFooter />
      </div>
    </ThemeProvider>
  );
}

export default App;