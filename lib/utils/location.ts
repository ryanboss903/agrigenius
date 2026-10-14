// Kenyan County Centroids for reverse geocoding fallback
export const KENYA_COUNTY_COORDINATES: Record<
  string,
  { lat: number; lng: number; subcounties: string[] }
> = {
  "Nairobi": { lat: -1.286389, lng: 36.817223, subcounties: ["Westlands", "Dagoretti", "Kasarani", "Embakasi", "Langata", "Kibra"] },
  "Kajiado": { lat: -1.85, lng: 36.7833, subcounties: ["Kitengela", "Ngong", "Kajiado North", "Kajiado Central", "Loitokitok"] },
  "Kiambu": { lat: -1.1714, lng: 36.8356, subcounties: ["Gatundu", "Limuru", "Ruiru", "Thika", "Kikuyu", "Kiambu Town"] },
  "Machakos": { lat: -1.5177, lng: 37.2634, subcounties: ["Machakos Town", "Mwala", "Kangundo", "Matungulu", "Kathiani", "Athi River"] },
  "Nakuru": { lat: -0.3031, lng: 36.08, subcounties: ["Nakuru Town", "Njoro", "Rongai", "Naivasha", "Gilgil", "Molo"] },
  "Trans Nzoia": { lat: 1.018, lng: 35.006, subcounties: ["Cherangany", "Kitale", "Kwanza", "Endebess", "Saboti"] },
  "Uasin Gishu": { lat: 0.5143, lng: 35.2698, subcounties: ["Eldoret", "Soy", "Turbo", "Moiben", "Ainabkoi", "Kapseret"] },
  "Kirinyaga": { lat: -0.4989, lng: 37.2803, subcounties: ["Mwea", "Kerugoya", "Gichugu", "Ndia"] },
  "Murang'a": { lat: -0.7211, lng: 37.1526, subcounties: ["Kigumo", "Kandara", "Kangema", "Gatanga", "Murang'a Town"] },
  "Nyeri": { lat: -0.4197, lng: 36.9511, subcounties: ["Nyeri Town", "Mathira", "Othaya", "Tetu", "Kieni"] },
  "Meru": { lat: 0.0463, lng: 37.6559, subcounties: ["Imenti North", "Imenti South", "Buuri", "Tigania", "Igembe"] },
  "Mombasa": { lat: -4.0435, lng: 39.6682, subcounties: ["Nyali", "Mvita", "Kisauni", "Likoni", "Changamwe", "Jomvu"] },
  "Kilifi": { lat: -3.5107, lng: 39.9093, subcounties: ["Malindi", "Kilifi North", "Kilifi South", "Kaloleni", "Magarini"] },
  "Kisumu": { lat: -0.0917, lng: 34.768, subcounties: ["Kisumu Central", "Kisumu East", "Kisumu West", "Nyakach", "Muhoroni"] },
  "Kisii": { lat: -0.6817, lng: 34.7667, subcounties: ["Kitutu Chache", "Nyaribari Chache", "Bonchari", "South Mugirango"] },
  "Kakamega": { lat: 0.2827, lng: 34.7519, subcounties: ["Lurambi", "Malava", "Lugari", "Navakholo", "Mumias"] },
  "Bungoma": { lat: 0.5696, lng: 34.5584, subcounties: ["Kanduyi", "Webuye", "Sirisia", "Bumula", "Kimilili"] },
  "Kericho": { lat: -0.3677, lng: 35.2831, subcounties: ["Ainamoi", "Belgut", "Bureti", "Kipkelion", "Soin/Sigowet"] },
  "Bomet": { lat: -0.7813, lng: 35.3416, subcounties: ["Bomet Central", "Chepalungu", "Sotik", "Konoin"] },
  "Narok": { lat: -1.0783, lng: 35.8601, subcounties: ["Narok North", "Narok South", "Narok East", "Transmara"] },
  "Nyandarua": { lat: -0.1804, lng: 36.3688, subcounties: ["Ol Kalou", "Kinangop", "Ndaragwa", "Ol Joro Orok"] },
  "Embu": { lat: -0.5344, lng: 37.4567, subcounties: ["Manyatta", "Runyenjes", "Mbeere North", "Mbeere South"] },
  "Laikipia": { lat: 0.3606, lng: 36.7828, subcounties: ["Laikipia East", "Laikipia West", "Laikipia North"] },
  "Kitui": { lat: -1.3683, lng: 38.0106, subcounties: ["Kitui Central", "Kitui East", "Kitui Rural", "Mwingi"] },
  "Makueni": { lat: -1.7826, lng: 37.6288, subcounties: ["Kaiti", "Makueni", "Kibwezi", "Kilome", "Mbooni"] },
  "Nandi": { lat: 0.1836, lng: 35.1269, subcounties: ["Emgwen", "Mosop", "Nandi Hills", "Chesumei", "Aldai"] },
  "Baringo": { lat: 0.4695, lng: 35.7426, subcounties: ["Baringo Central", "Baringo North", "Eldama Ravine", "Mogotio"] },
  "Elgeyo-Marakwet": { lat: 0.8037, lng: 35.5344, subcounties: ["Keiyo North", "Keiyo South", "Marakwet East", "Marakwet West"] },
  "Homa Bay": { lat: -0.5273, lng: 34.4571, subcounties: ["Homa Bay Town", "Ndhiwa", "Rangwe", "Mbita", "Suba"] },
  "Migori": { lat: -1.0634, lng: 34.4731, subcounties: ["Suna East", "Suna West", "Rongo", "Awendo", "Kuria"] },
  "Siaya": { lat: -0.0607, lng: 34.2878, subcounties: ["Alego Usonga", "Bondo", "Gem", "Rarieda", "Ugunja"] },
  "Vihiga": { lat: 0.0806, lng: 34.7226, subcounties: ["Sabatia", "Vihiga", "Hamisi", "Luanda", "Emuhaya"] },
  "Busia": { lat: 0.4608, lng: 34.1115, subcounties: ["Matayos", "Teso North", "Teso South", "Nambale", "Funyula"] },
  "Kwale": { lat: -4.1816, lng: 39.4606, subcounties: ["Matuga", "Msambweni", "Lungalunga", "Kinango"] },
  "Taita-Taveta": { lat: -3.3161, lng: 38.3567, subcounties: ["Voi", "Wundanyi", "Taveta", "Mwatate"] },
  "Lamu": { lat: -2.2717, lng: 40.902, subcounties: ["Lamu West", "Lamu East"] },
  "Tana River": { lat: -1.5, lng: 39.5, subcounties: ["Garsen", "Galole", "Bura"] },
  "Garissa": { lat: -0.4532, lng: 39.6461, subcounties: ["Garissa Township", "Dadaab", "Fafi", "Ijara"] },
  "Wajir": { lat: 1.7471, lng: 40.0573, subcounties: ["Wajir East", "Wajir West", "Wajir North", "Wajir South"] },
  "Mandera": { lat: 3.9373, lng: 41.8569, subcounties: ["Mandera East", "Mandera West", "Banissa", "Lafey"] },
  "Marsabit": { lat: 2.3347, lng: 37.9904, subcounties: ["Saku", "North Horr", "Moyale", "Laisamis"] },
  "Isiolo": { lat: 0.3546, lng: 37.5822, subcounties: ["Isiolo", "Merti", "Garbatulla"] },
  "Samburu": { lat: 1.2801, lng: 36.6997, subcounties: ["Samburu West", "Samburu East", "Samburu North"] },
  "Turkana": { lat: 3.1167, lng: 35.6, subcounties: ["Turkana Central", "Turkana West", "Lodwar", "Turkana South"] },
  "West Pokot": { lat: 1.2333, lng: 35.1167, subcounties: ["Kapenguria", "Sigor", "Kacheliba", "Pokot South"] },
  "Tharaka-Nithi": { lat: -0.3, lng: 37.8, subcounties: ["Chuka", "Maara", "Tharaka"] },
  "Nyamira": { lat: -0.5633, lng: 34.9358, subcounties: ["Nyamira", "Borabu", "Manga", "Masaba North"] },
};

