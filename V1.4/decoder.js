// Chirpstack v4
function decodeUplink(input) {
  var decoded = InbiotDeviceDecode(input.bytes);
  return { data: decoded };
}

// Chirpstack v3 and Milesight
function Decode(fPort, bytes) {
  return InbiotDeviceDecode(bytes);
}

// The Things Network
function Decoder(bytes, port) {
  return InbiotDeviceDecode(bytes);
}

function InbiotDeviceDecode(bytes) {
  var decoded = {};
  switch (bytes[0]) {
    case 0:
      // TIME TO SEND
      decoded.timeToSend = bytes[1];
      // VENTILATION TYPE
      decoded.ventilation = bytes[2];
      // LED CONFIGURATION
      decoded.ledStatus = !!bytes[3];
      // USE WIFI INSTEAD
      decoded.useWifi = !!bytes[4];
      // LORAWAN REGION
      decoded.lorawanRegion = getLoRaWANRegion(bytes[5]);
      // LORAWAN CHANNELMASK
      decoded.lorawanChannelMask = bytes[6];
      // LED CONFIGURATION
      decoded.ledConfiguration = bytes[7];
      // TOUCH ENABLE
      decoded.touchEnable = !!bytes[8];
      break;
    case 1:
      // MICA TYPE
      decoded.type = customTextDecoder(bytes, 27, 31);
      if (decoded.type === "\u0000\u0000\u0000\u0000") {
        decoded.type = "NULL";
      }
      var typeProperties = {
        MINI: true,
        MICA: true,
        PLUS: true,
        WELL: true,
        NULL: true,
      };
      if (typeProperties[decoded.type]) {
        // TEMPERATURE (signed int16, tenths of degree)
        decoded.temperature = getInt16(bytes, 1, 2) / 10.0;
        // HUMIDITY
        decoded.humidity = getUint16(bytes, 3, 4) / 10.0;
        // CO2
        setMeasure16(decoded, "co2", bytes, 5, 6, 1, null);

        if (decoded.type !== "MINI") {
          // TVOC
          setMeasure16(decoded, "tvoc", bytes, 9, 10, 1, null);
          // PM2.5
          setMeasure16(decoded, "pm2_5", bytes, 13, 14, 1, null);
          // PM10
          setMeasure16(decoded, "pm10", bytes, 17, 18, 1, null);
        }
        if (["MICA", "PLUS", "WELL", "NULL"].indexOf(decoded.type) > -1) {
          // PM1.0
          setMeasure16(decoded, "pm1_0", bytes, 11, 12, 1, null);
          // PM4
          setMeasure16(decoded, "pm4", bytes, 15, 16, 1, null);
        }
        if (["PLUS", "WELL", "NULL"].indexOf(decoded.type) > -1) {
          // CH2O
          setMeasure16(decoded, "ch2o", bytes, 7, 8, 1, "Preheating");
        }
        if (["WELL", "NULL"].indexOf(decoded.type) > -1) {
          // O3
          setMeasure16(decoded, "o3", bytes, 19, 20, 1, "Preheating");
          // NO2
          setMeasure16(decoded, "no2", bytes, 21, 22, 1, "Preheating");
          // CO
          setMeasure16(decoded, "co", bytes, 23, 24, 10, "Preheating");
        }
        // VENTILATION INDEX
        decoded.vIndex = bytes[32];
        // THERMAL INDEX
        decoded.tIndex = bytes[33];
        // VIRUS INDEX
        decoded.virusIndex = bytes[34];
        // IAQ INDEX
        decoded.iaqIndex = bytes[35];
        // MOLD PERSISTENCE INDEX (0xFE = not integrated -> omitted)
        if (bytes[36] !== 0xfe) {
          decoded.moldIndex = bytes[36] === 0xff ? "Calculating" : bytes[36];
        }
        // NOISE (0xFE = not integrated -> omitted)
        if (bytes[37] && bytes[37] !== 0xfe) {
          decoded.dB = bytes[37] === 0xff ? "Preheating" : bytes[37];
        }
        // MESSAGE COUNTER
        decoded.counter = getUint16(bytes, 25, 26);
      }
      break;
    case 2:
      // FIRMWARE VERSION
      decoded.fwVersion = getVersion(bytes, 1);
      // MODEL
      decoded.model = customTextDecoder(bytes, 4, 21);
      // MICA TYPE
      decoded.micaType = customTextDecoder(bytes, 21, 30);
      // MAC ADDRESS
      decoded.mac = getMac(bytes, 30);
      // RESET REASON
      decoded.resetReason = getResetReason(bytes[42]);

      // ----- ONLY MODBUS CONFIGURATION -----

      // MODBUS ADDRESS
      decoded.modbusAddress = bytes[36];
      // MODBUS PARITY
      decoded.modbusParity = bytes[37];
      // MODBUS BAUD RATE
      decoded.modbusBaudRate = getUint32(bytes, 38);
      break;
    default:
  }
  return decoded;
}

