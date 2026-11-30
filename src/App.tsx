import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import { ListPage } from './pages/ListPage';
import { DetailPage } from './pages/DetailPage';

export function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ListPage />} />
          <Route path="/item/:id" element={<DetailPage />} />
        </Routes>
      </BrowserRouter>
    </TaskProvider>
  );
}

export default App;
