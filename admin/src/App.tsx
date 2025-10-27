import { ThemeProvider } from './contexts/ThemeContext';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { Products } from './pages/Products';
import { Orders } from './pages/Orders';
import { Customers } from './pages/Customers';
import { Analytics } from './pages/Analytics';
import { Discounts } from './pages/Discounts';
import { Settings } from './pages/Settings';

function App() {
  return (
    <ThemeProvider>
      <Layout>
        {(currentPage) => {
          switch (currentPage) {
            case 'products':
              return <Products />;
            case 'orders':
              return <Orders />;
            case 'customers':
              return <Customers />;
            case 'analytics':
              return <Analytics />;
            case 'discounts':
              return <Discounts />;
            case 'settings':
              return <Settings />;
            default:
              return <Dashboard />;
          }
        }}
      </Layout>
    </ThemeProvider>
  );
}

export default App;