function customTextDecoder(bytes, start, end) {
  var result = "";
  for (var i = start; i < end; i++) {
    if (bytes[i] === 0x00) {
      break;
    }
    result += String.fromCharCode(bytes[i]);
  }
  return result;
}

// Generic 16-bit measure rule:
//   0xFFFE -> sensor not integrated: field omitted
//   0xFFFF -> preheating / sensor not OK: preheatingText if given (as in V1.3), else raw 65535
//   other  -> value / divisor
function setMeasure16(decoded, name, bytes, first, second, divisor, preheatingText) {
  var raw = getUint16(bytes, first, second);
  if (raw === 0xfffe) {
    return;
  }
  if (raw === 0xffff) {
    decoded[name] = preheatingText !== null ? preheatingText : raw;
    return;
  }
  decoded[name] = divisor === 1 ? raw : raw / divisor;
}

function getInt16(bytes, first, second) {
  var v = (bytes[first] << 8) | bytes[second];
  return v & 0x8000 ? v - 0x10000 : v;
}

function getUint16(bytes, first, second) {
  return (bytes[first] << 8) | bytes[second];
}

function getUint32(bytes, start) {
  return (
    (bytes[start] << 24) |
    (bytes[start + 1] << 16) |
    (bytes[start + 2] << 8) |
    bytes[start + 3]
  );
}
function padStartCustom(text, targetLength, padChar) {
  text = String(text);
  while (text.length < targetLength) {
    text = padChar + text;
  }
  return text;
}

function getMac(bytes, start) {
  var macBytes = bytes.slice(start, start + 6);
  var macString = "";
  for (var i = 0; i < macBytes.length; i++) {
    var hex = padStartCustom(macBytes[i].toString(16), 2, "0");
    macString += hex;
    if (i < macBytes.length - 1) {
      macString += ":";
    }
  }
  return macString.toUpperCase();
}

function getVersion(bytes, start) {
  if (bytes[start + 1] !== 0x2e) {
    var minor = bytes[start + 2];
    return bytes[start] + "." + minor;
  } else {
    return customTextDecoder(bytes, start, 4);
  }
}

function getLoRaWANRegion(region) {
  var regions = {
    0: "AS923",
    10: "AS923-JP",
    1: "AU915",
    2: "CN470",
    3: "CN779",
    4: "EU433",
    5: "EU868",
    6: "KR920",
    7: "IN865",
    8: "US915",
    9: "RU864",
  };
  return regions[region] || "UNKNOWN";
}

function getResetReason(reason) {
  var reasons = {
    0: "0 Reset reason cannot be determined",
    1: "1 Reset due to power-on event",
    2: "2 Reset by external pin",
    3: "3 Software reset via esp_restart",
    4: "4 Software reset due to exception/panic",
    5: "5 Reset due to interrupt watchdog",
    6: "6 Reset due to task watchdog",
    7: "7 Reset due to other watchdogs",
    8: "8 Reset after exiting deep sleep mode",
    9: "9 Brownout reset",
    10: "10 Reset over SDIO",
  };
  return reasons[reason] || "UNKNOWN (" + reason + ")";
}
