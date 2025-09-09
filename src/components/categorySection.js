import React from 'react';
import { Plus } from 'lucide-react';
import WidgetCard from './widgetCard';

const CategorySection = ({ category, onRemoveWidget, onAddWidget }) => {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900">{category.name}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {category.widgets.map(widget => (
          <WidgetCard
            key={widget.id}
            widget={widget}
            onRemove={onRemoveWidget}
          />
        ))}
        
      
        <div
          onClick={() => onAddWidget(category.id)}
          className="bg-white p-6 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors min-h-[200px]"
        >
          <div className="text-center">
            <Plus size={24} className="mx-auto text-gray-400 mb-2" />
            <span className="text-gray-500">Add Widget</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategorySection;