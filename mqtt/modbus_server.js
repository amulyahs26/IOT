const net = require('net');
const modbus = require('jsmodbus');

const server = new net.Server();
const holding = Buffer.alloc(4); 

const modbusServer = new modbus.server.TCP(server, {
    holding: holding
});

server.listen(1502, '127.0.0.1', () => {
    console.log('Modbus TCP Server running on 127.0.0.1:1502');
});

setInterval(() => {
    const temp = Math.floor(Math.random() * 50);     
    const humidity = Math.floor(Math.random() * 100); 
    const vibration = Math.floor(Math.random() * 200); 

    holding.writeUInt16BE(temp, 0);      
    holding.writeUInt16BE(humidity, 2);  
    holding.writeUInt16BE(vibration, 4); 

    console.log(`Slave Data Updated => Temp: ${temp}, Humidity: ${humidity}, Vibration: ${vibration}`);
}, 5000);
