const {Client,Message} = require('azure-iot-device');

const {Mqtt} = require('azure-iot-device-mqtt');
const { timeStamp } = require('console');

const connString = "HostName=amulyaiothub.azure-devices.net;DeviceId=amulya02;SharedAccessKey=kPhDoYNGwG+7Rw3EWMy2P/FqbKPxt3ECuKt3mFGrIZI=";

const client = Client.fromConnectionString(connString,Mqtt);

async function sendData(){
    const temp = 20 + Math.random()*10;
    const humidity = 40 + Math.random()*20;

    const payload = JSON.stringify({temp,humidity,timeStamp:new Date().toISOString()})
    const msg = new Message(payload)
    console.log("Sending the value from mqtt",payload);

    await client.sendEvent(msg)
}

client.open()
.then(()=>{
    console.log("Device is connected to the Azure IoT hub")
    setInterval(()=>{
        sendData()
    },  (3000));
}).catch(err=>console.log("Connection false",err))