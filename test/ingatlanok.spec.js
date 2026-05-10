import request from 'supertest'
import app from '../app/app.js'

describe('/api/ingatlanoks', () => {
    const restype= 'application/json; charset=utf-8'
    var token = null

    it('post /ingatlanoks ', async () => {
      await request(app)
        .post('/api/ingatlanoks')
        .set('Accept', 'application/json')
        .send({
            name: 'Something'
        })
        .expect('Content-Type', restype)
        .expect(201)

    })
    it('get /ingatlanoks', async () => {
      await request(app)
        .get('/api/ingatlanoks')
        .set('Accept', 'application/json')
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('put /ingatlanoks/:id', async () => {
      await request(app)
        .put('/api/ingatlanoks/1')
        .set('Accept', 'application/json')
        .send({
            name: 'Another'
        })
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('delete /ingatlanoks/:id', async () => {
      await request(app)
        .delete('/api/ingatlanoks/1')
        .set('Accept', 'application/json')
        .expect(200)
    })
})
