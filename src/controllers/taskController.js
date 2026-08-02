import Task from "../models/Task.js";

// 1. Create New Task
export const createTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;

        if (!title) {
            return res.status(400).json({ message: "Task title zaroori hai!" });
        }

        const task = new Task({
            user: req.user._id, // Middleware se mil raha hai
            title,
            description,
            status
        });

        await task.save();
        res.status(201).json({ message: "Task create ho gaya! 🎉", task });

    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// 2. Get All Tasks (Logged-in user ke apne tasks)
// Get All Tasks (With Search & Status Filter)
export const getTasks = async (req, res) => {
    try {
        const { status, search } = req.query;

        // Base query: Sirf logged-in user ke tasks
        let query = { user: req.user._id };

        // Status filter (e.g. ?status=completed)
        if (status) {
            query.status = status;
        }

        // Search filter (e.g. ?search=React)
        if (search) {
            query.title = { $regex: search, $options: "i" }; // "i" = case-insensitive
        }

        const tasks = await Task.find(query).sort({ createdAt: -1 });

        res.status(200).json({
            count: tasks.length,
            tasks
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// 3. Update Task Status / Title
export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task.findOne({ _id: id, user: req.user._id });

        if (!task) {
            return res.status(404).json({ message: "Task nahi mila!" });
        }

        const updatedTask = await Task.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json({ message: "Task update ho gaya! ✨", task: updatedTask });

    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// 4. Delete Task
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task.findOneAndDelete({ _id: id, user: req.user._id });

        if (!task) {
            return res.status(404).json({ message: "Task nahi mila!" });
        }

        res.status(200).json({ message: "Task delete ho gaya! 🗑️" });

    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};