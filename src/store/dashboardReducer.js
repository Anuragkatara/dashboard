export const dashboardReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_WIDGET':
      return {
        ...state,
        categories: state.categories.map(category =>
          category.id === action.payload.categoryId
            ? {
                ...category,
                widgets: [...category.widgets, action.payload.widget]
              }
            : category
        )
      };
    
    case 'REMOVE_WIDGET':
      return {
        ...state,
        categories: state.categories.map(category => ({
          ...category,
          widgets: category.widgets.filter(widget => widget.id !== action.payload.widgetId)
        }))
      };
    
    case 'ADD_CATEGORY':
      return {
        ...state,
        categories: [...state.categories, action.payload.category]
      };
    
    case 'REMOVE_CATEGORY':
      return {
        ...state,
        categories: state.categories.filter(category => category.id !== action.payload.categoryId)
      };
    
    default:
      return state;
  }
};