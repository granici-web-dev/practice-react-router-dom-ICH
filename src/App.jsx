import './App.css';
import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/homePage';
import UserProfilePage from './pages/userProfilePage';
import UsersPage from './pages/usersPage';
import NotFoundPage from './pages/notFoundPage';
import Navbar from "./components/navbar";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path={'/'} element={<HomePage />} />
        <Route path={'/userProfilePage'} element={<UserProfilePage />} />
        <Route path={'/usersPage'} element={<UsersPage />} />
        <Route path={'*'} element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
