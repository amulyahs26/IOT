const {Client,Message} = require('azure-iot-device');

const {Mqtt} = require('azure-iot-device-mqtt');
const { timeStamp } = require('console');

const connString = "HostName=amulyaiothub.azure-devices.net;DeviceId=amulya02;SharedAccessKey=kPhDoYNGwG+7Rw3EWMy2P/FqbKPxt3ECuKt3mFGrIZI=";

const client = Client.fromConnectionString(connString,Mqtt);

client.open((err)=>{
    if(err){
        console.log("Connection Error",err)
    }else{
        console.log("Connected to Azure IoT Hub");
        client.on('message',(msg)=>{
            console.log("msg",msg)
            console.log("Message received from Azure IoT Hub",msg.getData().toString());
            client.complete(msg,(err)=>{
                if(err){
                    console.log("Error completion",err.toString())
                }else{
                    console.log("Message and completion received successfully")
                }
            })
        })

    }
})