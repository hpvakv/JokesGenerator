const log = (type, message) => {
  const time = new Date().toLocaleTimeString();

  switch (type) {
    case "success":
      console.log(`🟢 [${time}] ${message}`);
      break;
    case "info":
      console.log(`🔵 [${time}] ${message}`);
      break;
    case "warn":
      console.log(`🟡 [${time}] ${message}`);
      break;
    case "error":
      console.error(`🔴 [${time}] ${message}`);
      break;
    default:
      console.log(`[${time}] ${message}`);
  }
};

export default log;
