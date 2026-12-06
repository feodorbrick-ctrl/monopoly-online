const Application = require('./frameworks/application')
const userRouter = require('./src/user-router')
const jsonParser = require('./frameworks/parseJson')
const parseUrl = require('./frameworks/parseUrl')

const PORT = process.env.PORT || 8080;

const app = new Application();

app.use(jsonParser);
app.use(parseUrl('http://localhost:' + PORT));

app.addRouter(userRouter);


app.listen(PORT, () => console.log(`Server running on port ${PORT}! (I think it)`))
