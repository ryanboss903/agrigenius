import { Router, Request, Response } from 'express';

const router = Router();

// WMO Weather Code → Label + Emoji mappings (FAO/WMO standard)
const WMO_DESCRIPTIONS: Record<number, { label: string; icon: string }> = {
  0:  { label: 'Clear Sky', icon: '☀️' },
  1:  { label: 'Mainly Clear', icon: '🌤️' },
  2:  { label: 'Partly Cloudy', icon: '⛅' },
  3:  { label: 'Overcast', icon: '☁️' },
  45: { label: 'Foggy', icon: '🌫️' },
  48: { label: 'Icy Fog', icon: '🌫️' },
  51: { label: 'Light Drizzle', icon: '🌦️' },
  53: { label: 'Moderate Drizzle', icon: '🌦️' },
  55: { label: 'Heavy Drizzle', icon: '🌧️' },
  61: { label: 'Light Rain', icon: '🌧️' },
  63: { label: 'Moderate Rain', icon: '🌧️' },
  65: { label: 'Heavy Rain', icon: '🌧️' },
  71: { label: 'Light Snowfall', icon: '🌨️' },
  73: { label: 'Moderate Snowfall', icon: '🌨️' },
  75: { label: 'Heavy Snowfall', icon: '❄️' },
  77: { label: 'Snow Grains', icon: '🌨️' },
  80: { label: 'Light Showers', icon: '🌦️' },
  81: { label: 'Scattered Showers', icon: '🌦️' },
  82: { label: 'Violent Showers', icon: '⛈️' },
  85: { label: 'Light Sleet', icon: '🌨️' },
  86: { label: 'Heavy Sleet', icon: '🌨️' },
  95: { label: 'Thunderstorm', icon: '⛈️' },
  96: { label: 'Thunderstorm w/ Hail', icon: '⛈️' },
  99: { label: 'Thunderstorm w/ Heavy Hail', icon: '⛈️' },
};

// Produce Kenya-specific agronomic advisories based on weather
function buildAdvisory(rainMm: number, rainProb: number, wmoCode: number, maxTemp: number): {
  text: string;
  type: 'good' | 'warning' | 'alert';
} {
  if (wmoCode >= 95) {
    return { text: 'Thunderstorm risk. Secure livestock, stay out of open fields, do NOT spray chemicals.', type: 'alert' };
  }
  if (rainMm >= 15 || wmoCode === 65 || wmoCode === 82) {
    return { text: 'Heavy rain forecast. Protect dried grain in hermetic storage. Avoid tillage and spray operations.', type: 'alert' };
  }
  if (rainMm >= 5 || rainProb >= 70) {
    return { text: 'Showers expected. Complete harvesting activities before afternoon. Avoid foliar spray.', type: 'warning' };
  }
  if (wmoCode <= 1 && rainMm < 1) {
    return { text: 'Ideal dry conditions for fungicide/foliar spraying, threshing, and sun-drying of grain.', type: 'good' };
  }
  if (maxTemp >= 32) {
    return { text: 'High heat day. Irrigate in early morning or evening. Protect seedlings from scorching.', type: 'warning' };
  }
  return { text: 'Moderate field conditions. Good day for weeding, scouting, and crop monitoring.', type: 'good' };
}

// Kenya county → coordinates map (major agricultural counties)
const KENYA_COUNTY_COORDS: Record<string, { lat: number; lng: number; name: string }> = {
  'trans nzoia':   { lat: 1.0166,  lng: 35.0062, name: 'Trans Nzoia' },
  'uasin gishu':   { lat: 0.5143,  lng: 35.2698, name: 'Uasin Gishu' },
  'nandi':         { lat: 0.1836,  lng: 35.1162, name: 'Nandi' },
  'nakuru':        { lat: -0.3031, lng: 36.0800, name: 'Nakuru' },
  'nairobi':       { lat: -1.2921, lng: 36.8219, name: 'Nairobi' },
  'kirinyaga':     { lat: -0.6598, lng: 37.3828, name: 'Kirinyaga' },
  'nyeri':         { lat: -0.4167, lng: 36.9500, name: 'Nyeri' },
  'meru':          { lat: 0.0469,  lng: 37.6490, name: 'Meru' },
  'embu':          { lat: -0.5333, lng: 37.4500, name: 'Embu' },
  'machakos':      { lat: -1.5167, lng: 37.2667, name: 'Machakos' },
  'kajiado':       { lat: -1.8500, lng: 36.7800, name: 'Kajiado' },
  'kisumu':        { lat: -0.1022, lng: 34.7617, name: 'Kisumu' },
  'kisii':         { lat: -0.6817, lng: 34.7667, name: 'Kisii' },
  'bungoma':       { lat: 0.5635,  lng: 34.5606, name: 'Bungoma' },
  'kakamega':      { lat: 0.2827,  lng: 34.7519, name: 'Kakamega' },
  'siaya':         { lat: -0.0607, lng: 34.2880, name: 'Siaya' },
  'nyandarua':     { lat: -0.1806, lng: 36.3500, name: 'Nyandarua' },
  'murang\'a':     { lat: -0.7833, lng: 37.1500, name: "Murang'a" },
  'kiambu':        { lat: -1.0333, lng: 36.8500, name: 'Kiambu' },
  'mombasa':       { lat: -4.0435, lng: 39.6682, name: 'Mombasa' },
  'kwale':         { lat: -4.1833, lng: 39.4500, name: 'Kwale' },
  'kilifi':        { lat: -3.5133, lng: 39.9102, name: 'Kilifi' },
  'taita taveta':  { lat: -3.3500, lng: 38.3500, name: 'Taita Taveta' },
  'busia':         { lat: 0.4608,  lng: 34.1114, name: 'Busia' },
  'vihiga':        { lat: 0.0867,  lng: 34.7167, name: 'Vihiga' },
  'elgeyo marakwet': { lat: 0.7000, lng: 35.5000, name: 'Elgeyo-Marakwet' },
  'kericho':       { lat: -0.3667, lng: 35.2833, name: 'Kericho' },
  'bomet':         { lat: -0.7833, lng: 35.3500, name: 'Bomet' },
  'nyamira':       { lat: -0.5667, lng: 34.9333, name: 'Nyamira' },
  'homa bay':      { lat: -0.5167, lng: 34.4500, name: 'Homa Bay' },
  'migori':        { lat: -1.0634, lng: 34.4731, name: 'Migori' },
};

