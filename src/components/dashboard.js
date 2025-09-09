import React, { useState } from 'react';
import { Plus, RefreshCw, MoreVertical, Clock } from 'lucide-react';
import { useDashboard } from '../hooks/useDashboard';
import SearchBar from './searchBar';
import CategorySection from './categorySection';
import AddWidgetModal from './addWidgetModal';
import ManageWidgetsModal from './manageWidgetModal';
import WidgetCard from './widgetCard';

const Dashboard = () => {
  const { dashboardData, addWidget, removeWidget, getAllWidgets } = useDashboard();
  const [showAddWidget, setShowAddWidget] = useState(false);
  const [showManageWidgets, setShowManageWidgets] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

 
  const filteredWidgets = getAllWidgets().filter(widget =>
    widget.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    widget.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddWidget = (categoryId, widget) => {
    addWidget(categoryId, widget);
  };

  const handleAddWidgetClick = (categoryId = '') => {
    setSelectedCategory(categoryId);
    setShowAddWidget(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">CNAPP Dashboard</h1>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleAddWidgetClick()}
                className="bg-white text-gray-700 px-4 py-2 rounded-lg border flex items-center gap-2 hover:bg-gray-50 transition-colors"
              >
                Add Widget
                <Plus size={16} />
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <RefreshCw size={16} />
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <MoreVertical size={16} />
              </button>
              <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border">
                <Clock size={16} className="text-blue-600" />
                <span className="text-sm text-gray-700">Last 2 days</span>
              </div>
            </div>
          </div>

        
          <SearchBar 
            searchTerm={searchTerm} 
            onSearchChange={setSearchTerm} 
          />
        </div>

        
        {searchTerm && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">
              Search Results ({filteredWidgets.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredWidgets.map(widget => (
                <WidgetCard
                  key={widget.id}
                  widget={widget}
                  onRemove={removeWidget}
                  showCategory={true}
                />
              ))}
              {filteredWidgets.length === 0 && (
                <div className="col-span-full text-center text-gray-500 py-8">
                  No widgets found matching "{searchTerm}"
                </div>
              )}
            </div>
          </div>
        )}

        
        {!searchTerm && (
          <div className="space-y-6">
            {dashboardData.categories.map(category => (
              <CategorySection
                key={category.id}
                category={category}
                onRemoveWidget={removeWidget}
                onAddWidget={handleAddWidgetClick}
              />
            ))}
          </div>
        )}

       
        <AddWidgetModal
          isOpen={showAddWidget}
          onClose={() => setShowAddWidget(false)}
          onAdd={handleAddWidget}
          categories={dashboardData.categories}
          selectedCategory={selectedCategory}
        />

        
        <ManageWidgetsModal
          isOpen={showManageWidgets}
          onClose={() => setShowManageWidgets(false)}
          categories={dashboardData.categories}
          onRemoveWidget={removeWidget}
        />
      </div>
    </div>
  );
};

export default Dashboard;