import os from "os";

// Get user info. userInfo()
const user = os.userInfo().username;
console.log("User Info:", user);

// Get memory of system. totalmem() and freemem()
const totalMemory = os.totalmem();
const freeMemory = os.freemem();
console.log("Total Memory:", totalMemory);
console.log("Free Memory:", freeMemory);

// Get CPU info. cpus()
const cpuInfo = os.cpus();
console.log("CPU Info:", cpuInfo);
console.log("Total cores", cpuInfo.length);

// Get system uptime. uptime()
const uptime = os.uptime();
console.log("System Uptime (seconds):", Math.floor(uptime));

// Get OS type. type()
const osType = os.type();
console.log("OS Type:", osType);
