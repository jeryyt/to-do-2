import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TodoItem from './TodoItem';

const TodoList = ({ todos, viewMode, onToggleTodo, onDeleteTodo, onUpdateTodo, onToggleArchive, onTogglePin }) => {
  if (todos.length === 0) {
    return (
      <motion.div 
        className="empty-state"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="empty-state-icon">📝</div>
        <div className="empty-state-text">No notes yet</div>
        <div className="empty-state-subtext">Create your first note above to get started!</div>
      </motion.div>
    );
  }

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;
  const pinnedTodos = todos.filter(todo => todo.is_pinned);
  const unpinnedTodos = todos.filter(todo => !todo.is_pinned);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="enhanced-todo-list"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Progress Section */}
      <motion.div 
        className="progress-section"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="progress-title">
          {completedCount} of {totalCount} tasks completed
        </div>
        <div className="progress-bar">
          <motion.div 
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
      </motion.div>

      {/* Pinned Notes */}
      {pinnedTodos.length > 0 && (
        <motion.div 
          className="pinned-section"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-header">
            <span className="pin-icon">📌</span>
            <span>Pinned</span>
          </div>
          <div className={`notes-container ${viewMode}`}>
            <AnimatePresence>
              {pinnedTodos.map(todo => (
                <motion.div
                  key={todo.id}
                  variants={itemVariants}
                  layout
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                >
                  <TodoItem
                    todo={todo}
                    onToggle={onToggleTodo}
                    onDelete={onDeleteTodo}
                    onUpdate={onUpdateTodo}
                    onToggleArchive={onToggleArchive}
                    onTogglePin={onTogglePin}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      {/* Regular Notes */}
      {unpinnedTodos.length > 0 && (
        <motion.div 
          className="regular-section"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {pinnedTodos.length > 0 && (
            <div className="section-header">
              <span>Others</span>
            </div>
          )}
          <div className={`notes-container ${viewMode}`}>
            <AnimatePresence>
              {unpinnedTodos.map(todo => (
                <motion.div
                  key={todo.id}
                  variants={itemVariants}
                  layout
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                >
                  <TodoItem
                    todo={todo}
                    onToggle={onToggleTodo}
                    onDelete={onDeleteTodo}
                    onUpdate={onUpdateTodo}
                    onToggleArchive={onToggleArchive}
                    onTogglePin={onTogglePin}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default TodoList;
