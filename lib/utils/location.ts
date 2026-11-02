// Kenyan County Centroids and Sub-Counties for all 47 counties
export const KENYA_COUNTY_COORDINATES: Record<
  string,
  { lat: number; lng: number; subcounties: string[]; zone: string }
> = {
  // Central Highlands
  "Kiambu": {
    lat: -1.1714,
    lng: 36.8356,
    subcounties: ["Kiambu Town", "Gatundu North", "Gatundu South", "Limuru", "Ruiru", "Thika", "Kikuyu", "Lari", "Githunguri", "Kabete", "Juja"],
    zone: "Central Highlands",
  },
  "Kirinyaga": {
    lat: -0.4989,
    lng: 37.2803,
    subcounties: ["Mwea East", "Mwea West", "Kerugoya", "Kutus", "Gichugu", "Ndia"],
    zone: "Central Highlands",
  },
  "Murang'a": {
    lat: -0.7211,
    lng: 37.1526,
    subcounties: ["Murang'a Town", "Kangema", "Mathioya", "Kigumo", "Kandara", "Gatanga", "Maragua"],
    zone: "Central Highlands",
  },
  "Nyeri": {
    lat: -0.4197,
    lng: 36.9511,
    subcounties: ["Nyeri Town", "Mathira East", "Mathira West", "Othaya", "Tetu", "Kieni East", "Kieni West", "Mukurweini"],
    zone: "Central Highlands",
  },
  "Nyandarua": {
    lat: -0.1804,
    lng: 36.3688,
    subcounties: ["Ol Kalou", "Kinangop", "Ndaragwa", "Ol Joro Orok", "Kipipiri"],
    zone: "Central Highlands",
  },

  // North & South Rift Valley (Grain & Dairy Belt)
  "Trans Nzoia": {
    lat: 1.018,
    lng: 35.006,
    subcounties: ["Kitale", "Cherangany", "Kwanza", "Endebess", "Saboti"],
    zone: "Rift Valley",
  },
  "Uasin Gishu": {
    lat: 0.5143,
    lng: 35.2698,
    subcounties: ["Eldoret", "Soy", "Turbo", "Moiben", "Ainabkoi", "Kapseret", "Kesses"],
    zone: "Rift Valley",
  },
  "Nakuru": {
    lat: -0.3031,
    lng: 36.08,
    subcounties: ["Nakuru Town", "Njoro", "Rongai", "Naivasha", "Gilgil", "Molo", "Subukia", "Kuresoi North", "Kuresoi South", "Bahati"],
    zone: "Rift Valley",
  },
  "Kericho": {
    lat: -0.3677,
    lng: 35.2831,
    subcounties: ["Kericho Town", "Ainamoi", "Belgut", "Bureti", "Litein", "Kipkelion East", "Kipkelion West", "Soin/Sigowet"],
    zone: "Rift Valley",
  },
  "Bomet": {
    lat: -0.7813,
    lng: 35.3416,
    subcounties: ["Bomet Central", "Chepalungu", "Sotik", "Konoin", "Bomet East", "Kapletundo"],
    zone: "Rift Valley",
  },
  "Nandi": {
    lat: 0.1836,
    lng: 35.1269,
    subcounties: ["Kapsabet", "Emgwen", "Mosop", "Nandi Hills", "Chesumei", "Aldai", "Tinderet"],
    zone: "Rift Valley",
  },
  "Narok": {
    lat: -1.0783,
    lng: 35.8601,
    subcounties: ["Narok Town", "Narok North", "Narok South", "Narok East", "Narok West", "Transmara East", "Transmara West", "Kilgoris"],
    zone: "Rift Valley",
  },
  "Baringo": {
    lat: 0.4695,
    lng: 35.7426,
    subcounties: ["Kabarnet", "Baringo Central", "Baringo North", "Baringo South", "Eldama Ravine", "Mogotio", "Tiaty"],
    zone: "Rift Valley",
  },
  "Elgeyo-Marakwet": {
    lat: 0.8037,
    lng: 35.5344,
    subcounties: ["Iten", "Keiyo North", "Keiyo South", "Marakwet East", "Marakwet West"],
    zone: "Rift Valley",
  },
  "Laikipia": {
    lat: 0.3606,
    lng: 36.7828,
    subcounties: ["Nanyuki", "Laikipia East", "Laikipia West", "Laikipia North", "Nyahururu"],
    zone: "Rift Valley",
  },
  "Kajiado": {
    lat: -1.85,
    lng: 36.7833,
    subcounties: ["Kitengela", "Ngong", "Kajiado North", "Kajiado Central", "Kajiado East", "Kajiado West", "Loitokitok"],
    zone: "Rift Valley",
  },
  "West Pokot": {
    lat: 1.2333,
    lng: 35.1167,
    subcounties: ["Kapenguria", "Sigor", "Kacheliba", "Pokot South"],
    zone: "Rift Valley",
  },
  "Turkana": {
    lat: 3.1167,
    lng: 35.6,
    subcounties: ["Lodwar", "Turkana Central", "Turkana West", "Turkana East", "Turkana South", "Turkana North", "Loima"],
    zone: "Rift Valley",
  },
  "Samburu": {
    lat: 1.2801,
    lng: 36.6997,
    subcounties: ["Maralal", "Samburu West", "Samburu East", "Samburu North"],
    zone: "Rift Valley",
  },

  // Western & Lake Basin
  "Kakamega": {
    lat: 0.2827,
    lng: 34.7519,
    subcounties: ["Kakamega Town", "Lurambi", "Malava", "Lugari", "Navakholo", "Mumias East", "Mumias West", "Matungu", "Butere", "Khwisero", "Shinyalu", "Ikolomani"],
    zone: "Western & Lake Victoria",
  },
  "Bungoma": {
    lat: 0.5696,
    lng: 34.5584,
    subcounties: ["Bungoma Town", "Kanduyi", "Webuye East", "Webuye West", "Sirisia", "Bumula", "Kimilili", "Mt Elgon", "Kabuchai", "Tongaren"],
    zone: "Western & Lake Victoria",
  },
  "Busia": {
    lat: 0.4608,
    lng: 34.1115,
    subcounties: ["Busia Town", "Matayos", "Teso North", "Teso South", "Nambale", "Funyula", "Butula", "Samia"],
    zone: "Western & Lake Victoria",
  },
  "Vihiga": {
    lat: 0.0806,
    lng: 34.7226,
    subcounties: ["Mbale", "Sabatia", "Vihiga", "Hamisi", "Luanda", "Emuhaya"],
    zone: "Western & Lake Victoria",
  },
  "Kisumu": {
    lat: -0.0917,
    lng: 34.768,
    subcounties: ["Kisumu Central", "Kisumu East", "Kisumu West", "Nyakach", "Muhoroni", "Seme", "Nyando"],
    zone: "Western & Lake Victoria",
  },
  "Kisii": {
    lat: -0.6817,
    lng: 34.7667,
    subcounties: ["Kisii Town", "Kitutu Chache North", "Kitutu Chache South", "Nyaribari Chache", "Nyaribari Masaba", "Bonchari", "South Mugirango", "Bomachoge Borabu", "Bomachoge Chache", "Bobasi"],
    zone: "Western & Lake Victoria",
  },
  "Nyamira": {
    lat: -0.5633,
    lng: 34.9358,
    subcounties: ["Nyamira Town", "Borabu", "Manga", "Masaba North", "West Mugirango"],
    zone: "Western & Lake Victoria",
  },
  "Siaya": {
    lat: -0.0607,
    lng: 34.2878,
    subcounties: ["Siaya Town", "Alego Usonga", "Bondo", "Gem", "Rarieda", "Ugunja", "Ugenya"],
    zone: "Western & Lake Victoria",
  },
  "Homa Bay": {
    lat: -0.5273,
    lng: 34.4571,
    subcounties: ["Homa Bay Town", "Ndhiwa", "Rangwe", "Mbita", "Suba North", "Suba South", "Kasipul", "Kabondo Kasipul", "Karachuonyo"],
    zone: "Western & Lake Victoria",
  },
  "Migori": {
    lat: -1.0634,
    lng: 34.4731,
    subcounties: ["Migori Town", "Suna East", "Suna West", "Rongo", "Awendo", "Kuria East", "Kuria West", "Uriri", "Nyatike"],
    zone: "Western & Lake Victoria",
  },

  // Eastern & Mount Kenya
  "Meru": {
    lat: 0.0463,
    lng: 37.6559,
    subcounties: ["Meru Town", "Imenti North", "Imenti South", "Central Imenti", "Buuri", "Tigania East", "Tigania West", "Tigania Central", "Igembe North", "Igembe South", "Igembe Central", "Maua"],
    zone: "Eastern & Mt Kenya",
  },
  "Embu": {
    lat: -0.5344,
    lng: 37.4567,
    subcounties: ["Embu Town", "Manyatta", "Runyenjes", "Mbeere North", "Mbeere South"],
    zone: "Eastern & Mt Kenya",
  },
  "Tharaka-Nithi": {
    lat: -0.3,
    lng: 37.8,
    subcounties: ["Chuka", "Maara", "Tharaka North", "Tharaka South"],
    zone: "Eastern & Mt Kenya",
  },
  "Machakos": {
    lat: -1.5177,
    lng: 37.2634,
    subcounties: ["Machakos Town", "Mwala", "Kangundo", "Matungulu", "Kathiani", "Athi River (Mavoko)", "Yatta", "Masinga"],
    zone: "Eastern & Mt Kenya",
  },
  "Makueni": {
    lat: -1.7826,
    lng: 37.6288,
    subcounties: ["Wote", "Makueni", "Kaiti", "Kibwezi East", "Kibwezi West", "Kilome", "Mbooni"],
    zone: "Eastern & Mt Kenya",
  },
  "Kitui": {
    lat: -1.3683,
    lng: 38.0106,
    subcounties: ["Kitui Town", "Kitui Central", "Kitui East", "Kitui Rural", "Kitui South", "Kitui West", "Mwingi Central", "Mwingi North", "Mwingi West"],
    zone: "Eastern & Mt Kenya",
  },
  "Isiolo": {
    lat: 0.3546,
    lng: 37.5822,
    subcounties: ["Isiolo Town", "Merti", "Garbatulla"],
    zone: "Eastern & Mt Kenya",
  },
  "Marsabit": {
    lat: 2.3347,
    lng: 37.9904,
    subcounties: ["Marsabit Town", "Saku", "North Horr", "Moyale", "Laisamis"],
    zone: "Eastern & Mt Kenya",
  },

  // Coast & North Eastern
  "Mombasa": {
    lat: -4.0435,
    lng: 39.6682,
    subcounties: ["Nyali", "Mvita", "Kisauni", "Likoni", "Changamwe", "Jomvu"],
    zone: "Coast",
  },
  "Kilifi": {
    lat: -3.5107,
    lng: 39.9093,
    subcounties: ["Kilifi Town", "Malindi", "Kilifi North", "Kilifi South", "Kaloleni", "Magarini", "Ganze", "Rabai"],
    zone: "Coast",
  },
  "Kwale": {
    lat: -4.1816,
    lng: 39.4606,
    subcounties: ["Matuga", "Msambweni", "Lungalunga", "Kinango", "Diani"],
    zone: "Coast",
  },
  "Taita-Taveta": {
    lat: -3.3161,
    lng: 38.3567,
    subcounties: ["Voi", "Wundanyi", "Taveta", "Mwatate"],
    zone: "Coast",
  },
  "Lamu": {
    lat: -2.2717,
    lng: 40.902,
    subcounties: ["Lamu Town", "Lamu West", "Lamu East"],
    zone: "Coast",
  },
  "Tana River": {
    lat: -1.5,
    lng: 39.5,
    subcounties: ["Hola", "Garsen", "Galole", "Bura"],
    zone: "Coast",
  },
  "Garissa": {
    lat: -0.4532,
    lng: 39.6461,
    subcounties: ["Garissa Township", "Dadaab", "Fafi", "Ijara", "Lagdera", "Balambala"],
    zone: "Coast & North Eastern",
  },
  "Wajir": {
    lat: 1.7471,
    lng: 40.0573,
    subcounties: ["Wajir Town", "Wajir East", "Wajir West", "Wajir North", "Wajir South", "Tarbaj", "Eldas"],
    zone: "Coast & North Eastern",
  },
  "Mandera": {
    lat: 3.9373,
    lng: 41.8569,
    subcounties: ["Mandera Town", "Mandera East", "Mandera West", "Mandera South", "Mandera North", "Banissa", "Lafey"],
    zone: "Coast & North Eastern",
  },

  // Capital Urban County
  "Nairobi": {
    lat: -1.286389,
    lng: 36.817223,
    subcounties: ["Westlands", "Dagoretti North", "Dagoretti South", "Kasarani", "Embakasi", "Langata", "Kibra", "Roysambu", "Kamukunji", "Starehe", "Ruaraka"],
    zone: "Central Urban",
  },
};

