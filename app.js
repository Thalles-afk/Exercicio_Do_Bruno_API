import { listarAluno, inserirCurso } from "./cursoRepository.js"

import express from 'express'
const api = express();
api.use(express.json());



api.get('/aluno', async (req, resp) => {
  let registros = await listarAluno();
  resp.send(registros);
})
api.post('/aluno', async (req, resp) => {
  let novoCurso = req.body;
  let id = await inserirCurso(novoCurso);
  resp.send({
    novoId: id
  })
})

api.get('/esporte', async (req, resp) => {
  let registros = await listarEsporte();
  resp.send(registros)
})
api.post ('/eporte', async (req, resp) => {
  let novoEsporte = req.body;
  let id = await inserirEsporte(novoEsporte)
  resp.send({
    novoId: id
  })
})

api.get('/motos', async (req, resp) => {
  let registros = await listarMotos();
  resp.send(registros)
})
api.post('/esporte', async (req,resp) => {
  let novaMoto = req.body;
  let id = await inserirMoto(novaMoto)
  resp.send({
    novoId: id
  })
})

api.get('/pizza', async (req, resp) => {
  let registros = await listarPizza()
  resp.send(registros)
})
api.post('/pizza', async (req, resp)=> {
let novaPizza = req.body;
let id = await inserirPizza(novaPizza)
resp.send ({
  novoId: id
})
})

api.get ('/filmes', async (req, resp)=>{
  let registros = await listarFilmes()
  resp.send(registros)
})
api.post('/filmes', async (req, resp)=>{
  let novofilme = req.body;
 let id = await inserirFilme(novofilme)
 resp.send({
  novoId: id
 }) 
})

api.get ('/series', async (req, resp) => {
  let registros = await listarSeries()
  resp.send(registros)
})
api.post ('/series', async (req, resp)=> {
  let novaSerie = req.body;
  let id = await inserirSerie(novaSerie)
  resp.send ({
    novoId: id
  })
})

api.get ('/livros', async (req, resp) => { 
let registros = await listarLivro()
resp.send(registros)
})
api.post ('/livros', async (req, resp) =>{
  let novoLivro = req.body;
  let id = await inserirLivro(novoLivro)
  resp.send ({
    novoId: id
  })
})

api.get ('/carros', async (req, resp)=> {
  let registros = await listarCarros()
  resp.send(registros)
})
api.post ('/carros', async (req, resp) => {
let novoCarro = req.body;
let id = await inserirCarro(novoCarro)
resp.send ({
  novoId: id
})
})

api.get ('/roupas', async (req, resp)=> {
  let registro = await listarRoupas()
  resp.send(registro)
})
api.post('/roupas', async (req, resp)=> {
  let novaRoupa = req.body;
  let id = await inserirRoupa(novaRoupa)
  resp.send({
    novoId: id
  })
})

api.get('/animes', async (req, resp) => {
  let registro = await listarAnimes()
  resp.send(registro)
})
api.post('/animes', async (req, resp)=>{
  let novoAnime = req.body;
  let id = await inserirAnimes(novoAnime)
  resp.send ({
    novoId: id
  })
})
api.listen(5010, () => console.log('..: API subiu com sucesso!'));