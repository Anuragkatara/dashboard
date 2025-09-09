import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const AddWidgetModal = ({
  isOpen,
  onClose,
  onAdd,
  categories,
  selectedCategory = ''
}) => {
  const [activeTab, setActiveTab] = useState('CSPM');
  const [selectedWidgets, setSelectedWidgets] = useState({});
  const [categoryId, setCategoryId] = useState(selectedCategory);
  const [isVisible, setIsVisible] = useState(false);

 
  const widgetTemplates = {
    CSPM: [
      { id: 'widget1', name: 'Cloud Accounts', description: 'Monitor cloud account security' },
      { id: 'widget2', name: 'Cloud Account Risk Assessment', description: 'Assess risks in cloud accounts' },
      { id: 'widget3', name: 'Compliance Overview', description: 'View compliance status' },
      { id: 'widget4', name: 'Security Recommendations', description: 'Get security recommendations' },
      { id: 'widget5', name: 'Resource Inventory', description: 'Track cloud resources' }
    ],
    CWPP: [
      { id: 'widget6', name: 'Workload Security', description: 'Monitor workload protection' },
      { id: 'widget7', name: 'Runtime Protection', description: 'Real-time threat detection' },
      { id: 'widget8', name: 'Vulnerability Assessment', description: 'Scan for vulnerabilities' },
      { id: 'widget9', name: 'Container Security', description: 'Container security monitoring' }
    ],
    Image: [
      { id: 'widget10', name: 'Image Scan Results', description: 'Container image security scans' },
      { id: 'widget11', name: 'Registry Security', description: 'Registry security status' },
      { id: 'widget12', name: 'Image Compliance', description: 'Image compliance reports' }
    ],
    Ticket: [
      { id: 'widget13', name: 'Security Incidents', description: 'Track security incidents' },
      { id: 'widget14', name: 'Remediation Tasks', description: 'Security remediation tickets' },
      { id: 'widget15', name: 'Audit Reports', description: 'Compliance audit tickets' }
    ]
  };

  const tabs = ['CSPM', 'CWPP', 'Image', 'Ticket'];

  // Handle modal visibility with animation
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      setCategoryId(selectedCategory);
      setSelectedWidgets({});
      setActiveTab('CSPM');
    } else {
      setIsVisible(false);
    }
  }, [isOpen, selectedCategory]);

  const handleWidgetToggle = (widgetId) => {
    setSelectedWidgets(prev => ({
      ...prev,
      [widgetId]: !prev[widgetId]
    }));
  };

  const handleConfirm = () => {
    const selectedWidgetIds = Object.keys(selectedWidgets).filter(id => selectedWidgets[id]);
    
    if (selectedWidgetIds.length === 0) {
      alert('Please select at least one widget');
      return;
    }

    if (!categoryId) {
      alert('Please select a category');
      return;
    }

    // Add each selected widget
    selectedWidgetIds.forEach(widgetId => {
      const widgetTemplate = Object.values(widgetTemplates)
        .flat()
        .find(w => w.id === widgetId);
      
      if (widgetTemplate) {
        const widget = {
          id: `${widgetId}-${Date.now()}-${Math.random()}`,
          name: widgetTemplate.name,
          text: widgetTemplate.description,
          type: activeTab
        };
        onAdd(categoryId, widget);
      }
    });

 
    setSelectedWidgets({});
    setCategoryId('');
    onClose();
  };

  const handleCancel = () => {
    setSelectedWidgets({});
    setCategoryId('');
    onClose();
  };

  if (!isOpen && !isVisible) return null;

  return (
    <div className={`fixed inset-0 bg-black bg-opacity-50 flex justify-end z-50 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <div className={`bg-white rounded-lg w-full max-w-md h-full max-h-screen overflow-hidden transform transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      
        <div className="bg-indigo-600 text-white px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Add Widget</h2>
          <button 
            onClick={handleCancel}
            className="text-white hover:bg-indigo-700 p-1 rounded"
          >
            <X size={20} />
          </button>
        </div>

        
        <div className="p-6 overflow-y-auto h-[calc(100%-136px)]">
          <p className="text-gray-600 mb-6">
            Personalise your dashboard by adding the following widget
          </p>

         
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Category
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            >
              <option value="">Choose a category</option>
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

         
          <div className="border-b border-gray-200 mb-4">
            <nav className="flex space-x-8">
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

         
          <div className="overflow-y-auto">
            <div className="space-y-3">
              {widgetTemplates[activeTab].map(widget => (
                <div key={widget.id} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <input
                    type="checkbox"
                    id={widget.id}
                    checked={selectedWidgets[widget.id] || false}
                    onChange={() => handleWidgetToggle(widget.id)}
                    className="mt-1 h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <label htmlFor={widget.id} className="cursor-pointer">
                      <div className="flex items-center space-x-2">
                        <span className="text-pink-500 font-semibold">
                          {widget.name}
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gray-400 h-2 rounded-full" 
                            style={{ width: `${Math.random() * 60 + 20}%` }}
                          ></div>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        {widget.description}
                      </p>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

     
        <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
          <button
            onClick={handleCancel}
            className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddWidgetModal;