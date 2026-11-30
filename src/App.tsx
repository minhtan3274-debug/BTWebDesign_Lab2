import { HashRouter, Routes, Route } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import { ListPage } from './pages/ListPage';
import { DetailPage } from './pages/DetailPage';

export function App() {
  return (
    <TaskProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<ListPage />} />
          <Route path="/item/:id" element={<DetailPage />} />
        </Routes>
      </HashRouter>
    </TaskProvider>
  );
}

export default App;
