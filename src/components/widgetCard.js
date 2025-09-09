import React from 'react';
import { X, BarChart3 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const WidgetCard = ({ widget, onRemove, showCategory = false }) => {
  // Function to parse widget text and create chart data
  const parseWidgetData = (text, widgetName) => {
    if (widgetName === 'Cloud Accounts') {
      const connected = parseInt(text.match(/Connected:\s*(\d+)/)?.[1] || 0);
      const notConnected = parseInt(text.match(/Not Connected:\s*(\d+)/)?.[1] || 0);
      return {
        type: 'donut',
        total: connected + notConnected,
        data: [
          { name: 'Connected', value: connected, color: '#4F46E5' },
          { name: 'Not Connected', value: notConnected, color: '#E5E7EB' }
        ]
      };
    }
    
    if (widgetName === 'Cloud Account Risk Assessment') {
      const failed = parseInt(text.match(/Failed:\s*(\d+)/)?.[1] || 0);
      const warning = parseInt(text.match(/Warning:\s*(\d+)/)?.[1] || 0);
      const notAvailable = parseInt(text.match(/Not Available:\s*(\d+)/)?.[1] || 0);
      const passed = parseInt(text.match(/Passed:\s*(\d+)/)?.[1] || 0);
      const total = failed + warning + notAvailable + passed;
      return {
        type: 'donut',
        total: total,
        data: [
          { name: 'Failed', value: failed, color: '#DC2626' },
          { name: 'Warning', value: warning, color: '#F59E0B' },
          { name: 'Not Available', value: notAvailable, color: '#E5E7EB' },
          { name: 'Passed', value: passed, color: '#10B981' }
        ]
      };
    }

    if (widgetName === 'Image Risk Assessment') {
      const critical = parseInt(text.match(/Critical:\s*(\d+)/)?.[1] || 0);
      const high = parseInt(text.match(/High:\s*(\d+)/)?.[1] || 0);
      const total = parseInt(text.match(/Total Vulnerabilities:\s*(\d+)/)?.[1] || 0);
      return {
        type: 'progress',
        total: total,
        segments: [
          { name: 'Critical', value: critical, color: '#DC2626' },
          { name: 'High', value: high, color: '#F59E0B' }
        ]
      };
    }

    if (widgetName === 'Image Security Issues') {
      const critical = parseInt(text.match(/Critical:\s*(\d+)/)?.[1] || 0);
      const high = parseInt(text.match(/High:\s*(\d+)/)?.[1] || 0);
      const total = parseInt(text.match(/Total Images:\s*(\d+)/)?.[1] || 0);
      return {
        type: 'progress',
        total: total,
        segments: [
          { name: 'Critical', value: critical, color: '#DC2626' },
          { name: 'High', value: high, color: '#F59E0B' }
        ]
      };
    }
    
    return null;
  };

  const chartData = parseWidgetData(widget.text, widget.name);
  const shouldShowChart = chartData && (chartData.total > 0 || chartData.data?.some(item => item.value > 0));

  const renderDonutChart = (data) => {
    const centerValue = data.data.find(item => item.name === 'Connected')?.value || data.total;
    const centerLabel = data.data.find(item => item.name === 'Connected') ? 'Total' : 'Total';
    
    return (
      <div className="flex items-center gap-6">
        <div className="relative">
          <ResponsiveContainer width={120} height={120}>
            <PieChart>
              <Pie
                data={data.data}
                cx={60}
                cy={60}
                innerRadius={35}
                outerRadius={50}
                paddingAngle={2}
                dataKey="value"
                startAngle={90}
                endAngle={450}
              >
                {data.data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-xl font-bold text-gray-900">{centerValue}</div>
            <div className="text-xs text-gray-500">{centerLabel}</div>
          </div>
        </div>
        
        <div className="flex flex-col gap-2">
          {data.data.map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-gray-700">{item.name} ({item.value})</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderProgressChart = (data) => {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-gray-900">{data.total}</span>
          <span className="text-sm text-gray-500">Total Vulnerabilities</span>
        </div>
        
        <div className="space-y-3">
          {data.segments.map((segment, index) => (
            <div key={index} className="flex items-center gap-3">
              <div 
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: segment.color }}
              />
              <span className="text-sm font-medium text-gray-700">{segment.name}</span>
              <span className="text-sm text-gray-600">({segment.value})</span>
            </div>
          ))}
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
          <div 
            className="h-2 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${data.segments[0]?.color} 0%, ${data.segments[1]?.color} 70%, #e5e7eb 100%)`,
              width: '100%'
            }}
          />
        </div>
      </div>
    );
  };

  const renderNoDataChart = () => (
    <div className="flex flex-col items-center justify-center py-8 text-gray-400">
      <BarChart3 size={48} className="mb-2" />
      <span className="text-sm">No Graph data available!</span>
    </div>
  );

  return (
    <div className="bg-white p-6 rounded-lg border relative group shadow-sm hover:shadow-md transition-shadow">
      <button
        onClick={() => onRemove(widget.id)}
        className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 z-10"
      >
        <X size={16} />
      </button>
      
      <h3 className="font-semibold text-gray-900 mb-4 pr-6">{widget.name}</h3>
      
      {shouldShowChart ? (
        <div className="mb-4">
          {chartData.type === 'donut' && renderDonutChart(chartData)}
          {chartData.type === 'progress' && renderProgressChart(chartData)}
        </div>
      ) : widget.text.includes('No Graph data available') ? (
        renderNoDataChart()
      ) : (
        <div className="text-gray-600 mb-4">
          <p className="text-sm">{widget.text}</p>
        </div>
      )}
      
      {showCategory && (
        <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded mt-2 inline-block">
          {widget.categoryName}
        </span>
      )}
    </div>
  );
};

export default WidgetCard;