import express from 'express'
import crypto from 'node:crypto'
import movies from './movies.json'with { type: 'json' }
import z from 'zod'

const app = express()

app.use(express.json())
app.disable('x-powered-by')


app.get('/', (req, res) => {
  res.json({message: 'Hola mundo'})
})

//Recuperar todas las peliculas 
//Recuperar una pelicula por un generos
app.get('/movies', (req, res) => {
  //Query Parameters
  //Aplicar filtros, paginación o búsquedas sobre una colección de recursos
const genre = req.query
res.json(movies)
if(genre){
  const  filterMovies = movie.filter(
    movie =>movie.genre.some(g =>g.ToLowerCase()=== genre.ToLowerCase())
  )
  return  res.json(filterMovies)
}
return json(movies)
})
//Recuperar una pelicula por ID
app.get('/movies/:id', (req,res)=>{
  //(Segmentos Dinámicos)
  //Identificar un recurso único (como un ID de película o de usuario
  const {id}=req.params
   const movie = movies.find(movie => movie.id === id)
   if(movie)return res.json (movie) 
    res.status(404).json({message: 'Movie not found '})
})



app.post('/movies', (req,res)=>{
  const {title, genre,year,director,duration,rate,poster }=req.body

const newMovie ={
  //crea el ID
  id:crypto.randomUUID(),
  title, 
  genre,
  director,
  year,
  duration,
  rate:rate ?? 0,
  poster
}
  movies.push(newMovie)
  res.status(201).json(newMovie)
})



const PORT = process.env.PORT ?? 1234

app.listen(PORT, () => {
  console.log(`server listening on port http://localhost:1234`)
})
