// path through which we store the data in the database, out login credential will pass through it

const mongoose = require('mongoose')
const schema = mongoose.Schema({
    regEmail: String,
    regPassword: String
})

const model = mongoose.model('auth', schema)
module.exports = model