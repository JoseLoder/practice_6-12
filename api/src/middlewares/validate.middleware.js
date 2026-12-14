const validateId = (req, res, next) => {
    const id = Number(req.params.id)

    if (
        id < 1 ||
        !Number.isInteger(id)
    ) {
        return res.status(400).json({ message: "invalid id" })
    }

    req.taskId = id
    next()
}

const validateTitle = (req, res, next) => {
    const title = req.body.title

    if (
        typeof title !== 'string' ||
        !title.trim()
    ) return res.status(400).json({ message: "invalid title" })

    req.title = title.trim()
    next()
}

export { validateId, validateTitle }