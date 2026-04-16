const taskService = require('../services/taskService')

function getAllTasks(req, res) {
    const tasks = taskService.getAllTasks()

    res.statusCode = 200
    res.end(JSON.stringify(tasks))
}

function getTaskById(req, res, id) {
    const task = taskService.getTaskById(id)

    if (!task) {
        res.statusCode = 404
        return res.end(JSON.stringify({ message: 'Tarefa não encontrada' }))
    }

    res.statusCode = 200
    res.end(JSON.stringify(task))
}

function createTask(req, res) {

    let body = ''

    req.on('data', chunk => {
        body += chunk
    })

    req.on('end', () => {
        const { title } = JSON.parse(body)

        const task = taskService.createTask(title)

        res.statusCode = 201
        res.end(JSON.stringify(task))
    })
}

function updateTask(req, res, id) {

    let body = ''

    req.on('data', chunk => {
        body += chunk
    })

    req.on('end', () => {

        const data = JSON.parse(body)

        const task = taskService.updateTask(id, data)

        if (!task) {
            res.statusCode = 404
            return res.end(JSON.stringify({ message: 'Tarefa não encontrada' }))
        }

        res.statusCode = 200
        res.end(JSON.stringify(task))
    })
}

function deleteTask(req, res, id) {

    const task = taskService.deleteTask(id)

    if (!task) {
        res.statusCode = 404
        return res.end(JSON.stringify({ message: 'Tarefa não encontrada' }))
    }

    res.statusCode = 200
    res.end(JSON.stringify({ message: 'Removida' }))
}

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
}