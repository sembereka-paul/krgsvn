import { client } from "./db.ts"
import type { Property } from "./seed.ts"
import { normalizeArea, normalizeBedrooms, normalizeLocation, normalizePrice, normalizeType, withOptional } from "./util.ts"

type ProfileConfig = [number, number, number, number, [number, number]]

const firstTimeBuyer: ProfileConfig = [
    0.8, // house or apartmet
    0.14, // around 40 m^2
    0.009698996, // around 4 mill
    0, // 1 room
    [0.14769807407407398, 0.22130471482889735] // oslo
]

const family: ProfileConfig = [
    0.31,  // skewed to house
    0.26666668,  // around 80 m^2
    0.01605351, // around 5_800_000
    0.4, // 3 rooms
    [0.14618519,0.22806084] // 
]

const normalizeSort = (
    q: Partial<Property>, 
    profile: ProfileConfig = firstTimeBuyer
) => {
    return `[${[
        withOptional(normalizeType, q.type, profile[0]),
        withOptional(normalizeArea, q.area, profile[1]),
        withOptional(normalizePrice, q.price, profile[2]),
        withOptional(normalizeBedrooms, q.bedrooms, profile[3]),
        withOptional(normalizeLocation, q.location, profile[4])
    ].join(',')}]`
}

const search = normalizeSort({ location: [ 59.9388, 10.75 ] }, family)

const res = await client.query(`
    SELECT *, 1 - (embeddings <=> '${search}') AS score 
    FROM properties 
    WHERE (price >= 5000000 ) AND (area >= 80) AND (city = 'Oslo')
    ORDER BY embeddings <=> '${search}' LIMIT 5;
`)
client.end()

console.log(res.rows)