export const KENYA_ZONES = [
  "All Kenya",
  "Central Highlands",
  "Rift Valley",
  "Western & Lake Victoria",
  "Eastern & Mt Kenya",
  "Coast",
];

export interface DetectedLocation {
  county: string;
  subcounty: string;
  latitude: number;
  longitude: number;
  method: "gps" | "ip" | "manual" | "nearest_county";
  accuracyDesc: string;
  accuracyMeters?: number;
  isCellularFallback?: boolean;
  timestamp?: number;
}

// Haversine formula to compute nearest county from precise GPS coordinates
export function findNearestKenyanCounty(
  lat: number,
  lng: number
): { county: string; subcounty: string; distanceKm: number } {
  let minDistance = Infinity;
  let bestCounty = "Nairobi";
  let bestSubcounty = "Westlands";

  const toRad = (v: number) => (v * Math.PI) / 180;
  const R = 6371; // km

  for (const [cName, data] of Object.entries(KENYA_COUNTY_COORDINATES)) {
    const dLat = toRad(data.lat - lat);
    const dLng = toRad(data.lng - lng);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat)) * Math.cos(toRad(data.lat)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const dist = R * c;

    if (dist < minDistance) {
      minDistance = dist;
      bestCounty = cName;
      bestSubcounty = data.subcounties[0] || cName;
    }
  }

  return { county: bestCounty, subcounty: bestSubcounty, distanceKm: Math.round(minDistance) };
}

