// src/components/MainLayout.jsx
import Navbar from './Navbar';
import Footer from './Footer';

const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">

      <Navbar />

      {/* Main Content Area */}
      <main className="flex container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      {/* <Footer /> */}
    </div>
  );
};

export default MainLayout;