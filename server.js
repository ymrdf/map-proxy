const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());

const client = axios.create({
  timeout: 15000,
  headers: {
    // Nominatim要求带UA
    "User-Agent": "MyGeocoderProxy/1.0",
  },
});

// 地址搜索
app.get("/search", async (req, res) => {
  try {
    const result = await client.get(
      "https://nominatim.openstreetmap.org/search",
      {
        params: {
          ...req.query,
          format: "jsonv2",
        },
      }
    );

    res.json(result.data);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// 逆地理编码
app.get("/reverse", async (req, res) => {
  try {
    const result = await client.get(
      "https://nominatim.openstreetmap.org/reverse",
      {
        params: {
          ...req.query,
          format: "jsonv2",
        },
      }
    );

    res.json(result.data);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

const PORT = process.env.PORT || 7101;

app.listen(PORT, () => {
  console.log(`server started: ${PORT}`);
});