// Clean county name helper
function cleanCountyName(raw: string): string {
  if (!raw) return "";
  let cleaned = raw.replace(/\s+County$/i, "").replace(/^County of\s+/i, "").trim();
  // Match against our catalog case-insensitively
  const match = Object.keys(KENYA_COUNTY_COORDINATES).find(
    (c) => c.toLowerCase() === cleaned.toLowerCase()
  );
  return match || cleaned;
}

// Multi-Tier Reverse Geocoder for Kenya
async function reverseGeocodeKenya(
  lat: number,
  lng: number
): Promise<{ county: string; subcounty: string } | null> {
  // Tier 1: BigDataCloud Reverse Geocoding (Free, instant, excellent Kenya administrative data)
  try {
    const bdcRes = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`,
      { signal: AbortSignal.timeout(4500) }
    );
    if (bdcRes.ok) {
      const bdcData = await bdcRes.json();
      const rawCounty = bdcData.principalSubdivision || "";
      const locality = bdcData.locality || bdcData.city || "";
      const matched = cleanCountyName(rawCounty);

      if (matched && KENYA_COUNTY_COORDINATES[matched]) {
        return {
          county: matched,
          subcounty: locality || KENYA_COUNTY_COORDINATES[matched].subcounties[0] || matched,
        };
      }
    }
  } catch {
    // Continue to Tier 2
  }

  // Tier 2: OpenStreetMap Nominatim
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=14&addressdetails=1`,
      {
        headers: {
          "Accept-Language": "en",
          "User-Agent": "AgriGenius-Kenya-Precision-Agri/2.0 (contact: support@agrigenius.ke)",
        },
        signal: AbortSignal.timeout(4500),
      }
    );
    if (res.ok) {
      const data = await res.json();
      const addr = data.address || {};
      let county = addr.county || addr.state || addr.region || "";
      let subcounty = addr.suburb || addr.town || addr.city_district || addr.village || addr.city || "";

      county = cleanCountyName(county);
      if (county && KENYA_COUNTY_COORDINATES[county]) {
        return {
          county,
          subcounty: subcounty || KENYA_COUNTY_COORDINATES[county].subcounties[0] || county,
        };
      }
    }
  } catch {
    // Continue to Tier 3
  }

  // Tier 3: Mathematical nearest Kenyan county from exact coordinates
  const nearest = findNearestKenyanCounty(lat, lng);
  return { county: nearest.county, subcounty: nearest.subcounty };
}

