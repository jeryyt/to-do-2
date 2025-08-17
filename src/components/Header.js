import React from 'react';
import { motion } from 'framer-motion';
import { 
  Menu, 
  Search, 
  Lightbulb, 
  Sun, 
  Moon, 
  RefreshCw, 
  Grid, 
  List, 
  Settings
} from 'lucide-react';

const Header = ({ 
  theme, 
  toggleTheme, 
  searchQuery, 
  setSearchQuery, 
  viewMode, 
  setViewMode, 
  sidebarOpen, 
  setSidebarOpen 
}) => {
  return (
    <motion.header 
      className="keep-header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="keep-header-content">
        <div className="header-left">
          <motion.button
            className="menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Menu size={24} />
          </motion.button>
          
          <motion.div 
            className="keep-logo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Lightbulb size={24} />
            <span>Demo Todo App</span>
          </motion.div>
        </div>
        
        <motion.div 
          className="keep-search"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Search size={20} className="keep-search-icon" />
          <input
            type="text"
            placeholder="Search todos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </motion.div>
        
        <div className="header-right">
          <motion.button 
            className="header-action-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Refresh"
          >
            <RefreshCw size={20} />
          </motion.button>
          
          <motion.button 
            className="header-action-btn"
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title={`Switch to ${viewMode === 'grid' ? 'list' : 'grid'} view`}
          >
            {viewMode === 'grid' ? <List size={20} /> : <Grid size={20} />}
          </motion.button>
          
          <motion.button 
            className="header-action-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Settings"
          >
            <Settings size={20} />
          </motion.button>
          
          <motion.button 
            className="theme-toggle" 
            onClick={toggleTheme}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
