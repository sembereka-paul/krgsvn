import { client } from "./db.ts"
import { makeBulkInsert, normalizeArea, normalizeBedrooms, normalizeLocation, normalizePrice, normalizeType } from "./util.ts"

export type Property = {
    type: 'house' | 'apartment'
    area: number
    location: [number, number]
    price: number
    neighborhood: string
    city: string
    bedrooms: number
}

const data: Property[] = [
    // Oslo – Grünerløkka
    { type: 'apartment', area: 52, bedrooms: 2, location: [59.9231, 10.7588], price: 4_800_000, neighborhood: 'Grünerløkka', city: 'Oslo' },
    { type: 'apartment', area: 78, bedrooms: 3, location: [59.9265, 10.7612], price: 6_200_000, neighborhood: 'Grünerløkka', city: 'Oslo' },
    { type: 'apartment', area: 45, bedrooms: 1, location: [59.9248, 10.7570], price: 4_100_000, neighborhood: 'Grünerløkka', city: 'Oslo' },
    { type: 'house',     area: 130, bedrooms: 3, location: [59.9255, 10.7600], price: 10_500_000, neighborhood: 'Grünerløkka', city: 'Oslo' },

    // Oslo – Frogner
    { type: 'apartment', area: 95, bedrooms: 3, location: [59.9194, 10.7131], price: 9_500_000, neighborhood: 'Frogner', city: 'Oslo' },
    { type: 'house',     area: 180, bedrooms: 5, location: [59.9178, 10.7089], price: 14_000_000, neighborhood: 'Frogner', city: 'Oslo' },
    { type: 'apartment', area: 110, bedrooms: 3, location: [59.9210, 10.7150], price: 11_200_000, neighborhood: 'Frogner', city: 'Oslo' },
    { type: 'apartment', area: 75, bedrooms: 2, location: [59.9185, 10.7100], price: 8_400_000, neighborhood: 'Frogner', city: 'Oslo' },

    // Oslo – Majorstuen
    { type: 'apartment', area: 68, bedrooms: 2, location: [59.9300, 10.7144], price: 7_100_000, neighborhood: 'Majorstuen', city: 'Oslo' },
    { type: 'house',     area: 140, bedrooms: 4, location: [59.9321, 10.7120], price: 11_500_000, neighborhood: 'Majorstuen', city: 'Oslo' },
    { type: 'apartment', area: 58, bedrooms: 2, location: [59.9312, 10.7160], price: 6_400_000, neighborhood: 'Majorstuen', city: 'Oslo' },

    // Oslo – St. Hanshaugen
    { type: 'apartment', area: 55, bedrooms: 2, location: [59.9280, 10.7363], price: 5_300_000, neighborhood: 'St. Hanshaugen', city: 'Oslo' },
    { type: 'apartment', area: 72, bedrooms: 2, location: [59.9295, 10.7410], price: 6_700_000, neighborhood: 'St. Hanshaugen', city: 'Oslo' },
    { type: 'apartment', area: 40, bedrooms: 1, location: [59.9268, 10.7390], price: 4_200_000, neighborhood: 'St. Hanshaugen', city: 'Oslo' },

    // Oslo – Grønland / Tøyen
    { type: 'apartment', area: 48, bedrooms: 1, location: [59.9104, 10.7617], price: 3_900_000, neighborhood: 'Grønland', city: 'Oslo' },
    { type: 'apartment', area: 63, bedrooms: 2, location: [59.9163, 10.7706], price: 4_500_000, neighborhood: 'Tøyen', city: 'Oslo' },
    { type: 'apartment', area: 55, bedrooms: 2, location: [59.9130, 10.7650], price: 4_100_000, neighborhood: 'Grønland', city: 'Oslo' },

    // Oslo – Sagene
    { type: 'house',     area: 110, bedrooms: 3, location: [59.9388, 10.7500], price: 8_800_000, neighborhood: 'Sagene', city: 'Oslo' },
    { type: 'apartment', area: 59, bedrooms: 2, location: [59.9372, 10.7468], price: 5_100_000, neighborhood: 'Sagene', city: 'Oslo' },
    { type: 'apartment', area: 66, bedrooms: 2, location: [59.9400, 10.7520], price: 5_700_000, neighborhood: 'Sagene', city: 'Oslo' },

    // Oslo – Nordstrand
    { type: 'house',     area: 160, bedrooms: 4, location: [59.8711, 10.8001], price: 10_500_000, neighborhood: 'Nordstrand', city: 'Oslo' },
    { type: 'apartment', area: 80, bedrooms: 3, location: [59.8735, 10.7980], price: 5_800_000, neighborhood: 'Nordstrand', city: 'Oslo' },
    { type: 'house',     area: 200, bedrooms: 5, location: [59.8690, 10.8050], price: 12_800_000, neighborhood: 'Nordstrand', city: 'Oslo' },

    // Oslo – Holmenkollen
    { type: 'house',     area: 220, bedrooms: 5, location: [59.9641, 10.6636], price: 15_000_000, neighborhood: 'Holmenkollen', city: 'Oslo' },
    { type: 'house',     area: 280, bedrooms: 5, location: [59.9660, 10.6600], price: 18_500_000, neighborhood: 'Holmenkollen', city: 'Oslo' },

    // Oslo – Ullern
    { type: 'house',     area: 145, bedrooms: 4, location: [59.9259, 10.5890], price: 12_200_000, neighborhood: 'Ullern', city: 'Oslo' },
    { type: 'apartment', area: 70, bedrooms: 2, location: [59.9130, 10.6580], price: 6_400_000, neighborhood: 'Ullern', city: 'Oslo' },

    // Oslo – Bjerke / Grorud
    { type: 'apartment', area: 65, bedrooms: 2, location: [59.9451, 10.8095], price: 3_600_000, neighborhood: 'Bjerke', city: 'Oslo' },
    { type: 'house',     area: 120, bedrooms: 3, location: [59.9626, 10.8566], price: 7_200_000, neighborhood: 'Grorud', city: 'Oslo' },
    { type: 'apartment', area: 55, bedrooms: 2, location: [59.9490, 10.8200], price: 3_200_000, neighborhood: 'Bjerke', city: 'Oslo' },

    // Oslo – Østensjø
    { type: 'house',     area: 135, bedrooms: 4, location: [59.8922, 10.8304], price: 8_100_000, neighborhood: 'Østensjø', city: 'Oslo' },
    { type: 'apartment', area: 72, bedrooms: 2, location: [59.8950, 10.8280], price: 5_200_000, neighborhood: 'Østensjø', city: 'Oslo' },

    // Bergen – Bergenhus
    { type: 'apartment', area: 60, bedrooms: 2, location: [60.3928, 5.3241], price: 4_500_000, neighborhood: 'Bergenhus', city: 'Bergen' },
    { type: 'apartment', area: 85, bedrooms: 3, location: [60.3940, 5.3260], price: 6_100_000, neighborhood: 'Bergenhus', city: 'Bergen' },
    { type: 'house',     area: 150, bedrooms: 4, location: [60.3910, 5.3200], price: 9_800_000, neighborhood: 'Bergenhus', city: 'Bergen' },

    // Bergen – Fana
    { type: 'house',     area: 170, bedrooms: 4, location: [60.2800, 5.3500], price: 8_500_000, neighborhood: 'Fana', city: 'Bergen' },
    { type: 'apartment', area: 65, bedrooms: 2, location: [60.2820, 5.3520], price: 3_900_000, neighborhood: 'Fana', city: 'Bergen' },
    { type: 'house',     area: 200, bedrooms: 5, location: [60.2780, 5.3480], price: 10_200_000, neighborhood: 'Fana', city: 'Bergen' },

    // Bergen – Ytrebygda
    { type: 'house',     area: 155, bedrooms: 4, location: [60.2600, 5.2500], price: 7_600_000, neighborhood: 'Ytrebygda', city: 'Bergen' },
    { type: 'apartment', area: 58, bedrooms: 2, location: [60.2620, 5.2520], price: 3_400_000, neighborhood: 'Ytrebygda', city: 'Bergen' },

    // Bergen – Åsane
    { type: 'house',     area: 145, bedrooms: 4, location: [60.4700, 5.3500], price: 6_800_000, neighborhood: 'Åsane', city: 'Bergen' },
    { type: 'apartment', area: 70, bedrooms: 2, location: [60.4720, 5.3520], price: 3_600_000, neighborhood: 'Åsane', city: 'Bergen' },
    { type: 'house',     area: 180, bedrooms: 5, location: [60.4680, 5.3480], price: 8_100_000, neighborhood: 'Åsane', city: 'Bergen' },

    // Bergen – Laksevåg
    { type: 'apartment', area: 55, bedrooms: 2, location: [60.3800, 5.2900], price: 3_200_000, neighborhood: 'Laksevåg', city: 'Bergen' },
    { type: 'house',     area: 130, bedrooms: 3, location: [60.3820, 5.2920], price: 6_500_000, neighborhood: 'Laksevåg', city: 'Bergen' },

    // Bergen – Fyllingsdalen
    { type: 'apartment', area: 62, bedrooms: 2, location: [60.3400, 5.2700], price: 3_500_000, neighborhood: 'Fyllingsdalen', city: 'Bergen' },
    { type: 'house',     area: 140, bedrooms: 4, location: [60.3420, 5.2720], price: 6_900_000, neighborhood: 'Fyllingsdalen', city: 'Bergen' },

    // Trondheim – Midtbyen
    { type: 'apartment', area: 58, bedrooms: 2, location: [63.4305, 10.3951], price: 4_200_000, neighborhood: 'Midtbyen', city: 'Trondheim' },
    { type: 'apartment', area: 82, bedrooms: 3, location: [63.4320, 10.3970], price: 5_800_000, neighborhood: 'Midtbyen', city: 'Trondheim' },
    { type: 'apartment', area: 45, bedrooms: 1, location: [63.4290, 10.3930], price: 3_400_000, neighborhood: 'Midtbyen', city: 'Trondheim' },

    // Trondheim – Lerkendal
    { type: 'house',     area: 140, bedrooms: 4, location: [63.4100, 10.3700], price: 7_200_000, neighborhood: 'Lerkendal', city: 'Trondheim' },
    { type: 'apartment', area: 68, bedrooms: 2, location: [63.4120, 10.3720], price: 4_400_000, neighborhood: 'Lerkendal', city: 'Trondheim' },

    // Trondheim – Heimdal
    { type: 'house',     area: 160, bedrooms: 4, location: [63.3600, 10.3500], price: 6_500_000, neighborhood: 'Heimdal', city: 'Trondheim' },
    { type: 'apartment', area: 72, bedrooms: 2, location: [63.3620, 10.3520], price: 3_800_000, neighborhood: 'Heimdal', city: 'Trondheim' },
    { type: 'house',     area: 195, bedrooms: 5, location: [63.3580, 10.3480], price: 8_000_000, neighborhood: 'Heimdal', city: 'Trondheim' },

    // Trondheim – Nardo
    { type: 'apartment', area: 60, bedrooms: 2, location: [63.4000, 10.3800], price: 3_900_000, neighborhood: 'Nardo', city: 'Trondheim' },
    { type: 'house',     area: 125, bedrooms: 3, location: [63.4020, 10.3820], price: 6_100_000, neighborhood: 'Nardo', city: 'Trondheim' },

    // Trondheim – Moholt
    { type: 'apartment', area: 55, bedrooms: 2, location: [63.4200, 10.4600], price: 3_300_000, neighborhood: 'Moholt', city: 'Trondheim' },
    { type: 'house',     area: 135, bedrooms: 4, location: [63.4220, 10.4620], price: 5_900_000, neighborhood: 'Moholt', city: 'Trondheim' },

    // Stavanger – Sentrum
    { type: 'apartment', area: 65, bedrooms: 2, location: [58.9700, 5.7331], price: 4_800_000, neighborhood: 'Stavanger sentrum', city: 'Stavanger' },
    { type: 'apartment', area: 88, bedrooms: 3, location: [58.9720, 5.7350], price: 6_200_000, neighborhood: 'Stavanger sentrum', city: 'Stavanger' },
    { type: 'apartment', area: 50, bedrooms: 1, location: [58.9680, 5.7310], price: 3_700_000, neighborhood: 'Stavanger sentrum', city: 'Stavanger' },

    // Stavanger – Storhaug
    { type: 'apartment', area: 72, bedrooms: 2, location: [58.9600, 5.7500], price: 5_100_000, neighborhood: 'Storhaug', city: 'Stavanger' },
    { type: 'house',     area: 145, bedrooms: 4, location: [58.9620, 5.7520], price: 8_400_000, neighborhood: 'Storhaug', city: 'Stavanger' },

    // Stavanger – Eiganes
    { type: 'house',     area: 190, bedrooms: 5, location: [58.9750, 5.7200], price: 11_500_000, neighborhood: 'Eiganes', city: 'Stavanger' },
    { type: 'apartment', area: 80, bedrooms: 3, location: [58.9770, 5.7220], price: 6_800_000, neighborhood: 'Eiganes', city: 'Stavanger' },

    // Stavanger – Madla
    { type: 'house',     area: 155, bedrooms: 4, location: [58.9500, 5.6700], price: 7_200_000, neighborhood: 'Madla', city: 'Stavanger' },
    { type: 'apartment', area: 67, bedrooms: 2, location: [58.9520, 5.6720], price: 4_100_000, neighborhood: 'Madla', city: 'Stavanger' },

    // Tromsø – Sentrum
    { type: 'apartment', area: 55, bedrooms: 2, location: [69.6496, 18.9560], price: 3_800_000, neighborhood: 'Tromsø sentrum', city: 'Tromsø' },
    { type: 'apartment', area: 78, bedrooms: 3, location: [69.6510, 18.9580], price: 5_100_000, neighborhood: 'Tromsø sentrum', city: 'Tromsø' },
    { type: 'apartment', area: 42, bedrooms: 1, location: [69.6480, 18.9540], price: 3_000_000, neighborhood: 'Tromsø sentrum', city: 'Tromsø' },

    // Tromsø – Tromsdalen
    { type: 'house',     area: 140, bedrooms: 4, location: [69.6400, 18.9800], price: 5_500_000, neighborhood: 'Tromsdalen', city: 'Tromsø' },
    { type: 'apartment', area: 62, bedrooms: 2, location: [69.6420, 18.9820], price: 3_400_000, neighborhood: 'Tromsdalen', city: 'Tromsø' },

    // Tromsø – Kvaløysletta
    { type: 'house',     area: 165, bedrooms: 4, location: [69.6900, 18.8500], price: 6_200_000, neighborhood: 'Kvaløysletta', city: 'Tromsø' },
    { type: 'apartment', area: 60, bedrooms: 2, location: [69.6920, 18.8520], price: 3_100_000, neighborhood: 'Kvaløysletta', city: 'Tromsø' },

    // Kristiansand – Kvadraturen
    { type: 'apartment', area: 60, bedrooms: 2, location: [58.1467, 7.9956], price: 3_500_000, neighborhood: 'Kvadraturen', city: 'Kristiansand' },
    { type: 'house',     area: 135, bedrooms: 4, location: [58.1485, 7.9978], price: 6_100_000, neighborhood: 'Kvadraturen', city: 'Kristiansand' },

    // Kristiansand – Lund
    { type: 'house',     area: 150, bedrooms: 4, location: [58.1550, 8.0050], price: 6_800_000, neighborhood: 'Lund', city: 'Kristiansand' },
    { type: 'apartment', area: 68, bedrooms: 2, location: [58.1570, 8.0070], price: 3_900_000, neighborhood: 'Lund', city: 'Kristiansand' },

    // Fredrikstad – Sentrum
    { type: 'apartment', area: 58, bedrooms: 2, location: [59.2181, 10.9298], price: 3_200_000, neighborhood: 'Fredrikstad sentrum', city: 'Fredrikstad' },
    { type: 'house',     area: 130, bedrooms: 3, location: [59.2200, 10.9320], price: 5_500_000, neighborhood: 'Fredrikstad sentrum', city: 'Fredrikstad' },

    // Fredrikstad – Rolvsøy
    { type: 'house',     area: 160, bedrooms: 4, location: [59.2350, 10.9500], price: 5_900_000, neighborhood: 'Rolvsøy', city: 'Fredrikstad' },
    { type: 'apartment', area: 65, bedrooms: 2, location: [59.2370, 10.9520], price: 3_000_000, neighborhood: 'Rolvsøy', city: 'Fredrikstad' },

    // Drammen – Sentrum
    { type: 'apartment', area: 62, bedrooms: 2, location: [59.7440, 10.2045], price: 3_600_000, neighborhood: 'Drammen sentrum', city: 'Drammen' },
    { type: 'house',     area: 140, bedrooms: 4, location: [59.7460, 10.2065], price: 6_300_000, neighborhood: 'Drammen sentrum', city: 'Drammen' },

    // Drammen – Strømsø
    { type: 'apartment', area: 55, bedrooms: 2, location: [59.7380, 10.2100], price: 3_100_000, neighborhood: 'Strømsø', city: 'Drammen' },
    { type: 'house',     area: 125, bedrooms: 3, location: [59.7400, 10.2120], price: 5_700_000, neighborhood: 'Strømsø', city: 'Drammen' },

    // Sandnes – Sentrum
    { type: 'apartment', area: 64, bedrooms: 2, location: [58.8523, 5.7355], price: 3_900_000, neighborhood: 'Sandnes sentrum', city: 'Sandnes' },
    { type: 'house',     area: 150, bedrooms: 4, location: [58.8540, 5.7375], price: 7_100_000, neighborhood: 'Sandnes sentrum', city: 'Sandnes' },

    // Sandnes – Ganddal
    { type: 'house',     area: 170, bedrooms: 4, location: [58.8300, 5.7600], price: 6_500_000, neighborhood: 'Ganddal', city: 'Sandnes' },
    { type: 'apartment', area: 58, bedrooms: 2, location: [58.8320, 5.7620], price: 3_200_000, neighborhood: 'Ganddal', city: 'Sandnes' },
]

const tbl = `
    CREATE TABLE IF NOT EXISTS properties (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        type TEXT,
        area INT,
        price INT,
        bedrooms INT,
        location DECIMAL[],
        embeddings VECTOR(6),
        neighborhood TEXT,
        city TEXT
    );
`

await client.query(tbl)

const normalized = data.map(d => ({
    ...d,
    embeddings: `[${[
        normalizeType(d.type),
        normalizeArea(d.area),
        normalizePrice(d.price),
        normalizeBedrooms(d.bedrooms),
        ...normalizeLocation(d.location)
    ].join(',')}]`
}))

const input = makeBulkInsert(
    ['type', 'area', 'price', 'location', 'embeddings', 'neighborhood', 'city', 'bedrooms'], 
    normalized
)

const res = await client.query(
    `INSERT INTO properties (${input[0].join(',')}) VALUES ${input[1]} RETURNING id`,
    input[2]
)

client.end()
console.log(`Inserted ${res.rowCount} properties`)
