const Task = require('../models/taskModel')
const fs = require('fs')
const path = require('path')

const dataPath = path.join(__dirname, '../data/tasks.json')

function readTasks() {
    try {
        const data = fs.readFileSync(dataPath)
        return JSON.parse(data)
    } catch {
        return []
    }
}

function saveTasks(tasks) {
    fs.writeFileSync(dataPath, JSON.stringify(tasks, null, 2))
}

function getAllTasks() {
    return readTasks()
}

function getTaskById(id) {
    const tasks = readTasks()
    return tasks.find(task => task.id === id)
}

function createTask(title) {
    const tasks = readTasks()

    const newTask = new Task(
        tasks.length + 1,
        title,
        false
    )

    tasks.push(newTask)
    saveTasks(tasks)

    return newTask
}

function updateTask(id, data) {
    const tasks = readTasks()

    const index = tasks.findIndex(task => task.id === id)

    if (index === -1) return null

    tasks[index] = {
        ...tasks[index],
        ...data
    }

    saveTasks(tasks)

    return tasks[index]
}

function deleteTask(id) {
    const tasks = readTasks()

    const index = tasks.findIndex(task => task.id === id)

    if (index === -1) return null

    const removed = tasks.splice(index, 1)

    saveTasks(tasks)

    return removed[0]
}

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
}