export const initialDashboardData = {
  categories: [
    {
      id: 'cspm-executive',
      name: 'CSPM Executive Dashboard',
      widgets: [
        {
          id: 'cloud-accounts',
          name: 'Cloud Accounts',
          text: 'Connected: 2 | Not Connected: 2'
        },
        {
          id: 'cloud-account-risk',
          name: 'Cloud Account Risk Assessment',
          text: 'Failed: 1689 | Warning: 681 | Not Available: 36 | Passed: 7253'
        }
      ]
    },
    {
      id: 'cwpp-dashboard',
      name: 'CWPP Dashboard',
      widgets: [
        {
          id: 'top-5-namespace',
          name: 'Top 5 Namespace Specific Alerts',
          text: 'No Graph data available!'
        },
        {
          id: 'workload-alerts',
          name: 'Workload Alerts',
          text: 'No Graph data available!'
        }
      ]
    },
    {
      id: 'registry-scan',
      name: 'Registry Scan',
      widgets: [
        {
          id: 'image-risk',
          name: 'Image Risk Assessment',
          text: 'Total Vulnerabilities: 1470 | Critical: 9 | High: 150'
        },
        {
          id: 'image-security',
          name: 'Image Security Issues',
          text: 'Total Images: 1470 | Critical: 2 | High: 2'
        }
      ]
    }
  ]
};