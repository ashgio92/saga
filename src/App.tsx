
import './App.css';
import Products from './components/Products/Products'; 
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export default function App() {
  return (
    <div className="App">
      <QueryClientProvider client={queryClient}>
        <Products />
      </QueryClientProvider>
    </div>
  );
}