// IP-based Location Fallback (warns if cellular carrier routed through Nairobi)
export async function detectLocationByIP(): Promise<DetectedLocation | null> {
  try {
    const res = await fetch("https://ipapi.co/json/", { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error("ipapi failed");
    const data = await res.json();
    if (!data || data.error) throw new Error("ipapi returned error");

    const lat = data.latitude;
    const lng = data.longitude;
    const city = data.city || "";
    const region = (data.region || "").replace(/ County$/i, "").trim();
    const org = (data.org || "").toLowerCase();

    // Kenya mobile operators route traffic via Nairobi
    const isCellularCarrier =
      org.includes("safaricom") || org.includes("airtel") || org.includes("telkom") || org.includes("jamii");

    let county = Object.keys(KENYA_COUNTY_COORDINATES).find(
      (c) => c.toLowerCase() === region.toLowerCase() || c.toLowerCase() === city.toLowerCase()
    );

    let subcounty = city;
    if (!county && lat && lng) {
      const nearest = findNearestKenyanCounty(lat, lng);
      county = nearest.county;
      if (!subcounty) subcounty = nearest.subcounty;
    }

    if (county && lat && lng) {
      return {
        county,
        subcounty: subcounty || KENYA_COUNTY_COORDINATES[county]?.subcounties[0] || county,
        latitude: lat,
        longitude: lng,
        method: "ip",
        accuracyDesc: isCellularCarrier
          ? "Cellular IP estimate (Gateway in Nairobi) — Please calibrate"
          : `Network IP location (${city || county})`,
        isCellularFallback: isCellularCarrier,
        timestamp: Date.now(),
      };
    }
  } catch {}

  return null;
}

export interface DetectOptions {
  forceFresh?: boolean;
  timeoutMs?: number;
}

// Master Detection Function with Freshness Guarantee
export async function detectRealLocation(options: DetectOptions = {}): Promise<DetectedLocation> {
  const forceFresh = options.forceFresh ?? true;
  const timeoutMs = options.timeoutMs ?? 15000;

  // 1. Try HTML5 Geolocation API with high accuracy & zero cache age
  if (typeof window !== "undefined" && "geolocation" in navigator) {
    try {
      const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: timeoutMs,
          maximumAge: forceFresh ? 0 : 30000,
        });
      });

      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const accuracy = Math.round(pos.coords.accuracy || 25);

      // Reverse geocode GPS coords
      const geoResult = await reverseGeocodeKenya(lat, lng);
      const county = geoResult?.county || findNearestKenyanCounty(lat, lng).county;
      const subcounty = geoResult?.subcounty || KENYA_COUNTY_COORDINATES[county]?.subcounties[0] || county;

      const detected: DetectedLocation = {
        county,
        subcounty,
        latitude: lat,
        longitude: lng,
        method: "gps",
        accuracyDesc: `Live Satellite GPS Pinpoint (±${accuracy}m)`,
        accuracyMeters: accuracy,
        isCellularFallback: false,
        timestamp: Date.now(),
      };

      // Cache fresh location locally
      saveCachedLocation(detected);
      return detected;
    } catch (gpsError: any) {
      console.warn("GPS detection failed or denied, trying fallback:", gpsError?.message || gpsError);
    }
  }

  // 2. Check for recently saved user location in localStorage before defaulting to generic IP
  const cached = getCachedLocation();
  if (cached && !forceFresh && Date.now() - (cached.timestamp || 0) < 24 * 60 * 60 * 1000) {
    return cached;
  }

  // 3. Fallback to IP Geolocation
  const ipLocation = await detectLocationByIP();
  if (ipLocation) {
    saveCachedLocation(ipLocation);
    return ipLocation;
  }

  // 4. Default to Nakuru Agricultural Hub (Central Rift) instead of purely urban Nairobi
  const nakuru = KENYA_COUNTY_COORDINATES["Nakuru"];
  const fallback: DetectedLocation = {
    county: "Nakuru",
    subcounty: "Njoro",
    latitude: nakuru.lat,
    longitude: nakuru.lng,
    method: "nearest_county",
    accuracyDesc: "Standard Agricultural Hub (Tap to select your County)",
    isCellularFallback: true,
    timestamp: Date.now(),
  };

  saveCachedLocation(fallback);
  return fallback;
}

const STORAGE_KEY = "agrigenius_active_location";

export function saveCachedLocation(loc: DetectedLocation): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(loc));
    // Dispatch custom event for any listening component
    window.dispatchEvent(new CustomEvent("agrigenius:location-updated", { detail: loc }));
  } catch {}
}

export function getCachedLocation(): DetectedLocation | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