export interface DetectedLocation {
  county: string;
  subcounty: string;
  latitude: number;
  longitude: number;
  method: "gps" | "ip" | "nearest_county";
  accuracyDesc: string;
}

// Haversine formula to compute nearest county if reverse-geocoder returns foreign or generic data
export function findNearestKenyanCounty(lat: number, lng: number): { county: string; subcounty: string; distanceKm: number } {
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

// Reverse Geocode using Nominatim OpenStreetMap (Free, supports Kenya)
async function reverseGeocode(lat: number, lng: number): Promise<{ county: string; subcounty: string } | null> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=14&addressdetails=1`,
      {
        headers: {
          "Accept-Language": "en",
          "User-Agent": "AgriGenius-Kenya-AgriTech/1.0",
        },
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const addr = data.address || {};

    // Extract county and subcounty from address
    let county = addr.county || addr.state || addr.region || "";
    let subcounty = addr.suburb || addr.town || addr.city_district || addr.village || addr.city || "";

    // Clean "County" suffix if present
    county = county.replace(/ County$/i, "").trim();

    // Verify against Kenya county catalog
    const matched = Object.keys(KENYA_COUNTY_COORDINATES).find(
      (c) => c.toLowerCase() === county.toLowerCase()
    );

    if (matched) {
      return { county: matched, subcounty: subcounty || KENYA_COUNTY_COORDINATES[matched].subcounties[0] };
    }

    // If county wasn't directly identified by OSM name, compute by coordinate distance
    const nearest = findNearestKenyanCounty(lat, lng);
    return { county: nearest.county, subcounty: subcounty || nearest.subcounty };
  } catch {
    return null;
  }
}

// IP-based Location Fallback (works when GPS permission is denied or over LAN HTTP)
export async function detectLocationByIP(): Promise<DetectedLocation | null> {
  try {
    const res = await fetch("https://ipapi.co/json/");
    if (!res.ok) throw new Error("ipapi failed");
    const data = await res.json();
    if (!data || data.error) throw new Error("ipapi returned error");

    const lat = data.latitude;
    const lng = data.longitude;
    const city = data.city || "";
    const region = (data.region || "").replace(/ County$/i, "").trim();

    // Find nearest or matched county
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
        accuracyDesc: `Detected via network IP (${city || county})`,
      };
    }
  } catch {
    // Try secondary IP geolocation
    try {
      const res2 = await fetch("https://ipwho.is/");
      if (!res2.ok) return null;
      const data2 = await res2.json();
      if (data2 && data2.success) {
        const lat = data2.latitude;
        const lng = data2.longitude;
        const city = data2.city || "";
        const region = (data2.region || "").replace(/ County$/i, "").trim();

        let county = Object.keys(KENYA_COUNTY_COORDINATES).find(
          (c) => c.toLowerCase() === region.toLowerCase()
        );
        if (!county && lat && lng) {
          county = findNearestKenyanCounty(lat, lng).county;
        }

        if (county && lat && lng) {
          return {
            county,
            subcounty: city || KENYA_COUNTY_COORDINATES[county]?.subcounties[0] || county,
            latitude: lat,
            longitude: lng,
            method: "ip",
            accuracyDesc: `Detected via network IP (${city || county})`,
          };
        }
      }
    } catch {}
  }
  return null;
}

// Master Detection Function
export async function detectRealLocation(): Promise<DetectedLocation> {
  // 1. Try HTML5 Geolocation API with high accuracy
  if (typeof window !== "undefined" && "geolocation" in navigator) {
    try {
      const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 9000,
          maximumAge: 60000,
        });
      });

      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;

      // Reverse geocode GPS coords
      const geoResult = await reverseGeocode(lat, lng);
      if (geoResult) {
        return {
          county: geoResult.county,
          subcounty: geoResult.subcounty,
          latitude: lat,
          longitude: lng,
          method: "gps",
          accuracyDesc: `Live GPS Pinpoint (±${Math.round(pos.coords.accuracy)}m)`,
        };
      }

      // Mathematical nearest Kenyan county from GPS coordinates
      const nearest = findNearestKenyanCounty(lat, lng);
      return {
        county: nearest.county,
        subcounty: nearest.subcounty,
        latitude: lat,
        longitude: lng,
        method: "gps",
        accuracyDesc: `Live GPS Location (${nearest.county})`,
      };
    } catch (gpsError) {
      // GPS denied, timed out, or HTTP insecure context — fallback to IP
      console.warn("GPS detection failed or denied, trying network IP fallback:", gpsError);
    }
  }

  // 2. Fallback to IP Geolocation
  const ipLocation = await detectLocationByIP();
  if (ipLocation) {
    return ipLocation;
  }

  // 3. Fallback to Nairobi County centroid
  const nairobi = KENYA_COUNTY_COORDINATES["Nairobi"];
  return {
    county: "Nairobi",
    subcounty: "Westlands",
    latitude: nairobi.lat,
    longitude: nairobi.lng,
    method: "nearest_county",
    accuracyDesc: "Default Central Hub (Select County to change)",
  };
}
