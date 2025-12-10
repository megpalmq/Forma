window.electronAPI = {
  sendMessage: (msg) => console.log(msg),
  showNotification: (title, body) => {
    new Notification(title, { body });
  },
};
