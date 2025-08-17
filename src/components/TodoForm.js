import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Tag, AlertTriangle, Palette, Pin, Archive, Image, List, CheckSquare } from 'lucide-react';

const TodoForm = ({ onAddTodo }) => {
  const [text, setText] = useState('');
  const [category, setCategory] = useState('General');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [reminderDate, setReminderDate] = useState('');
  const [color, setColor] = useState('#ffffff');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [categories, setCategories] = useState(['General']);
  const [priorities] = useState(['Low', 'Medium', 'High', 'Urgent']);
  const [showColorPicker, setShowColorPicker] = useState(false);

  // Fetch categories from API
  useEffect(() => {
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Error fetching categories:', err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!text.trim()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onAddTodo({
        text: text.trim(),
        category,
        priority,
        due_date: dueDate || null,
        reminder_date: reminderDate || null,
        color,
        is_pinned: isPinned
      });
      setText('');
      setCategory('General');
      setPriority('Medium');
      setDueDate('');
      setReminderDate('');
      setColor('#ffffff');
      setIsPinned(false);
      setIsExpanded(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFocus = () => {
    setIsExpanded(true);
  };

  const handleCancel = () => {
    setIsExpanded(false);
    setText('');
    setCategory('General');
    setPriority('Medium');
    setDueDate('');
    setReminderDate('');
    setColor('#ffffff');
    setIsPinned(false);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Low': return '#10b981';
      case 'Medium': return '#f59e0b';
      case 'High': return '#ef4444';
      case 'Urgent': return '#dc2626';
      default: return '#6b7280';
    }
  };

  const colorOptions = [
    '#ffffff', '#f28b82', '#fbbd04', '#fff475', '#ccff90',
    '#a7ffeb', '#cbf0f8', '#aecbfa', '#d7aefb', '#fdcfe8'
  ];

  return (
    <motion.div 
      className="enhanced-todo-form"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <form onSubmit={handleSubmit}>
        <motion.div 
          className="form-input-container"
          animate={{ 
            boxShadow: isExpanded ? '0 2px 8px rgba(0,0,0,0.15)' : '0 1px 3px rgba(0,0,0,0.1)'
          }}
          transition={{ duration: 0.2 }}
        >
          <textarea
            className="enhanced-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onFocus={handleFocus}
            placeholder="Take a note..."
            rows={isExpanded ? 3 : 1}
            style={{ backgroundColor: color }}
          />
          
          <AnimatePresence>
            {isExpanded && (
              <motion.div 
                className="form-actions"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="action-row">
                  <div className="action-buttons">
                    <motion.button
                      type="button"
                      className="action-btn"
                      onClick={() => setShowColorPicker(!showColorPicker)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      title="Change color"
                    >
                      <Palette size={16} />
                    </motion.button>
                    
                    <motion.button
                      type="button"
                      className="action-btn"
                      onClick={() => setIsPinned(!isPinned)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      title={isPinned ? "Unpin note" : "Pin note"}
                      style={{ color: isPinned ? '#1a73e8' : undefined }}
                    >
                      <Pin size={16} />
                    </motion.button>
                    
                    <motion.button
                      type="button"
                      className="action-btn"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      title="Add image"
                    >
                      <Image size={16} />
                    </motion.button>
                    
                    <motion.button
                      type="button"
                      className="action-btn"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      title="Add checklist"
                    >
                      <CheckSquare size={16} />
                    </motion.button>
                  </div>
                  
                  <div className="form-buttons">
                    <motion.button
                      type="button"
                      onClick={handleCancel}
                      className="cancel-btn"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      type="submit"
                      className="submit-btn"
                      disabled={!text.trim() || isSubmitting}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isSubmitting ? 'Adding...' : 'Add Note'}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              className="form-fields"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="fields-grid">
                <div className="field-group">
                  <label>
                    <Tag size={16} />
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="field-select"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="field-group">
                  <label>
                    <AlertTriangle size={16} />
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="field-select"
                    style={{ borderColor: getPriorityColor(priority) }}
                  >
                    {priorities.map(pri => (
                      <option key={pri} value={pri}>{pri}</option>
                    ))}
                  </select>
                </div>

                <div className="field-group">
                  <label>
                    <Calendar size={16} />
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="field-input"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className="field-group">
                  <label>
                    <Calendar size={16} />
                    Reminder
                  </label>
                  <input
                    type="datetime-local"
                    value={reminderDate}
                    onChange={(e) => setReminderDate(e.target.value)}
                    className="field-input"
                    min={new Date().toISOString().slice(0, 16)}
                  />
                </div>
              </div>

              <AnimatePresence>
                {showColorPicker && (
                  <motion.div 
                    className="color-picker"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <label>Color:</label>
                    <div className="color-options">
                      {colorOptions.map((colorOption) => (
                        <motion.button
                          key={colorOption}
                          type="button"
                          className={`color-option ${color === colorOption ? 'selected' : ''}`}
                          style={{ backgroundColor: colorOption }}
                          onClick={() => setColor(colorOption)}
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </motion.div>
  );
};

export default TodoForm;
