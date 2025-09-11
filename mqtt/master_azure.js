const { Client, Message } = require('azure-iot-device');
const { Mqtt } = require('azure-iot-device-mqtt');
const Modbus = require('jsmodbus');
const net = require('net');

// Azure IoT Hub Connection String
const connString = "HostName=amulyaiothub.azure-devices.net;DeviceId=amulya03;SharedAccessKey=c+mWG0xyNFBGZ2GHYMfuzRspMvbfsYwbWfM6EZGjhS4=";
const client = Client.fromConnectionString(connString, Mqtt);

// Modbus TCP Client Setup
const socket = new net.Socket();
const modbusClient = new Modbus.client.TCP(socket, 1); 
const options = { host: '127.0.0.1', port: 1502 };

socket.on('connect', () => {
    console.log('Connected to Modbus TCP Server');
});

socket.on('error', (err) => {
    console.log('Modbus Socket Error:', err.message);
});

socket.connect(options);

async function sendData(temp, humidity, vibration) {
    const payload = JSON.stringify({
        temp,
        humidity,
        vibration,
        timeStamp: new Date().toISOString()
    });
    const msg = new Message(payload);
    console.log("Sending to Azure IoT Hub:", payload);
    await client.sendEvent(msg);
}

client.open().then(() => {
    console.log("Device connected to Azure IoT Hub");

    setInterval(() => {
        // Read first 3 registers
        modbusClient.readHoldingRegisters(0, 3)
            .then((resp) => {
                const values = resp.response._body._valuesAsArray;
                const temp = values[0];
                const humidity = values[1];
                const vibration = values[2];

                console.log(`Read from Slave => Temp: ${temp}, Humidity: ${humidity}, Vibration: ${vibration}`);
                sendData(temp, humidity, vibration);
            })
            .catch((err) => console.log("Modbus read error:", err.message));
    }, 3000);
}).catch(err => console.log("Azure Connection failed", err));
