interface ElectronAPI {
  showNotification: (title: string, body: string) => void;
}

interface Window {
  electronAPI?: ElectronAPI;
}
