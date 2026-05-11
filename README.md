# Search profile improvement system
This is a simple example of how a search profile improvement system could be implemented.
The example explores postgres solution with pg_vector, however ElasticSearch/OpenSearch also fit the use case very well.

## Entities and search properties
The project defines a simple `Property` entity with `type, area, price, location, bedrooms and embeddings` as properties.

`embeddings` are used to cluster different features on different dimensions for vector similarity searches.

For similarity searched the different features could need to be normalized differently but currently all continous features are normalized using a simple .linear gradient.

The `type` feature is currently too simple and there could be so much overlap from other dimensions. Include other types of buildings could help make it work better.

## How to measure the quality of results
1. Closeness to search:
- The systems could rate how close the top 10 results are to a given search profile.
- If a lot of results are far away from the profile, having less strong hits. Then such profiles could be considered too narrow. 
- If a lot of the results are too close to the profile then the search profile could be considered too broad. But it is not given
- The current example uses a score between 0,1 to evaluate how close a result is to a search profile.
2. User engangement or popularity:
    -   We could track the following metrics:
        1. The amount of scheduled showings. 
        2. How many users are adding results to their favorites
        3. Click rates
        4. bids
    -   These metrics to be included in an embedding to measure the similarity of successful profiles.

## Suggestion strategies

### Widening (when too few results):
1. When a lot of the results far from the search profile (score < ~0.7). Some filters could be suggested based on similar successful profiles.
2. Offer precomputed “near-mean” / "near-mode" defaults. Recommend feature that are popular or closer to the mean.
There could be alot of different search profiles, for example first time buyers, etc.
3. Suggest common/popular properties based on geographic patterns and other users’ successful searches.

### Narrowing (when too many results):
1. If a lot of results are too close to the profile (socore > ~0.95). The it could mean extra filters could be helpful.
2. We could consider having a lot of useful attributes that could make properties unique (balcony, fireplace, floor level) 

## How to generate search profiles
### 1. Track users based on current interests
- Area they live in
- The type of propety they currently own
### 2. Sensible system defaults for new users
- Could be used in combination with targeted profiles
- Track users change interests. 
- We could calculate the mean, mode values of features then use the results as system defaults
### 3. Consider tracking similar search profiles
- We could have another vector embading for search profiles based of user properties.
- Age, income range, search location

### 3. Targeted profiles
- Fine tunned targeted profiles
1. First time buyers
2. Family buyers
3. Location based searches

## What an MVP could have been, compared to a more advanced solution
1. Sort search results by relevance
- Relevance could imply tracking different types of profiles. From more generic personas to more tailored results based on userss.

2. Search profile persistence
Would need to persist per-user profiles, and history of profile changes over time.

3. "too narrow / too broad" detection
Identifying problematic profiles
- Hit count calculation for a given profile
- Thresholds for "too few" (narrow) and "too many" (broad) results
- Distance distribution analysis (are top-10 results close or far from the profile?)

4. Suggestion generation
Could be more complex. need to learn from successful similar profiles.
- Widening strategies: relax radius, raise price ceiling, drop bedroom count
- Narrowing strategies: propose discriminating attributes (balcony, floor, fireplace)
 
### Beyond MVP
1. Suggestion generation. Improved suggestrion generation based on learned properties.
3. Profile similarity embeddings: embed search profiles themselves to find similar users and borrow their successful profiles.
2. Add engagement tables (property_views, favorites, showings, bids) linked to search_profiles.
4. Improve location normalization: use great-circle distance or scale lat/lon to match km units, or add a weighted dot product instead of raw L2.

## How would you measure whether the system actually works?
- same as ### How to measure the quality of results

### Improvements
1. Normalization issues
 - Location uses flat Euclidean in a mixed-scale space. Location contributes less than price/area. Haversine distance or separate weighting needed.
 - Type is too coarse: binary house/apartment loses important distinctions (cabin, townhouse, etc.).
 
## Tech
### Postgres vs Elastic search evaluation
- With a mix of pg_vesctor and postgis postgres could be powerful. However there are a afew areas where Elastic search could be beater
### 1. Simplicity and Ergonomics 
Winner: ElasticSearch
- Better api to integrate with from different apps. No need to have a translation layer for filters.
- Would help save a lot of time and encourage focus on the product.

### 2. Feature richness
Winner: ElasticSearch
- Percolator (profile -> matching properties) 
- Elastic search has default implementation for finding matching profiles. 
