import request from 'supertest'
import app from '../app/app.js'

describe('/api/kategorias', () => {
    const restype= 'application/json; charset=utf-8'
    var token = null

    it('post /kategorias ', async () => {
      await request(app)
        .post('/api/kategorias')
        .set('Accept', 'application/json')
        .send({
            name: 'Something'
        })
        .expect('Content-Type', restype)
        .expect(201)

    })
    it('get /kategorias', async () => {
      await request(app)
        .get('/api/kategorias')
        .set('Accept', 'application/json')
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('put /kategorias/:id', async () => {
      await request(app)
        .put('/api/kategorias/1')
        .set('Accept', 'application/json')
        .send({
            name: 'Another'
        })
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('delete /kategorias/:id', async () => {
      await request(app)
        .delete('/api/kategorias/1')
        .set('Accept', 'application/json')
        .expect(200)
    })
})
