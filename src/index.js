const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'geriatric-fall-detection-iot-gateway-nuxt3-ts-v2026-b56',
        category: 'Geriatric Fall Detection Ambient IoT Radar & Insole Sensor Gateway',
        tech: 'TypeScript / Nuxt 3 SSR & Nitro Universal Engine',
        source: 'Codeberg Nuxt Hub (codeberg.org/nuxt3-universal/enterprise-app)',
        status: 'OPERATIONAL',
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`[geriatric-fall-detection-iot-gateway-nuxt3-ts-v2026-b56] Enterprise Service running on port ${PORT}`);
});
