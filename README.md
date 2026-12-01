<div id="header" align="center">
  <img src="https://github.com/inBiot-dev/lora-decoders/assets/115996960/785bc6ec-1c10-465e-8f5f-3c91c01f8c28" width="100"/>
</div>
<div id="badges" align="center">
  <a href="https://www.linkedin.com/company/inbiot/">
    <img src="https://img.shields.io/badge/LinkedIn-blue?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/>
  </a>
  <a href="https://twitter.com/inbiot_es">
    <img src="https://img.shields.io/badge/-black?style=for-the-badge&logo=X&logoColor=white" alt="X"/>
  </a>
  <a href="https://www.facebook.com/inBiot.es/">
    <img src="https://img.shields.io/badge/Facebook-blue?style=for-the-badge&logo=facebook&logoColor=white" alt="Facebook"/>
  </a>
</div>

# LoRaWAN Decoders

Sample functions for inBiot IoT Device Decoders for LoRaWAN integration

## Control Version

| Version | Description                               | Link                                                                  | Deployment Date     | Upgrades                                                                                                                                       |
| ------- | ----------------------------------------- | --------------------------------------------------------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.4 | Decoder & Encoder for inBiot FW with "sensor not integrated" codes | <a href="https://github.com/inBiot-dev/lora-decoders/tree/develop/V1.4"><img src="https://img.shields.io/badge/V1.4-blue?style=for-the-badge&logo=github" alt="Link"/></a> | TBD | <dl> <li> Sensor not integrated code (0xFFFE / 0xFE): field omitted </li> <li> Signed temperature (negative values) </li> <li> PM1 and PM4 on MICA </li> </dl> |
| 1.3 | Decoder & Encoder for inBiot FW Versions 2.6 - 3.x | <a href="https://github.com/inBiot-dev/lora-decoders/tree/develop/V1.3"><img src="https://img.shields.io/badge/V1.3-blue?style=for-the-badge&logo=github" alt="Link"/></a> | March 23th, 2026 | <dl> <li> Added Indicator Led configuration </li> <li> Added Touch configuration </li> <li> Added encoder for downlink messages </li> <li> Formaldehyde preheating state </li> </dl> |
| 1.2     | Decoder for inBiot FW Versions 2.4 - 2.5 | <a href="https://github.com/inBiot-dev/lora-decoders/tree/develop/V1.2"><img src="https://img.shields.io/badge/V1.2-blue?style=for-the-badge&logo=github" alt="Link"/></a> | October 10th, 2024  | <dl> <li> Added support for WiFi configuration</li> <li> Added LoRaWAN region and channel mask</li> <li> Added reset reason</li> <li> Added thermal, virus, and IAQ indices</li> </dl> |
| 1.1     | Decoder for inBiot FW Versions 2.2 - 2.3  | <a href="https://github.com/inBiot-dev/lora-decoders/tree/develop/V1.1"><img src="https://img.shields.io/badge/V1.1-blue?style=for-the-badge&logo=github" alt="Link"/></a> | April 22nd, 2024    | <dl> <li> Ventilation index on data message</li> <li> Mica type on data message </li> <li> Preheating CO, O3 and NO2 sensor notification</li> </dl> |
| 1.0     | Decoder for inBiot FW Versions 1.0 - 2.1  | <a href="https://github.com/inBiot-dev/lora-decoders/tree/develop/V1.0"><img src="https://img.shields.io/badge/V1.0-blue?style=for-the-badge&logo=github" alt="Link"/></a> | February 12th, 2024 | Default decoder


# Codecs
Sample Functions for inBiot IoT Device Encoders and Decoders

## The following platforms are supported
* [The Things Network](https://www.thethingsnetwork.org/)
* [Chirpstack v3 / Chirpstack v4](https://www.chirpstack.io/)
* [Milesight DeviceHub V2](https://www.milesight.com/iot/product/devicehub)
