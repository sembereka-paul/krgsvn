export const makeContinousNorm = (
    min: number,
    max: number
) => (value: number) => {
    if (value > max) throw new Error(`${value} exceeds max of ${max}`)

    return (value - min) / (max - min)
}
// Type is categorical data so it can be 0 or 1 for house or appartment
export const normalizeType = (value: 'house' | 'apartment') => {
    const mapping = { 'house': 0, 'apartment': 1 }
    return mapping[value]
}

export const withOptional = <T extends Function>(fn: T, args?: any, empty: any=0) => {
    if (args === undefined) return empty

    return fn(args)
}
// area is a continous variable so we normalize within a [0, 1] scale
// area - min_area / max_area - min_area
// assumming max area is 300 m^2 and min is 0
export const normalizeArea = makeContinousNorm(0, 300)

const lat = { min: 57.9, max: 71.4 } as const
const lon = { min: 4.8, max: 31.1 } as const

export const latNorm = makeContinousNorm(lat.min, lat.max)
export const lonNorm = makeContinousNorm(lon.min, lon.max)

// simple normalization for norweigina lat, long box
export const normalizeLocation = (value: [number, number]) => ([
    latNorm(value[0]),
    lonNorm(value[1])
] as const)

export const normalizeBedrooms = makeContinousNorm(1, 6)

export const normalizePrice = makeContinousNorm(1_000_000, 300_0000_00)

export const makeBulkInsert = <T extends Record<string, any>>(
    cols: string[], 
    data: T[]
): [string[], string, T[string][]] => {
    const values:T[string][] = [];
    const placeholders = data.map((r, i) => {
        const start = i * cols.length + 1;
        cols.forEach(col => values.push(r[col]))

        return `(${new Array(cols.length).fill(0).map((_, j) => `$${start + j}`).join(',')})`;
    }).join(',');

    return [
        cols,
        placeholders,
        values
    ] 
}
