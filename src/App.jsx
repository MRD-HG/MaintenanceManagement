import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Layout } from './components/Layout/Layout';
import { LoginForm } from './components/Auth/LoginForm';
import { Dashboard } from './pages/Dashboard';
import { EquipmentList } from './pages/Equipment/EquipmentList';
import './App.css';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" />;
};

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route 
        path="/login" 
        element={isAuthenticated ? <Navigate to="/dashboard" /> : <LoginForm />} 
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/equipment"
        element={
          <ProtectedRoute>
            <Layout>
              <EquipmentList />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/maintenance/*"
        element={
          <ProtectedRoute>
            <Layout>
              <div className="p-8 text-center">
                <h1 className="text-2xl font-bold">Maintenance Module</h1>
                <p className="text-muted-foreground mt-2">Coming soon...</p>
              </div>
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/planning/*"
        element={
          <ProtectedRoute>
            <Layout>
              <div className="p-8 text-center">
                <h1 className="text-2xl font-bold">Planning Module</h1>
                <p className="text-muted-foreground mt-2">Coming soon...</p>
              </div>
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/resources/*"
        element={
          <ProtectedRoute>
            <Layout>
              <div className="p-8 text-center">
                <h1 className="text-2xl font-bold">Resources Module</h1>
                <p className="text-muted-foreground mt-2">Coming soon...</p>
              </div>
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/stock/*"
        element={
          <ProtectedRoute>
            <Layout>
              <div className="p-8 text-center">
                <h1 className="text-2xl font-bold">Stock Module</h1>
                <p className="text-muted-foreground mt-2">Coming soon...</p>
              </div>
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/reports/*"
        element={
          <ProtectedRoute>
            <Layout>
              <div className="p-8 text-center">
                <h1 className="text-2xl font-bold">Reports Module</h1>
                <p className="text-muted-foreground mt-2">Coming soon...</p>
              </div>
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/master-data/*"
        element={
          <ProtectedRoute>
            <Layout>
              <div className="p-8 text-center">
                <h1 className="text-2xl font-bold">Master Data Module</h1>
                <p className="text-muted-foreground mt-2">Coming soon...</p>
              </div>
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
