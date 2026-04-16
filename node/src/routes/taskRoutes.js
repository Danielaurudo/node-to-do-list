const taskController = require('../controllers/taskController')

function taskRoutes(req, res) {

    const { method, url } = req

    const idMatch = url.match(/\/tasks\/(\d+)/)

    if (method === 'GET' && url === '/tasks') {
        return taskController.getAllTasks(req, res)
    }

    if (method === 'GET' && idMatch) {
        const id = parseInt(idMatch[1])
        return taskController.getTaskById(req, res, id)
    }

    if (method === 'POST' && url === '/tasks') {
        return taskController.createTask(req, res)
    }

    if (method === 'PUT' && idMatch) {
        const id = parseInt(idMatch[1])
        return taskController.updateTask(req, res, id)
    }

    if (method === 'DELETE' && idMatch) {
        const id = parseInt(idMatch[1])
        return taskController.deleteTask(req, res, id)
    }

    res.statusCode = 404
    res.end(JSON.stringify({ message: 'Rota não encontrada' }))
}

module.exports = taskRoutes