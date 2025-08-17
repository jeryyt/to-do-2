import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lightbulb, 
  Bell, 
  Edit3, 
  Archive, 
  Trash2, 
  ChevronRight,
  Filter,
  Calendar,
  Star,
  Tag
} from 'lucide-react';

const Sidebar = ({ 
  isOpen, 
  filterCategory, 
  setFilterCategory, 
  filterPriority, 
  setFilterPriority,
  showCompleted,
  setShowCompleted,
  showArchived,
  setShowArchived
}) => {
  const sidebarVariants = {
    open: { x: 0, width: '280px' },
    closed: { x: -280, width: '0px' }
  };

  const menuItems = [
    { icon: Lightbulb, label: 'Notes', active: true },
    { icon: Bell, label: 'Reminders', active: false },
    { icon: Edit3, label: 'Edit labels', active: false },
    { icon: Archive, label: 'Archive', active: false },
    { icon: Trash2, label: 'Bin', active: false }
  ];

  const categories = ['All', 'General', 'Work', 'Personal', 'Shopping', 'Health', 'Education'];
  const priorities = ['All', 'Low', 'Medium', 'High', 'Urgent'];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          className="keep-sidebar"
          variants={sidebarVariants}
          initial="closed"
          animate="open"
          exit="closed"
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="sidebar-content">
            {/* Navigation Menu */}
            <nav className="sidebar-nav">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  className={`nav-item ${item.active ? 'active' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ backgroundColor: 'var(--hover-bg)' }}
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                  {item.active && <ChevronRight size={16} className="active-indicator" />}
                </motion.div>
              ))}
            </nav>

            {/* Filters Section */}
            <div className="sidebar-filters">
              <motion.div 
                className="filter-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="filter-title">
                  <Filter size={16} />
                  Filters
                </h3>
                
                <div className="filter-group">
                  <label className="filter-label">Category</label>
                  <select 
                    value={filterCategory} 
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="filter-select"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label className="filter-label">Priority</label>
                  <select 
                    value={filterPriority} 
                    onChange={(e) => setFilterPriority(e.target.value)}
                    className="filter-select"
                  >
                    {priorities.map(pri => (
                      <option key={pri} value={pri}>{pri}</option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label className="filter-label">Status</label>
                  <div className="filter-checkboxes">
                    <label className="filter-checkbox">
                      <input 
                        type="checkbox" 
                        checked={showCompleted}
                        onChange={(e) => setShowCompleted(e.target.checked)}
                      />
                      <span>Show completed</span>
                    </label>
                    <label className="filter-checkbox">
                      <input 
                        type="checkbox" 
                        checked={showArchived}
                        onChange={(e) => setShowArchived(e.target.checked)}
                      />
                      <span>Show archived</span>
                    </label>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Quick Actions */}
            <div className="sidebar-actions">
              <motion.div 
                className="quick-actions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h3 className="actions-title">Quick Actions</h3>
                <div className="action-buttons">
                  <motion.button 
                    className="action-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Calendar size={16} />
                    <span>Today</span>
                  </motion.button>
                  <motion.button 
                    className="action-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Star size={16} />
                    <span>Important</span>
                  </motion.button>
                  <motion.button 
                    className="action-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Tag size={16} />
                    <span>Labeled</span>
                  </motion.button>
                </div>
              </motion.div>
            </div>

            {/* Footer */}
            <motion.div 
              className="sidebar-footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <p className="footer-text">Demo Todo App</p>
            </motion.div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
