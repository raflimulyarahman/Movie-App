import { Client, TablesDB, Query, ID } from "appwrite";

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const TABLE_ID = import.meta.env.VITE_APPWRITE_TABLE_ID;

const client = new Client()
    .setEndpoint('https://sgp.cloud.appwrite.io/v1')
    .setProject(PROJECT_ID);

const database = new TablesDB(client);

export const updateSearchCount = async (searchTerm, movie) => {
    try {
        console.log(`[Appwrite] Checking search record for: "${searchTerm}"`);

        const result = await database.listRows({
            databaseId: DATABASE_ID,
            tableId: TABLE_ID,
            queries: [Query.equal('search_term', searchTerm)]
        });

        if (result.rows.length > 0) {
            const row = result.rows[0];
            console.log(`[Appwrite] Row found (ID: ${row.$id}), incrementing count...`);

            await database.incrementRowColumn({
                databaseId: DATABASE_ID,
                tableId: TABLE_ID,
                rowId: row.$id,
                column: 'count',
                value: 1
            });
            console.log(`[Appwrite] Successfully updated count for: "${searchTerm}"`);
        } else {
            console.log(`[Appwrite] No record found, creating new row for: "${searchTerm}"`);

            await database.createRow({
                databaseId: DATABASE_ID,
                tableId: TABLE_ID,
                rowId: ID.unique(),
                data: {
                    search_term: searchTerm,
                    count: 1,
                    movie_id: movie.id,
                    poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                }
            });
            console.log(`[Appwrite] Successfully created new record for: "${searchTerm}"`);
        }

    } catch (error) {
        console.error('[Appwrite] Error in updateSearchCount:', error);
    }
}

export const getTrendingMovies = async () => {
    try {
        const result = await database.listRows({
            databaseId: DATABASE_ID,
            tableId: TABLE_ID,
            queries: [Query.limit(5), Query.orderDesc('count')]
        });

        return result.rows;
    } catch (error) {
        console.error('[Appwrite] Error in getTrendingMovies:', error);
        return [];
    }
}