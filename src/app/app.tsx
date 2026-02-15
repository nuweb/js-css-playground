import { Route, Routes } from 'react-router-dom';
import Grid from './pages/GridPage';
import Layout from './components/Layout';
import Flexbox from './pages/FlexboxPage';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Grid />} />
        <Route path="/flexbox" element={<Flexbox />} />
      </Route>
    </Routes>
  );
}

export default App;
