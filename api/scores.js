// api/scores.js
import { connectToDatabase } from '../lib/mongodb.js'

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' })
    }

    try {
        const { team, event, medal } = req.body

        if (!team || !event || !medal) {
            return res.status(400).json({ error: 'Team, event, and medal are required' })
        }

        const { db } = await connectToDatabase()
        const collection = db.collection('scores')

        const newScore = {
            team,
            event,
            medal,
            createdAt: new Date(),
        }

        const result = await collection.insertOne(newScore)

        res.status(201).json({
            message: 'Score saved successfully',
            scoreId: result.insertedId,
        })
    } catch (err) {
        console.error('❌ Failed to save score:', err)
        res.status(500).json({ error: 'Failed to save score' })
    }
}
