const express = require('express');
const app = express();
const professorRoute = require('./routes/professorRoute');
const agendamentoRoute = require('./routes/agendamentoRoute');
const salaRoute = require('./routes/salaRoute');
const turmaRoute = require('./routes/turmaRoute');
const adminRoute = require('./routes/adminRoute');


app.use(express.json());

app.use('/api/professores', professorRoute);
app.use('/api/agendamentos', agendamentoRoute);
app.use('/api/salas', salaRoute);
app.use('/api/turmas', turmaRoute);
app.use('/api/admins', adminRoute);

app.get('/', (req, res) => {
    res.send('API de Reserva de Salas Rodando!');
});

module.exports = app;