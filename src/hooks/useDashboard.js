import { useReducer, useCallback } from 'react';
import { dashboardReducer } from '../store/dashboardReducer';
import { initialDashboardData } from '../store/initialData';

export const useDashboard = () => {
  const [dashboardData, dispatch] = useReducer(dashboardReducer, initialDashboardData);

  const addWidget = useCallback((categoryId, widget) => {
    dispatch({
      type: 'ADD_WIDGET',
      payload: { categoryId, widget }
    });
  }, []);

  const removeWidget = useCallback((widgetId) => {
    dispatch({
      type: 'REMOVE_WIDGET',
      payload: { widgetId }
    });
  }, []);

  const getAllWidgets = useCallback(() => {
    const allWidgets = [];
    dashboardData.categories.forEach(category => {
      category.widgets.forEach(widget => {
        allWidgets.push({
          ...widget,
          categoryId: category.id,
          categoryName: category.name
        });
      });
    });
    return allWidgets;
  }, [dashboardData]);

  return {
    dashboardData,
    addWidget,
    removeWidget,
    getAllWidgets
  };
};