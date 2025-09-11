const mqtt = require('mqtt');
const { Client, Message } = require('azure-iot-device');
const { Mqtt: AzureMqtt } = require('azure-iot-device-mqtt');

// ----- Azure IoT Hub Setup -----
const connectionString = 'HostName=amulyaiothub.azure-devices.net;DeviceId=amulya03;SharedAccessKey=c+mWG0xyNFBGZ2GHYMfuzRspMvbfsYwbWfM6EZGjhS4=';
const azureClient = Client.fromConnectionString(connectionString, AzureMqtt);

azureClient.open()
  .then(() => console.log('Connected to Azure IoT Hub'))
  .catch(err => console.error('Azure Connection Error:', err));

function sendToAzure(topic, payload) {
  const message = new Message(JSON.stringify({ topic, payload }));
  azureClient.sendEvent(message, (err) => {
    if (err) console.error('Error sending to Azure:', err);
    else console.log('Forwarded message to Azure:', payload);
  });
}

// ----- MQTT Subscriber (Filtered) -----
const mqttClient = mqtt.connect('mqtt://test.mosquitto.org:1883');
const myTopic = 'sensor/data/'; // Only subscribe to this topic

mqttClient.on('connect', () => {
  console.log('Connected to Public MQTT Broker');
  mqttClient.subscribe(myTopic, (err) => {
    if (err) console.error('Subscribe Error:', err);
    else console.log(`Subscribed to topic: ${myTopic}`);
  });
});

mqttClient.on('message', (topic, message) => {
  // Ignore messages from other topics just in case
  if (topic === myTopic) {
    const payload = message.toString();
    console.log(`Received message on topic ${topic}: ${payload}`);
    sendToAzure(topic, payload);
  }
});
