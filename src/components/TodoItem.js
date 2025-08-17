import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, 
  Circle, 
  Clock, 
  Tag, 
  AlertTriangle, 
  Calendar, 
  Edit3, 
  Save, 
  X, 
  Pin,
  Archive,
  Trash2,
  MoreVertical
} from 'lucide-react';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate, onToggleArchive, onTogglePin }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editCategory, setEditCategory] = useState(todo.category);
  const [editPriority, setEditPriority] = useState(todo.priority);
  const [editDueDate, setEditDueDate] = useState(todo.due_date || '');
  const [showMenu, setShowMenu] = useState(false);

  const handleToggle = () => {
    onToggle(todo.id, todo.completed);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(todo.id);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditText(todo.text);
    setEditCategory(todo.category);
    setEditPriority(todo.priority);
    setEditDueDate(todo.due_date || '');
    setShowMenu(false);
  };

  const handleSave = async () => {
    try {
      await onUpdate(todo.id, {
        text: editText.trim(),
        category: editCategory,
        priority: editPriority,
        due_date: editDueDate || null
      });
      setIsEditing(false);
    } catch (err) {
      console.error('Error updating todo:', err);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditText(todo.text);
    setEditCategory(todo.category);
    setEditPriority(todo.priority);
    setEditDueDate(todo.due_date || '');
  };

  const handlePin = () => {
    onTogglePin(todo.id, todo.is_pinned);
    setShowMenu(false);
  };

  const handleArchive = () => {
    onToggleArchive(todo.id, todo.is_archived);
    setShowMenu(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isOverdue = () => {
    if (!todo.due_date || todo.completed) return false;
    return new Date(todo.due_date) < new Date();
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

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'Low': return '🟢';
      case 'Medium': return '🟡';
      case 'High': return '🔴';
      case 'Urgent': return '🚨';
      default: return '⚪';
    }
  };

  if (isEditing) {
    return (
      <motion.div 
        className="note-card editing"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
      >
        <div className="edit-form">
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="edit-textarea"
            rows={3}
            autoFocus
          />
          
          <div className="edit-fields">
            <div className="edit-field">
              <Tag size={14} />
              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                className="edit-select"
              >
                <option value="General">General</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Shopping">Shopping</option>
                <option value="Health">Health</option>
                <option value="Education">Education</option>
              </select>
            </div>

            <div className="edit-field">
              <AlertTriangle size={14} />
              <select
                value={editPriority}
                onChange={(e) => setEditPriority(e.target.value)}
                className="edit-select"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>

            <div className="edit-field">
              <Calendar size={14} />
              <input
                type="date"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
                className="edit-input"
              />
            </div>
          </div>

          <div className="edit-actions">
            <motion.button 
              onClick={handleCancel} 
              className="edit-btn cancel"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <X size={16} />
              Cancel
            </motion.button>
            <motion.button 
              onClick={handleSave} 
              className="edit-btn save"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Save size={16} />
              Save
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className={`note-card ${todo.completed ? 'completed' : ''} ${isOverdue() ? 'overdue' : ''} ${todo.is_pinned ? 'pinned' : ''}`}
      style={{ backgroundColor: todo.color || '#ffffff' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ y: -2, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
      transition={{ duration: 0.2 }}
    >
      <div className="note-content">
        <div className="note-header">
          <div className="note-meta-top">
            <span className="priority-badge" style={{ backgroundColor: getPriorityColor(todo.priority) }}>
              {getPriorityIcon(todo.priority)} {todo.priority}
            </span>
            <span className="category-badge">
              <Tag size={12} />
              {todo.category}
            </span>
            {todo.is_pinned && (
              <span className="pin-badge">
                <Pin size={12} />
                Pinned
              </span>
            )}
          </div>
        </div>

        <div className={`note-text ${todo.completed ? 'completed' : ''}`}>
          {todo.text}
        </div>

        <div className="note-meta">
          <div className="note-dates">
            <Clock size={14} />
            <span>Created: {formatDate(todo.created_at)}</span>
            {todo.due_date && (
              <>
                <Calendar size={14} />
                <span className={isOverdue() ? 'overdue-date' : ''}>
                  Due: {formatDate(todo.due_date)}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="note-actions">
        <motion.button
          onClick={handleToggle}
          className="note-toggle"
          disabled={isDeleting}
          title={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {todo.completed ? (
            <CheckCircle size={20} style={{ color: 'var(--success-color)' }} />
          ) : (
            <Circle size={20} style={{ color: 'var(--text-secondary)' }} />
          )}
        </motion.button>

        <div className="action-menu">
          <motion.button
            onClick={() => setShowMenu(!showMenu)}
            className="menu-toggle"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <MoreVertical size={16} />
          </motion.button>

          <AnimatePresence>
            {showMenu && (
              <motion.div 
                className="action-dropdown"
                initial={{ opacity: 0, scale: 0.8, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <motion.button
                  onClick={handleEdit}
                  className="dropdown-item"
                  whileHover={{ backgroundColor: 'var(--hover-bg)' }}
                >
                  <Edit3 size={14} />
                  Edit
                </motion.button>
                <motion.button
                  onClick={handlePin}
                  className="dropdown-item"
                  whileHover={{ backgroundColor: 'var(--hover-bg)' }}
                >
                  <Pin size={14} />
                  {todo.is_pinned ? 'Unpin' : 'Pin'}
                </motion.button>
                <motion.button
                  onClick={handleArchive}
                  className="dropdown-item"
                  whileHover={{ backgroundColor: 'var(--hover-bg)' }}
                >
                  <Archive size={14} />
                  {todo.is_archived ? 'Unarchive' : 'Archive'}
                </motion.button>
                <motion.button
                  onClick={handleDelete}
                  className="dropdown-item delete"
                  disabled={isDeleting}
                  whileHover={{ backgroundColor: 'var(--error-color)' }}
                >
                  <Trash2 size={14} />
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default TodoItem;
