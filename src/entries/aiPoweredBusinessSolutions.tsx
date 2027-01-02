import { createRoot } from 'react-dom/client';
import ServicePageView from '../components/ServicePageView';
import { SERVICE_PAGES } from '../data/pagesData';
import '../index.css';

createRoot(document.getElementById('root')!).render(
  <ServicePageView page={SERVICE_PAGES['ai-powered-business-solutions']} />
);
