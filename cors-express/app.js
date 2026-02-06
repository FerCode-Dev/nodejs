import express from 'express'
import crypto from 'node:crypto' 
import movies from './movies.json' with { type: 'json' }
import cors from 'cors'

const app = express()
app.use(express.json())
app.disable('x-powered-by')
app.use(cors({
  origin: (origin, callback) => {
    const ACCEPTED_ORIGINS = [
      'http://localhost:8080',
      'http://localhost:1234',
      'https://movies.com',
      'https://midu.dev'
    ]

    if (ACCEPTED_ORIGINS.includes(origin)) {
      return callback(null, true)
    }

    if (!origin) {
      return callback(null, true)
    }

    return callback(new Error('Not allowed by CORS'))
  }
}))

app.get('/movies', (req, res) => {
  
  const { genre } = req.query

  if (genre) {
    const filterMovies = movies.filter(
      movie => movie.genre.some(g => g.toLowerCase() === genre.toLowerCase())
    )
    return res.json(filterMovies) // El return es obligatorio aquí
  }
  
  // ELIMINA cualquier res.json que esté arriba. Solo este al final:
  res.json(movies)
})

app.get('/movies/:id', (req, res) => {
  const { id } = req.params
  const movie = movies.find(movie => movie.id === id)
  if (movie) return res.json(movie) 
  res.status(404).json({ message: 'Movie not found' })
})

// NOTA: Asegúrate de tener definidas validateMovie y validatePartialMovie
app.post('/movies', (req, res) => {
  // Simulación si no tienes la función de validación importada:
  // const result = { data: req.body } 
  const result = validateMovie(req.body)

  if (result.error) {
    return res.status(400).json({ error: JSON.parse(result.error.message) })
  }

  const newMovie = {
    id: crypto.randomUUID(),
    ...result.data
  }
  movies.push(newMovie)
  res.status(201).json(newMovie)
})
 
app.delete('/movies/:id',(req, res)=>{
const {id}=req.params


const movieIndex=movies.findIndex(movie =>movie.id === id )
if(movieIndex === -1 ){
  return res.status(404).json({message:'Movie not found'})
}
movies.splice(movieIndex,1)
return  res.json({message:'movie deleted'})
})


app.patch('/movies/:id', (req, res) => {
  const result = validatePartialMovie(req.body)

  if (!result.success) {
    return res.status(400).json({ error: JSON.parse(result.error.message) })
  }

  const { id } = req.params
  const movieIndex = movies.findIndex(movie => movie.id === id)

  if (movieIndex === -1) {
    return res.status(404).json({ message: 'Movie not found' })
  }

  const updateMovie = {
    ...movies[movieIndex],
    ...result.data
  }

  movies[movieIndex] = updateMovie
  return res.json(updateMovie)
})


  
const PORT = process.env.PORT ?? 1234

app.listen(PORT, () => {
  console.log(`server listening on port http://localhost:${PORT}`)
})