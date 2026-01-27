import z from 'zod' // validaciones

const movieSchema = z.object({
  title: z.string({
    invalid_type_error: 'Movie title must be a string',
    required_error: 'Movie title is required',
  }),
  year: z.number().int().min(1900).max(2024),
  director: z.string(),
  duration: z.number().init().positive(),
  //si ni se le pasa un rate por default el toma un 5.5
  rate: z.number().min(0).max(10).default(5.5),
  poster: z.string().url({
    message: 'Poster must be a valid URL',
  }),
  genre: z
    .array()
    .z.enum([
      'Actio',
      'Adventura',
      'Crime',
      'Comedy',
      'Drama',
      'Fantasy',
      'Horror',
      'Thriller',
      'Sci-fi',
    ]),
})
//safeparce :devuelve un objeto result que va a decir si hay algun error
const  validateMovie (input) {
  return movieSchema.safeParse(input)
}

const validatePartialMovie (input) {
  return movieSchema.partial().safeParse(input)
}

const validatePartialMovie(input){
return movieSchema.partial().safeParse(input)

}

export default {movieSchema, validateMovie, validatePartialMovie,validatePartialMovie }
