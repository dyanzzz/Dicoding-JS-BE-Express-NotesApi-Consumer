import { Pool } from 'pg';
class NotesService {
    constructor() {
        this._pool = new Pool();
    }

    async getNotes(user) {
        console.log(user)
        const query = {
            text: `SELECT notes.* FROM notes
                LEFT JOIN collaborations ON collaborations.note_id = notes.id
                WHERE notes.owner = $1 OR collaborations.user_id = $1
                GROUP BY notes.id`,
            values: [user.id],
        };

        const result = await this._pool.query(query);
        console.log(result.rows)
        return result.rows;
    }
}

export default NotesService;