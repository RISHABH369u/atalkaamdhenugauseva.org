import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

const redirect = sessionStorage.getItem("gh_redirect");
if (redirect) {
  sessionStorage.removeItem("gh_redirect");
  window.history.replaceState(null, "", redirect);
}

createRoot(document.getElementById('root')!).render(
  <App />
)