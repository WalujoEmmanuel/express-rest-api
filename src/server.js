const express = require('express');

const app = express();

app.use(express.json());

const PORT = 3000;

let users = [
  { id: 1, username: 'user1', name: 'User 1' },
  { id: 2, username: 'user2', name: 'User 2' },
  { id: 3, username: 'user3', name: 'User 3' }
];
let nextId = users.length + 1;

app.get('/', (req, res) => {
	res.status(200).json({
		status: "success",
		message: "Welcome to the Express.js REST API"
	})
})

app.get("/api/users", (req, res) => {
	res.status(200).json({
		status: "success",
		message: "Users",
		data: users,
	})
});

app.get("/api/users/:id", (req, res) => {
	const user = users.find(user => user.id === Number(req.params.id))

	if(!user) {
		return res.status(404).json({
			status: "error",
			message: "User not found",
			data: {},
		})
	}

	res.status(200).json({
		status: "success",
		message: "User details",
		data: user,
	})
})

app.post("/api/users", (req, res) => {
	const user = users.find(user => user.username === req.body.username)

	if(user) {
		return res.status(400).json({
			status: "error",
			message: "User exists",
			data: {},
		})
	}

	const reqBody = {
		id: nextId++,
		username: req.body.username,
		name: req.body.name
	}
	
	users.push(reqBody);
	
	res.status(201).json({
		status: "success",
		message: "User created",
		data: reqBody,
	});
})

app.put("/api/users/:id", (req, res) => {
	const user = users.find(user => user.id === Number(req.params.id))

	if(!user) {
		return res.status(404).json({
			status: "error",
			message: "User not found",
			data: {},
		})
	}

	const reqBody = {
		username: req.body.username,
		name: req.body.name
	}
	
	users = users.map(user => {
		if(user.id === Number(req.params.id)) {
			return {
				...user,
				...reqBody
			}
		}

		return user
	})
	
	res.status(200).json({
		status: "success",
		message: "User updated",
		data: {
			...user,
			...reqBody
		},
	});
})

app.delete("/api/users/:id", (req, res) => {
	const user = users.find(user => user.id === Number(req.params.id))

	if(!user) {
		return res.status(404).json({
			status: "error",
			message: "User not found",
			data: {},
		})
	}

	const userIndex = users.findIndex(user => user.id === Number(req.params.id))

	users.splice(userIndex, 1);
	
	res.status(204).json({
		status: "success",
		message: "User deleted",
		data: user,
	});
})

const server = app.listen(PORT, () => {
	console.log(`API running on port ${PORT}`);
});

module.exports = server;