function resolveCounty(county: string): { lat: number; lng: number; name: string } {
  const key = county.toLowerCase().trim();
  return KENYA_COUNTY_COORDS[key] || KENYA_COUNTY_COORDS['uasin gishu']; // Default: Eldoret (main grain belt)
}

// In-memory cache: { key: string, data: any, fetchedAt: number }
const weatherCache = new Map<string, { data: any; fetchedAt: number }>();
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

// GET /api/weather and /api/weather/forecast
const handleWeather = async (req: Request, res: Response): Promise<void> => {
  try {
    const countyParam = (req.query.county as string) || 'Uasin Gishu';
    const latParam = req.query.lat ? parseFloat(req.query.lat as string) : null;
    const lngParam = (req.query.lng || req.query.lon) ? parseFloat((req.query.lng || req.query.lon) as string) : null;

    const resolved = resolveCounty(countyParam);
    const lat = latParam ?? resolved.lat;
    const lng = lngParam ?? resolved.lng;
    const countyName = resolved.name;

    const cacheKey = `${lat.toFixed(3)}_${lng.toFixed(3)}`;
    const cached = weatherCache.get(cacheKey);
    if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
      res.json({ ...cached.data, source: 'cache' });
      return;
    }

    // Open-Meteo API — completely free, no API key needed
    const url = new URL('https://api.open-meteo.com/v1/forecast');
    url.searchParams.set('latitude', lat.toString());
    url.searchParams.set('longitude', lng.toString());
    url.searchParams.set('current', 'temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,apparent_temperature');
    url.searchParams.set('daily', 'temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,weather_code,wind_speed_10m_max');
    url.searchParams.set('timezone', 'Africa/Nairobi');
    url.searchParams.set('forecast_days', '3');
    url.searchParams.set('wind_speed_unit', 'kmh');

    const response = await fetch(url.toString(), {
      headers: { 'Accept': 'application/json' },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      res.status(502).json({ error: 'Weather service temporarily unavailable.' });
      return;
    }

    const raw = await response.json();

    // Build 3-day structured forecast
    const days = raw.daily.time.map((dateStr: string, i: number) => {
      const maxTemp = raw.daily.temperature_2m_max[i];
      const minTemp = raw.daily.temperature_2m_min[i];
      const rainMm = raw.daily.precipitation_sum[i] ?? 0;
      const rainProb = raw.daily.precipitation_probability_max[i] ?? 0;
      const wmoCode = raw.daily.weather_code[i];
      const windMax = raw.daily.wind_speed_10m_max[i];

      const wmoInfo = WMO_DESCRIPTIONS[wmoCode] || { label: 'Variable Clouds', icon: '🌤️' };
      const advisory = buildAdvisory(rainMm, rainProb, wmoCode, maxTemp);

      const date = new Date(dateStr);
      const dayLabel = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : date.toLocaleDateString('en-KE', { weekday: 'long' });
      const dateLabel = date.toLocaleDateString('en-KE', { month: 'short', day: 'numeric' });

      return {
        day: dayLabel,
        date: dateLabel,
        dateISO: dateStr,
        temp: `${Math.round(maxTemp)}°C`,
        minTemp: `${Math.round(minTemp)}°C`,
        condition: wmoInfo.label,
        icon: wmoInfo.icon,
        rain: `${rainMm.toFixed(1)} mm`,
        humidity: `${raw.current?.relative_humidity_2m ?? '--'}%`,
        wind: `${Math.round(windMax)} km/h`,
        rainProbability: rainProb,
        wmoCode,
        advisory: advisory.text,
        advisoryType: advisory.type,
      };
    });

    // Current conditions
    const current = {
      temp: `${Math.round(raw.current.temperature_2m)}°C`,
      feelsLike: `${Math.round(raw.current.apparent_temperature)}°C`,
      humidity: `${raw.current.relative_humidity_2m}%`,
      wind: `${Math.round(raw.current.wind_speed_10m)} km/h`,
      rain: `${(raw.current.precipitation ?? 0).toFixed(1)} mm`,
      icon: (WMO_DESCRIPTIONS[raw.current.weather_code] || { icon: '🌤️' }).icon,
      condition: (WMO_DESCRIPTIONS[raw.current.weather_code] || { label: 'Partly Cloudy' }).label,
    };

    const result = {
      county: countyName,
      lat,
      lng,
      current,
      days,
      forecast: days,
      elevation: `${Math.round(raw.elevation ?? 0)} m`,
      source: 'open-meteo',
      fetchedAt: new Date().toISOString(),
    };

    weatherCache.set(cacheKey, { data: result, fetchedAt: Date.now() });
    res.json(result);
  } catch (err: any) {
    console.error('[WEATHER ERROR]:', err.message);
    res.status(500).json({ error: 'Failed to retrieve weather data.' });
  }
};

router.get('/', handleWeather);
router.get('/forecast', handleWeather);

export default router;
