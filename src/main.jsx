import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import UserDashboardApp from './userDashboardApp';
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'

createRoot(document.getElementById('app')) .render(
  <StrictMode>
    <UserDashboardApp/>
  </StrictMode>

)