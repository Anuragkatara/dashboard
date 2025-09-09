import React from 'react';
import { X } from 'lucide-react';

const ManageWidgetsModal = ({ isOpen, onClose, categories, onRemoveWidget }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <h3 className="text-lg font-semibold mb-4">Manage Widgets</h3>
        
        {categories.map(category => (
          <div key={category.id} className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">{category.name}</h4>
            <div className="space-y-2">
              {category.widgets.length > 0 ? (
                category.widgets.map(widget => (
                  <div key={widget.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm">{widget.name}</span>
                    <button
                      onClick={() => onRemoveWidget(widget.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm italic">No widgets in this category</p>
              )}
            </div>
          </div>
        ))}
        
        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManageWidgetsModal;