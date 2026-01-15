import express from 'express'

const app = express()

app.use(express.static('public'))
app.use('/', routes)
app.use(bodayParser.json())


app.get('/', (req, res) => {
    res.sendFile('index.html', {root: 'public'})
})

const PORT = process.env.PORT || 5000

app.listen(5000, () => console.log(`Server started on port 5000`))